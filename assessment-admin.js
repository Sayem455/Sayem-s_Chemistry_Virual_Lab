import { escapeHTML as h, rows, tr } from "./shared.js";
import { chapters } from "./content.js";
import { assessmentSheet, chapterName, monthlyTopicRanks, printAssessment } from "./assessment.js";

const today = () => new Intl.DateTimeFormat("sv-SE", {timeZone: "Asia/Dhaka"}).format(new Date());
const option = (value, label) => '<option value="'+h(value)+'">'+h(label)+'</option>';
const label = (bn,en,control) => '<label>'+tr(bn,en)+control+'</label>';
const records = (db, id) => db.collection("students/"+id+"/records");
const statusText = (element, bn, en) => { element.textContent = tr(bn, en); };

export function mountAssessmentAdmin(root, db, students) {
  const batches = [...new Set(students.map(student => student.batch).filter(Boolean))].sort();
  root.innerHTML = '<form class="sc-form" id="assessment-entry">'+
    label("ব্যাচ","Batch",'<select name="batch" required>'+option("","—")+batches.map(batch=>option(batch,batch)).join("")+'</select>')+
    label("অধ্যায়","Chapter",'<select name="chapter">'+chapters.map(([id])=>option(id,chapterName(id))).join("")+'</select>')+
    label("টপিক / মূল্যায়ন","Topic / assessment",'<input name="topic" maxlength="80" required>')+
    label("তারিখ","Date",'<input type="date" name="date" value="'+today()+'" required>')+
    '<button type="submit">'+tr("নম্বরের তালিকা খুলুন","Open score entry")+'</button></form><p class="assessment-status" role="status"></p><div class="assessment-entry-grid"></div><div class="assessment-preview"></div>';
  const form = root.querySelector("form");
  const grid = root.querySelector(".assessment-entry-grid");
  const preview = root.querySelector(".assessment-preview");
  const status = root.querySelector(".assessment-status");
  let version = 0;
  form.oninput = () => { version++; grid.replaceChildren(); };
  form.onsubmit = async event => {
    event.preventDefault();
    const current = ++version;
    const details = Object.fromEntries(new FormData(form));
    details.topic = details.topic.trim();
    if (!details.topic) {
      statusText(status,"টপিক লিখুন।","Enter a topic.");
      return;
    }
    const roster = students.filter(student => student.batch === details.batch);
    const normalized = details.topic.normalize("NFC").toLowerCase();
    const key = "assessment_"+details.chapter+"_"+details.date+"_"+encodeURIComponent(normalized);
    const refs = roster.map(student => records(db,student.id).doc(key));
    grid.replaceChildren();
    statusText(status,"নম্বর লোড হচ্ছে…","Loading scores…");
    try {
      const saved = await Promise.all(refs.map(ref => ref.get()));
      if (current !== version || !root.isConnected) return;
      const existing = saved.find(doc => doc.exists)?.data();
      grid.innerHTML = '<form class="sc-form assessment-roster">'+
        label("সবার পূর্ণমান","Maximum score",'<input type="number" name="total" min="0.01" step="any" value="'+h(existing?.total ?? "")+'" required>')+
        '<div class="sc-scroll"><table class="sc-table"><thead><tr><th>'+tr("শিক্ষার্থী","Student")+'</th><th>'+tr("প্রাপ্ত নম্বর","Score")+'</th><th>'+tr("রেকর্ড","Record")+'</th></tr></thead><tbody>'+
        roster.map((student,index)=>'<tr><td>'+h(student.name)+' · '+h(student.roll)+'</td><td><input type="number" min="0" step="any" aria-label="'+h(student.name)+'" name="score-'+index+'" value="'+h(saved[index].data()?.score ?? "")+'"></td><td><button type="button" data-sheet="'+index+'">'+tr("শিট দেখুন","View sheet")+'</button></td></tr>').join("")+
        '</tbody></table></div><button>'+tr("নম্বর সংরক্ষণ করুন","Save scores")+'</button></form>';
      statusText(status,"খালি ঘরগুলো অপরিবর্তিত থাকবে।","Blank scores keep existing records.");
      grid.querySelectorAll("[data-sheet]").forEach(button => {
        button.onclick = async () => {
          const person = roster[Number(button.dataset.sheet)];
          button.disabled = true;
          try {
            const data = rows(await records(db,person.id).where("kind","==","assessment").get());
            if (current !== version || !root.isConnected) return;
            preview.innerHTML = assessmentSheet(person,data)+'<p class="assessment-actions"><button type="button">'+tr("প্রিন্ট / PDF","Print / PDF")+'</button></p>';
            preview.querySelector("button").onclick = () => {
              if (!printAssessment(person,data)) statusText(status,"পপআপের অনুমতি দিন।","Allow pop-ups to open the print sheet.");
            };
            preview.scrollIntoView({block:"start"});
          } catch { statusText(status,"শিট লোড হয়নি।","Could not load the sheet."); }
          finally { button.disabled = false; }
        };
      });
      grid.querySelector("form").onsubmit = async submit => {
        submit.preventDefault();
        const target = submit.currentTarget;
        const inputs = new FormData(target);
        const total = Number(inputs.get("total"));
        const scores = refs.flatMap((ref,index) => {
          const value = inputs.get("score-"+index);
          return value === "" ? [] : [{ref, score:Number(value)}];
        });
        if (!Number.isFinite(total) || total <= 0 || scores.some(({score})=>!Number.isFinite(score)||score<0||score>total)) {
          statusText(status,"প্রাপ্ত নম্বর ০ থেকে পূর্ণমানের মধ্যে দিন।","Scores must be between zero and the maximum.");
          return;
        }
        if (!scores.length || scores.length > 500) {
          statusText(status,"একবারে ১ থেকে ৫০০ শিক্ষার্থীর নম্বর দিন।","Enter scores for 1–500 students at a time.");
          return;
        }
        const button = target.querySelector('button:not([type="button"])');
        button.disabled = true;
        try {
          const write = db.batch();
          for (const {ref,score} of scores) write.set(ref,{kind:"assessment",chapter:details.chapter,date:details.date,topic:details.topic,score,total});
          await write.commit();
          if (current !== version || !root.isConnected) return;
          preview.replaceChildren();
          statusText(status,`${scores.length} জনের রেকর্ড সেভ হয়েছে।`,`${scores.length} student records saved.`);
        } catch { statusText(status,"নম্বর সংরক্ষণ হয়নি।","Could not save scores."); }
        finally { button.disabled = false; }
      };
    } catch { if (current === version) statusText(status,"নম্বর লোড হয়নি।","Could not load scores."); }
  };
}

export function mountSpotlightAdmin(root, db, students) {
  root.innerHTML = '<form class="sc-form">'+
    label("মাস","Month",'<input type="month" name="month" value="'+today().slice(0,7)+'" required>')+
    label("শিক্ষার্থী","Student",'<select name="uid" required>'+option("","—")+students.map(student=>option(student.id,student.name+" · "+student.batch)).join("")+'</select>')+
    label("প্রকাশ্য পরিচিতি","Public introduction",'<input name="intro" maxlength="240" required>')+
    label("কলেজ","College",'<input name="college" maxlength="150" required>')+
    '<label><span><input type="checkbox" name="consent" required> '+tr("নাম, কলেজ, পরিচিতি ও নম্বর প্রকাশের অনুমতি নেওয়া হয়েছে।","Permission to publish the name, college, introduction and scores has been obtained.")+'</span></label>'+
    '<button>'+tr("হোমপেজে প্রকাশ করুন","Publish to homepage")+'</button><button type="button" data-unpublish>'+tr("প্রকাশনা সরান","Unpublish")+'</button></form><p role="status"></p>';
  const form = root.querySelector("form");
  const output = root.querySelector("[role=status]");
  const settings = db.doc("settings/teacher");
  form.elements.uid.onchange = () => {
    form.elements.college.value = students.find(student=>student.id===form.elements.uid.value)?.college || "";
  };
  form.onsubmit = async event => {
    event.preventDefault();
    const inputs = new FormData(form);
    const selected = students.find(student=>student.id===inputs.get("uid"));
    const month = inputs.get("month");
    const college = inputs.get("college").trim();
    const intro = inputs.get("intro").trim();
    if (!selected?.batch || !college || !intro || !/^\d{4}-\d{2}$/.test(month)) {
      statusText(output,"ব্যাচসহ শিক্ষার্থী ও সব তথ্য দিন।","Select a student with a batch and complete all fields.");
      return;
    }
    const buttons = [...form.querySelectorAll("button")];
    buttons.forEach(button=>button.disabled=true);
    try {
      const roster = students.filter(student=>student.batch===selected.batch);
      const sheets = await Promise.all(roster.map(async student=>[
        student.id, rows(await records(db,student.id).where("kind","==","assessment").get()),
      ]));
      const topics = monthlyTopicRanks(roster,new Map(sheets),selected.id,month);
      if (!topics.length) {
        statusText(output,"এই মাসের মূল্যায়ন আগে যোগ করুন।","Enter assessments for this month first.");
        return;
      }
      await settings.set({spotlight:{name:selected.name,college,intro,month,topics}}, {merge:true});
      statusText(output,"হোমপেজে প্রকাশিত হয়েছে।","Published on the homepage.");
    } catch { statusText(output,"প্রকাশ করা যায়নি।","Could not publish."); }
    finally { buttons.forEach(button=>button.disabled=false); }
  };
  root.querySelector("[data-unpublish]").onclick = async () => {
    const buttons = [...form.querySelectorAll("button")];
    buttons.forEach(control=>control.disabled=true);
    try {
      await settings.set({spotlight:null},{merge:true});
      statusText(output,"প্রকাশনা সরানো হয়েছে।","Spotlight unpublished.");
    } catch { statusText(output,"প্রকাশনা সরানো যায়নি।","Could not unpublish."); }
    finally { buttons.forEach(control=>control.disabled=false); }
  };
}
