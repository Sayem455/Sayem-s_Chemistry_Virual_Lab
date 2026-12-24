import { chapterName } from "./assessment.js";
import {$, connect, escapeHTML as h, rows, safeURL, setupMessage, tr} from "./shared.js";
const form = $("admission-form");
let notices = [];
let teacher = {};
const defaultDegree = $("teacher-degree").textContent;
function renderSpotlight() {
  const section = $("student-of-the-month");
  const feature = teacher.spotlight;
  section.hidden = !feature || !Array.isArray(feature.topics) || !feature.topics.length;
  if (section.hidden) {
    $("spotlight-content").replaceChildren();
    return;
  }
  const rows = feature.topics.map(topic => '<tr><th scope="row">'+h(topic.topic)+'<small>'+h(chapterName(topic.chapter))+
    '</small></th><td>'+h(topic.score)+' / '+h(topic.total)+'</td><td>'+h(topic.rank)+' / '+h(topic.participants)+'</td></tr>').join("");
  $("spotlight-content").innerHTML = '<p class="spotlight-month">'+h(feature.month)+'</p><h3>'+h(feature.name)+'</h3><p class="spotlight-college">'+h(feature.college)+
    '</p><p>'+h(feature.intro)+'</p><div class="spotlight-table"><table><thead><tr><th>'+tr("টপিক","Topic")+'</th><th>'+tr("নম্বর","Score")+
    '</th><th>'+tr("ব্যাচে অবস্থান","Batch rank")+'</th></tr></thead><tbody>'+rows+'</tbody></table></div>';
}

function render() {
  renderSpotlight();
  $("public-notices").innerHTML = notices.length ? notices.map(item => '<p><strong>'+h(tr(item.title, item.titleEn || item.title))+'</strong> · '+h(item.date)+'<br>'+h(tr(item.body, item.bodyEn || item.body))+'</p>').join("") : '<p>'+tr("এখনো কোনো নোটিশ প্রকাশিত হয়নি।","No notices have been published.")+'</p>';
  $("teacher-bio").textContent = tr(teacher.bio || "HSC রসায়ন শিক্ষক · Sayem’s Chemistry",teacher.bioEn || "HSC Chemistry teacher · Sayem’s Chemistry");
  $("teacher-degree").textContent = tr(teacher.degree,teacher.degreeEn || teacher.degree) || defaultDegree;
  const photo = teacher.photoUpdatedAt ? safeURL(teacher.photo) : "";
  if (photo) { $("teacher-photo").src = photo; $("teacher-photo").alt = "S.M. Sayem Mahmud"; }
}
render();
window.addEventListener("sc-language", render);
try {
  const connection = await connect();
  if (connection) {
    const {db} = connection;
    form.querySelector("button").disabled = false;
    form.onsubmit = async event => {
      event.preventDefault();
      const button = form.querySelector("button");
      button.disabled = true;
      try {
        const data = Object.fromEntries([...new FormData(form)].map(([key, value]) => [key, value.trim()]));
        if (!Object.values(data).every(Boolean)) {
          $("admission-status").textContent = tr("সব তথ্য পূরণ করুন।", "Complete every field.");
          return;
        }
        try {
          await db.collection("applications").add({...data, createdAt:new Date().toISOString()});
        } catch (error) {
          // Older deployed Firestore rules reject the additional college field.
          if (error.code !== "permission-denied") throw error;
          const response = await fetch("/api/admission", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
          });
          if (!response.ok) throw new Error("Admission submission failed");
        }
        form.reset();
        $("admission-status").textContent = tr("আবেদন জমা হয়েছে।","Application submitted.");
      } catch { $("admission-status").textContent = tr("আবেদন জমা হয়নি। আবার চেষ্টা করো।","Could not submit. Try again."); }
      finally { button.disabled = false; }
    };
    const [noticeResult, teacherResult] = await Promise.allSettled([
      db.collection("notices").where("public", "==", true).get(), db.doc("settings/teacher").get()
    ]);
    if (noticeResult.status === "fulfilled") notices = rows(noticeResult.value).sort((a,b) => String(b.date || "").localeCompare(String(a.date || "")));
    if (teacherResult.status === "fulfilled") teacher = teacherResult.value.data() || {};
    render();
  } else {
    const status = $("admission-status");
    const update = () => { status.textContent = setupMessage(); };
    update();
    window.addEventListener("sc-language", update);
  }
} catch { $("admission-status").textContent = tr("অনলাইন সেবা সংযুক্ত হয়নি।","The online service could not connect."); }
