import { escapeHTML as h, tr } from "./shared.js";
import { chapters } from "./content.js";

export function chapterName(id) {
  const chapter = chapters.find(([key]) => key === id);
  return chapter ? tr(chapter[1], chapter[2]) : id;
}

export function assessmentTotals(records) {
  return records.reduce((sum, record) => ({
    score: sum.score + Number(record.score),
    total: sum.total + Number(record.total),
  }), { score: 0, total: 0 });
}

const number = value => new Intl.NumberFormat("en", { maximumFractionDigits: 2 }).format(value);

export function assessmentSheet(profile, records) {
  const valid = records.filter(record => record.kind === "assessment");
  const label = (bn, en) => h(tr(bn, en));
  const groups = chapters.map(([id]) => {
    const items = valid.filter(record => record.chapter === id).sort((a, b) => a.date.localeCompare(b.date));
    if (!items.length) return "";
    const sum = assessmentTotals(items);
    return '<section class="assessment-chapter"><h3>'+h(chapterName(id))+'</h3><div class="sc-scroll"><table class="sc-table"><thead><tr><th>'+label("তারিখ","Date")+'</th><th>'+label("টপিক / মূল্যায়ন","Topic / assessment")+'</th><th>'+label("প্রাপ্ত নম্বর","Score")+'</th><th>'+label("পূর্ণমান","Maximum")+'</th></tr></thead><tbody>'+
      items.map(item => '<tr><td>'+h(item.date)+'</td><td>'+h(item.topic)+'</td><td>'+number(item.score)+'</td><td>'+number(item.total)+'</td></tr>').join("")+
      '</tbody><tfoot><tr><th colspan="2">'+label("অধ্যায়ের মোট","Chapter total")+'</th><th>'+number(sum.score)+'</th><th>'+number(sum.total)+'</th></tr></tfoot></table></div></section>';
  }).join("");
  const sum = assessmentTotals(valid);
  return '<div class="assessment-sheet"><header><img src="sayems-chemistry-logo.png" alt=""><div><strong>Sayem’s Chemistry</strong><h2>Student Assessment Record</h2></div></header>'+
    '<dl>'+[["নাম","Name",profile.name],["কলেজ","College",profile.college],["ঠিকানা","Address",profile.address],["ব্যাচ ও রোল","Batch and roll",[profile.batch,profile.roll].filter(Boolean).join(" · ")]].map(([bn,en,value])=>'<div><dt>'+label(bn,en)+'</dt><dd>'+h(value || "—")+'</dd></div>').join("")+'</dl>'+
    (groups ? groups+'<p class="assessment-total">'+label("সর্বমোট","Grand total")+' <strong>'+number(sum.score)+' / '+number(sum.total)+'</strong></p>' : '<p>'+label("এখনো কোনো মূল্যায়ন যোগ হয়নি।","No assessments have been entered.")+'</p>')+'</div>';
}

// Compare scores within the same batch using each student's percentage for the topic.
export function monthlyTopicRanks(roster, recordsByStudent, selectedId, month) {
  const topics = new Map();
  for (const {id} of roster) {
    for (const record of recordsByStudent.get(id) || []) {
      if (record.kind !== "assessment" || !record.date?.startsWith(month+"-") || !(record.total > 0)) continue;
      const key = JSON.stringify([record.chapter, record.topic.trim().toLowerCase()]);
      const group = topics.get(key) || { chapter: record.chapter, topic: record.topic, scores: new Map() };
      const before = group.scores.get(id) || { score: 0, total: 0 };
      group.scores.set(id, {score: before.score + Number(record.score), total: before.total + Number(record.total)});
      topics.set(key, group);
    }
  }
  return [...topics.values()].flatMap(({chapter, topic, scores}) => {
    const chosen = scores.get(selectedId);
    if (!chosen) return [];
    const rank = 1 + [...scores.values()].filter(other => other.score * chosen.total > chosen.score * other.total).length;
    return [{chapter, topic, ...chosen, rank, participants: scores.size}];
  }).sort((a,b) => a.rank - b.rank || b.participants - a.participants || a.chapter.localeCompare(b.chapter));
}

export function printAssessment(profile, records) {
  const page = window.open("", "_blank", "width=850,height=900");
  if (!page) return false;
  const css = new URL("portal.css?v=layout-2", location.href).href;
  page.document.open();
  page.document.write('<!doctype html><html lang="'+document.documentElement.lang+'"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Student Assessment Record</title><link rel="stylesheet" href="'+h(css)+'"><body class="assessment-print"><button id="print-sheet" type="button">'+h(tr("প্রিন্ট / PDF","Print / PDF"))+'</button>'+assessmentSheet(profile, records)+'</body></html>');
  page.document.close();
  page.opener = null;
  page.document.getElementById("print-sheet").onclick = () => page.print();
  return true;
}
