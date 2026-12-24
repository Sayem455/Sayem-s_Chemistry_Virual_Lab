import { firebaseConfig } from "../firebase-config.js";
class RequestError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

const string = value => ({stringValue:value});
const unpack = value => value?.stringValue || "";
const readNumber = value => Number(value?.doubleValue ?? value?.integerValue ?? NaN);
const attendanceId = /^attendance_\d{4}-\d{2}-\d{2}$/;
const assessmentId = /^assessment_[12]-[1-5]_\d{4}-\d{2}-\d{2}_(?:[A-Za-z0-9_.!~*'()-]|%[0-9A-F]{2}){1,960}$/i;
const stamp = (status, sid = "") => ({
  mapValue:{fields:{status:string(status),sid:string(sid),updatedAt:string(new Date().toISOString())}}
});

export default async function handler(req, res) {
  res.setHeader("Cache-Control","no-store");
  if(req.method!=="POST") return res.status(405).json({error:"POST required."});

  const project = process.env.FIREBASE_PROJECT_ID;
  const apiKey = process.env.BULKSMSBD_API_KEY;
  const sender = process.env.BULKSMSBD_SENDER_ID;
  const authorization = req.headers.authorization || "";
  const {uid,id} = req.body || {};

  if(!/^Bearer \S+$/.test(authorization))
    return res.status(401).json({error:"Sign-in required."});
  const assessment = typeof id === "string" && assessmentId.test(id);
  if(typeof uid!=="string"||typeof id!=="string"||!/^[\w-]{1,128}$/.test(uid)||(!assessment&&!attendanceId.test(id)))
    return res.status(400).json({error:"Invalid student record."});
  if(project!==firebaseConfig.projectId||!apiKey||!sender)
    return res.status(503).json({error:"SMS provider setup is required."});

  const base = "https://firestore.googleapis.com/v1/projects/"+encodeURIComponent(project)+"/databases/(default)/documents/";

  async function firestore(path, options={}) {
    const response=await fetch(base+path,{
      ...options,headers:{Authorization:authorization,"Content-Type":"application/json"},
      signal:AbortSignal.timeout(8000)
    });
    if(!response.ok) throw new RequestError(response.status,response.status===403?"Admin access required.":"Student record could not be accessed or changed.");
    return response.json();
  }

  function patch(path,value,updateTime) {
    const query=new URLSearchParams({"updateMask.fieldPaths":"message","currentDocument.updateTime":updateTime});
    return firestore(path+"?"+query,{method:"PATCH",body:JSON.stringify({fields:{message:value}})});
  }

  try {
    const account = await fetch("https://identitytoolkit.googleapis.com/v1/accounts:lookup?key="+encodeURIComponent(firebaseConfig.apiKey), {
      method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({idToken:authorization.slice(7)}), signal:AbortSignal.timeout(8000)
    });
    if (!account.ok) throw new RequestError(account.status===400||account.status===401?401:503,"Sign-in could not be verified.");
    const identity = (await account.json()).users?.[0]?.localId;
    if (!identity || !/^[\w-]{1,128}$/.test(identity)) throw new RequestError(401,"Sign-in required.");
    await firestore("admins/"+identity).catch(error => {
      if (error.status===404 || error.status===403) throw new RequestError(403,"Admin access required.");
      throw error;
    });
    const path="students/"+uid+"/records/"+encodeURIComponent(id);
    const [student,record]=await Promise.all([firestore("students/"+uid),firestore(path)]);
    const fields=record.fields;
    const message=fields.message?.mapValue.fields || {};
    const sid=unpack(message.sid);
    const status=unpack(message.status);

    let text;
    const name=unpack(student.fields.name);
    const date=unpack(fields.date);
    if (assessment) {
      const score=readNumber(fields.score);
      const total=readNumber(fields.total);
      const topic=unpack(fields.topic);
      if (unpack(fields.kind)!=="assessment"||!topic||!Number.isFinite(score)||!Number.isFinite(total)||score<0||total<=0||score>total)
        throw new RequestError(409,"The assessment does not have a valid saved score.");
      text="সায়েমস কেমিস্ট্রি: "+name+" | "+date+" | "+topic+" | প্রাপ্ত নম্বর "+score+"/"+total+"।";
    } else {
      if(unpack(fields.kind)!=="attendance"||unpack(fields.state)!=="absent")
        throw new RequestError(409,"The record is no longer marked absent.");
      text="সায়েমস কেমিস্ট্রি: "+name+" "+date+" তারিখে ক্লাসে অনুপস্থিত ছিল।";
    }
    if(sid||["sending","unknown","submitted"].includes(status))
      return res.status(200).json({status});

    let guardian=unpack(student.fields.guardian).trim();
    if (/^01[3-9]\d{8}$/.test(guardian)) guardian="+88"+guardian;
    if (/^8801[3-9]\d{8}$/.test(guardian)) guardian="+"+guardian;
    if(!/^\+8801[3-9]\d{8}$/.test(guardian))
      throw new RequestError(422,"Use a Bangladeshi guardian mobile number in +880 format.");

    const data=new URLSearchParams();
    data.set("api_key",apiKey);
    data.set("senderid",sender);
    data.set("type","text");
    data.set("number",guardian.slice(1));
    data.set("message",text);

    // A conditional write verifies admin permission and prevents concurrent sends.
    await patch(path,stamp("sending"),record.updateTime);
    let outcome=stamp("unknown");
    let resultStatus="unknown";

    try {
      const response=await fetch("https://bulksmsbd.net/api/smsapi",{
        method:"POST",body:data,redirect:"error",signal:AbortSignal.timeout(9000)
      });
      const payload=await response.text();
      let result;
      try { result=JSON.parse(payload); } catch { result=payload.trim(); }
      const code=String(result?.response_code ?? result?.code ?? result ?? "").trim();

      if(response.ok && code==="202") {
        resultStatus="submitted";
      } else if(/^10(?:02|03|06|07|11|12|13|14|15|16|17|18|19|20|21|31|32)$/.test(code)) {
        resultStatus="rejected ("+code+")";
      }
      outcome=stamp(resultStatus);
    } finally {
      for(let attempt=0;attempt<3;attempt++) {
        const latest=await firestore(path);
        try { await patch(path,outcome,latest.updateTime); break; }
        catch(error) { if(attempt===2||![400,409,412].includes(error.status)) throw error; }
      }
    }
    return res.status(200).json({status:resultStatus});
  } catch(error) {
    return res.status(error.status||502).json({error:error.status?error.message:"SMS provider could not confirm the request. Check the message log."});
  }
}
