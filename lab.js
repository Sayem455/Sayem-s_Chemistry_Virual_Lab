const $=s=>document.querySelector(s);let language='bn';
function setLabLanguage(value){language=value;localStorage.setItem('sc-language',language);document.documentElement.lang=language;document.querySelectorAll('[data-bn][data-en]').forEach(el=>{el.innerHTML=el.dataset[language]});$('#lang').textContent=language==='bn'?'EN':'বাংলা';updateTitration();updateVideos();}
$('#lang').addEventListener('click',()=>setLabLanguage(language==='bn'?'en':'bn'));
document.querySelectorAll('.exp').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.exp').forEach(x=>x.classList.remove('active'));document.querySelectorAll('.panel').forEach(x=>x.classList.remove('active'));btn.classList.add('active');$('#'+btn.dataset.target).classList.add('active')}));
const volume=$('#volume');function updateTitration(){const v=Number(volume.value);$('#volumeOut').textContent=v;const excess=0.1*(25-v)/(25+v);const hydrogen=(excess+Math.sqrt(excess*excess+4e-14))/2;const hydroxide=(-excess+Math.sqrt(excess*excess+4e-14))/2;const ph=excess>=0?-Math.log10(hydrogen):14+Math.log10(hydroxide);$('#phValue').textContent=ph.toFixed(2);$('#phMarker').style.left=(ph/14*100)+'%';$('#solution').style.background=ph<6.5?'#e9a5b8aa':ph<7.5?'#c9b6e8aa':'#91c9eaaa';$('#observation').textContent=language==='bn'?(v<24?'পর্যবেক্ষণ: দ্রবণটি এখনো অম্লীয়। ক্ষার যোগ করলে pH ধীরে ধীরে বাড়ে।':v<=26?'পর্যবেক্ষণ: সমতুল্য বিন্দুর কাছাকাছি—pH দ্রুত পরিবর্তিত হচ্ছে।':'পর্যবেক্ষণ: ক্ষার অতিরিক্ত হয়েছে; দ্রবণটি ক্ষারীয়।'):(v<24?'Observation: The solution is still acidic. Adding base gradually raises the pH.':v<=26?'Observation: Near the equivalence point, pH changes rapidly.':'Observation: Base is in excess; the solution is alkaline.');}volume.addEventListener('input',updateTitration);$('#resetTitration').addEventListener('click',()=>{volume.value=0;updateTitration()});
const elements={H:['Hydrogen','হাইড্রোজেন',1,1,1],C:['Carbon','কার্বন',6,14,2],N:['Nitrogen','নাইট্রোজেন',7,15,2],O:['Oxygen','অক্সিজেন',8,16,2],Na:['Sodium','সোডিয়াম',11,1,3],Mg:['Magnesium','ম্যাগনেসিয়াম',12,2,3],Al:['Aluminium','অ্যালুমিনিয়াম',13,13,3],Cl:['Chlorine','ক্লোরিন',17,17,3],Fe:['Iron','লোহা',26,8,4],Cu:['Copper','তামা',29,11,4]};function find(){const s=$('#elementInput').value.trim();const e=elements[s[0]?.toUpperCase()+s.slice(1).toLowerCase()];if(!e){$('#elementResult').innerHTML='<b>?</b><div><strong>'+(language==='bn'?'মৌল পাওয়া যায়নি':'Element not found')+'</strong><small>'+(language==='bn'?'তালিকার কোনো প্রতীক লিখে আবার চেষ্টা করো।':'Try a symbol from the demo set.')+'</small></div>';return}const sym=s[0].toUpperCase()+s.slice(1).toLowerCase();$('#elementResult').innerHTML=`<b>${sym}</b><div><strong>${e[0]} · ${e[1]}</strong><small>${language==='bn'?'পারমাণবিক সংখ্যা':'Atomic number'}: ${e[2]} | ${language==='bn'?'গ্রুপ':'Group'}: ${e[3]} | ${language==='bn'?'পর্যায়':'Period'}: ${e[4]}</small></div>`}$('#findElement').addEventListener('click',find);$('#elementInput').addEventListener('keydown',e=>{if(e.key==='Enter')find()});$('#year').textContent=new Date().getFullYear();updateTitration();
function openLinkedExperiment() {
  const target = location.hash.slice(1);
  [...document.querySelectorAll(".exp")].find(button=>button.dataset.target===target)?.click();
  if (/^videos-[12]-[1-5]$/.test(target)) {
    const chapter = document.getElementById(target);
    if (chapter) {
      $('#video-search').value = '';
      $('#video-paper').value = 'all';
      updateVideos();
      chapter.open = true;
      chapter.scrollIntoView({block: 'start'});
    }
  }
}
const chapters = [...document.querySelectorAll('.video-chapter')];
const videos = [...document.querySelectorAll('#videos video')];
function updateVideos() {
  const search = $('#video-search').value.trim().toLocaleLowerCase();
  const paper = $('#video-paper').value;
  let count = 0;
  for (const group of chapters) {
    let visible = 0;
    const inPaper = paper === 'all' || group.id.startsWith('videos-' + paper + '-');
    const summary = group.querySelector('summary');
    for (const card of group.querySelectorAll('article')) {
      const heading = card.querySelector('h3');
      const name = [summary.dataset.bn, summary.dataset.en, heading.dataset.bn, heading.dataset.en].join(' ').toLocaleLowerCase();
      const match = inPaper && (!search || name.includes(search));
      card.hidden = !match;
      if (match) { visible++; count++; }
      else card.querySelector('video').pause();
    }
    group.hidden = !visible;
    if (search) group.open = visible > 0;
  }
  $('#video-count').textContent = language === 'bn' ? `${count}টি ভিডিও` : `${count} video${count===1?'':'s'}`;
}
$('#video-search').addEventListener('input', updateVideos);
$('#video-paper').addEventListener('change', updateVideos);
$('#video-clear').addEventListener('click', () => { $('#video-search').value=''; $('#video-paper').value='all'; chapters.forEach(group=>group.open=false); updateVideos(); });
for (const video of videos) {
  video.addEventListener('play', () => videos.filter(other=>other!==video).forEach(other=>other.pause()));
  video.addEventListener('error', () => {
    if (!video.parentElement.querySelector('[role=status]')) {
      const status = document.createElement('p'); status.setAttribute('role','status');
      status.textContent = language==='bn'?'ভিডিও লোড হয়নি। সংযোগ যাচাই করে আবার চেষ্টা করুন।':'Could not load the video. Check your connection and retry.';
      video.after(status);
    }
  });
}
window.addEventListener("hashchange", openLinkedExperiment);
openLinkedExperiment();

setLabLanguage(localStorage.getItem("sc-language")==="en"?"en":"bn");
