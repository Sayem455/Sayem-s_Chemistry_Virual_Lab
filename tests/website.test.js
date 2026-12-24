import { test } from "node:test";
import assert from "node:assert/strict";
import { Writable } from "node:stream";
import { readFileSync, existsSync } from "node:fs";
import { feeDeadline, overdueFees, dhakaDate } from "../server/server/fees.js";
import { privateAssetName, protectedResource } from "../server/server/access.js";
import { createStudyMaterialsHandler } from "../api/study-materials.js";
import { chapters, starter, starterQuiz } from "../content.js";
import { monthlyTopicRanks } from "../assessment.js";
import sms from "../api/attendance-sms.js";
import { firebaseConfig } from "../firebase-config.js";

const bucket = firebaseConfig.storageBucket;
const gs = `gs://${bucket}/private-materials/lesson.pdf`;
const record = {kind:"fees",date:"2026-12",state:"due",amount:100,dueDate:"2026-12-20"};
const resources = [
  {id:"private",title:"Private notes",type:"pdf",chapter:"1-2",public:false,batch:"HSC 27",url:gs},
  {id:"legacy",title:"Old direct link",type:"pdf",public:false,url:"https://example.test/file.pdf"},
  {id:"other",title:"Other batch",type:"pdf",public:false,batch:"HSC 28",url:gs},
  {id:"old-public",title:"Old public document",type:"pdf",public:true,url:gs},
  {id:"open",title:"Public demo",type:"video",public:true,url:"https://example.test/demo"},
];
const snapshot = docs => ({docs:docs.map(({id,...data})=>({id,data:()=>data}))});
const docs = data => ({get:async()=>({data:()=>data})});
function fakeDb({profile={batch:"HSC 27"},fees=[],quizzes=[]}={}) {
  return {collection(name) {
    if (name==="students") return {doc:()=>({...docs(profile),collection:()=>({where:()=>({get:async()=>snapshot(fees)})})})};
    if (name==="resources") return {get:async()=>snapshot(resources),doc:id=>docs(resources.find(r=>r.id===id))};
    if (name==="quizzes") return {get:async()=>snapshot(quizzes)};
    throw Error("unexpected collection");
  }};
}
function response() {
  let bytes=0;
  const res = new Writable({write(chunk,encoding,cb){ bytes+=chunk.length; cb(); }});
  res.headers={}; res.statusCode=200;
  res.setHeader=(k,v)=>res.headers[k]=v;
  res.status=code=>(res.statusCode=code,res);
  res.json=data=>(res.body=data,res);
  res.byteCount=()=>bytes;
  return res;
}
function handler(data={}, valid=true) {
  return createStudyMaterialsHandler({appFor:()=>({}),authFor:()=>({verifyIdToken:async()=>{
    if(!valid) throw Object.assign(Error("bad token"),{code:"auth/invalid-id-token"});
    return {uid:"student"};
  }}),dbFor:()=>fakeDb(data),today:()=>"2026-12-24",storageFor:()=>{throw Error("storage should not be called");}});
}
async function call(h, query={}, authorization="Bearer mock", method="GET") {
  const res=response(); await h({method,query,headers:{authorization}},res); return res;
}
test("Dhaka date, month-end (including leap year) and explicit deadlines",()=>{
  assert.equal(dhakaDate(new Date("2026-12-23T18:00:00Z")),"2026-12-24");
  assert.equal(feeDeadline({date:"2024-02"}),"2024-02-29");
  assert.equal(feeDeadline({date:"2026-12",dueDate:"2026-12-01"}),"2026-12-01");
  assert.equal(feeDeadline({date:"2026-02",dueDate:"2026-02-31"}),"2026-02-28");
});
test("fee gate changes only after the deadline and unlocks paid / zero dues",()=>{
  assert.equal(overdueFees([record],"2026-12-20").length,0);
  assert.equal(overdueFees([record],"2026-12-21").length,1);
  assert.equal(overdueFees([{...record,state:"paid"},{...record,amount:0}],"2026-12-24").length,0);
  assert.equal(overdueFees([{...record,date:"bad",dueDate:""}],"2026-12-24").length,1);
});
test("private asset names reject external links, wrong bucket and traversal",()=>{
  assert.equal(privateAssetName(gs,bucket),"lesson.pdf");
  for(const url of ["https://example.test/lesson.pdf",`gs://other/private-materials/a.pdf`,`gs://${bucket}/private-materials/../a.pdf`,`gs://${bucket}/private-materials/a%20b.pdf`,`gs://${bucket}/private-materials/a.html`]) assert.equal(privateAssetName(url,bucket),null);
  assert.equal(protectedResource(resources[0],{batch:"HSC 28"},bucket),false);
});
test("study API refuses anonymous, invalid token, no profile, invalid method and traversal",async()=>{
  assert.equal((await call(handler(),{},"")).statusCode,401);
  assert.equal((await call(handler({},false))).statusCode,401);
  assert.equal((await call(handler({profile:null}))).statusCode,403);
  assert.equal((await call(handler(),{asset:"../private.pdf"})).statusCode,400);
  assert.equal((await call(handler(),{},"Bearer mock","POST")).statusCode,405);
});
test("overdue student blocked from list and both direct file endpoints",async()=>{
  for(const query of [{},{asset:"flame-test-notes.pdf"},{resource:"private"}]) {
    const res=await call(handler({fees:[record]}),query);
    assert.equal(res.statusCode,403); assert.equal(res.body.error,"overdue");
    assert.equal(res.headers["Cache-Control"],"private, no-store");
  }
});
test("paid or current student receives authorized metadata and no direct legacy URL",async()=>{
  for(const fees of [[{...record,state:"paid"}],[{...record,dueDate:"2026-12-30"}]]) {
    const res=await call(handler({fees,quizzes:[{id:"a",public:false,batch:"HSC 27"},{id:"b",public:false,batch:"HSC 28"}]}));
    assert.equal(res.statusCode,200); assert.deepEqual(res.body.resources.map(r=>r.id),["private","old-public"]);
    assert.ok(res.body.resources.every(r=>r.privateFile && !("url" in r)));
    assert.deepEqual(res.body.quizzes.map(q=>q.id),["a"]);
  }
  assert.equal((await call(handler(),{resource:"legacy"})).statusCode,404);
  assert.equal((await call(handler(),{resource:"other"})).statusCode,404);
});
test("paid student can download included study file through API",async()=>{
  const res=await call(handler(),{asset:"flame-test-notes.pdf"});
  assert.equal(res.statusCode,200); assert.equal(res.headers["Content-Type"],"application/pdf");
  assert.ok(res.byteCount()>0);
  assert.equal((await call(handler(),{asset:"missing.pdf"})).statusCode,404);
});
test("every chapter has practice and linked videos; all 14 assets are present",()=>{
  const source=readFileSync("lab.html","utf8");
  assert.equal(chapters.length,10); assert.equal(starterQuiz.length,34);
  for(const [chapter] of chapters) {
    const q=starterQuiz.filter(q=>q.chapter===chapter); assert.ok(q.length>=3);
    assert.ok(q.every(q=>q.answer>=0 && q.answer<q.options.length && q.options.length===q.optionsEn.length));
    assert.ok(starter.some(r=>r.chapter===chapter && r.url==="lab.html#videos-"+chapter));
    assert.ok(source.includes(`id="videos-${chapter}"`));
  }
  const files=[...source.matchAll(/<video[^>]*src="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(files.length,14); for(const file of files) assert.ok(existsSync(file),file);
});
test("monthly topic rank compares percentages within batch and handles ties",()=>{
  const roster=[{id:"1"},{id:"2"},{id:"3"}];
  const base={kind:"assessment",chapter:"1-2",date:"2026-12-24",topic:"Atomic structure"};
  const map=new Map([["1",[{...base,score:8,total:10}]],["2",[{...base,score:16,total:20}]],["3",[{...base,score:9,total:10}]]]);
  assert.equal(monthlyTopicRanks(roster,map,"1","2026-12")[0].rank,2);
});
test("SMS refuses non-admin, reports 1011, accepts 202 and avoids duplicate sends (mock only)",async()=>{
  const savedFetch=globalThis.fetch;
  const keys=["FIREBASE_PROJECT_ID","BULKSMSBD_API_KEY","BULKSMSBD_SENDER_ID"];
  const values=keys.map(k=>process.env[k]);
  process.env.FIREBASE_PROJECT_ID=firebaseConfig.projectId;
  process.env.BULKSMSBD_API_KEY="mock-key"; process.env.BULKSMSBD_SENDER_ID="mock-sender";
  const sv=stringValue=>({stringValue});
  let admin=false, code=1011, providerCalls=0, state="", lastNumber="";
  globalThis.fetch=async (url,options={})=>{
    if(url.startsWith("https://identitytoolkit")) return Response.json({users:[{localId:"admin123"}]});
    if(url.includes("/admins/")) return admin?Response.json({fields:{}}):new Response("",{status:403});
    if(url.includes("bulksmsbd.net")) {providerCalls++; lastNumber=options.body.get("number"); return Response.json({response_code:code});}
    if(url.endsWith("/students/student")) return Response.json({fields:{name:sv("Test"),guardian:sv("01700000000")}});
    if(options.method==="PATCH") {state=JSON.parse(options.body).fields.message.mapValue.fields.status.stringValue; return Response.json({});}
    return Response.json({updateTime:"stamp",fields:{kind:sv("attendance"),state:sv("absent"),date:sv("2026-12-24"),message:{mapValue:{fields:{status:sv(state)}}}}});
  };
  try {
    const run=async()=>{const res=response(); await sms({method:"POST",headers:{authorization:"Bearer mock"},body:{uid:"student",id:"attendance_2026-12-24"}},res);return res;};
    assert.equal((await run()).statusCode,403); assert.equal(providerCalls,0);
    admin=true; assert.equal((await run()).body.status,"rejected (1011)"); assert.equal(lastNumber,"8801700000000");
    code=202; assert.equal((await run()).body.status,"submitted");
    assert.equal((await run()).body.status,"submitted"); assert.equal(providerCalls,2);
  } finally {globalThis.fetch=savedFetch; keys.forEach((k,i)=>values[i]===undefined?delete process.env[k]:process.env[k]=values[i]);}
});
