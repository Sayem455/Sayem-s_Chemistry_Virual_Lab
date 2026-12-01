import {activities} from "./activities.js";
export const chapters = [
  ["1-1","ল্যাবরেটরির নিরাপদ ব্যবহার","Safe use of the laboratory"],
  ["1-2","গুণগত রসায়ন","Qualitative chemistry"],
  ["1-3","মৌলের পর্যায়বৃত্ত ধর্ম ও রাসায়নিক বন্ধন","Periodic properties and chemical bonding"],
  ["1-4","রাসায়নিক পরিবর্তন","Chemical changes"],
  ["1-5","কর্মমুখী রসায়ন","Applied chemistry"],
  ["2-1","পরিবেশ রসায়ন","Environmental chemistry"],
  ["2-2","জৈব রসায়ন","Organic chemistry"],
  ["2-3","পরিমাণগত রসায়ন","Quantitative chemistry"],
  ["2-4","তড়িৎ রসায়ন","Electrochemistry"],
  ["2-5","অর্থনৈতিক রসায়ন","Economic chemistry"]
];
export const types = {
  experiment:["এক্সপেরিমেন্ট","Experiments"],
  pdf:["অধ্যায়ের PDF","Chapter PDFs"],
  book:["দাগানো বই","Annotated reading"],
  slides:["ক্লাসের স্লাইড","Class slides"],
  bank:["প্রশ্নব্যাংক","Question bank"],
  video:["ভিডিও","Videos"],
  model:["মডেল","Models"]
};
export const starter = [
  ...activities.map(a=>[a.chapter,"experiment",a.name,a.nameEn,"experiments.html#activity-"+a.chapter]),
  ["1-2","video","শিখার বর্ণ · ভিডিও","Flame colours · video","materials/Sayems_Chemistry_Flame_Colours.mp4"],
  ["1-2","slides","গুণগত রসায়ন · ক্লাস স্লাইড টেমপ্লেট","Qualitative chemistry · class slide template","materials/Sayems_Chemistry_Qualitative_Chemistry_Template.pptx"],
  ["1-2","experiment","শিখা পরীক্ষা","Flame test","experiments.html#flame"],
  ["1-2","pdf","শিখা পরীক্ষার নোট","Flame test notes","materials/flame-test-notes.pdf"],
  ["1-2","bank","গুণগত রসায়ন · অনুশীলন প্রশ্ন","Qualitative chemistry · practice questions","materials/qualitative-practice.pdf"],
  ["1-3","model","পর্যায় সারণি","Periodic table","lab.html#periodic"],
  ["1-3","model","পানির অণু · 2D ও 3D","Water molecule · 2D and 3D","experiments.html#water"],
  ["2-3","experiment","এসিড–ক্ষার টাইট্রেশন","Acid–base titration","lab.html#titration"],
  ["2-4","experiment","তড়িৎ বিশ্লেষণ","Electrolysis","lab.html#electrolysis"]
].map(([chapter,type,title,titleEn,url])=>({chapter,type,title,titleEn,url,public:true}));
export const starterQuiz = [
  ["সোডিয়াম আয়নের শিখার বর্ণ কোনটি?","Which flame colour identifies sodium?",
    ["সোনালি হলুদ","ইটের মতো লাল","আপেল-সবুজ"],["Golden yellow","Brick red","Apple green"],0,
    "উত্তেজিত সোডিয়াম পরমাণু হলুদ আলো নির্গত করে।","Excited sodium atoms emit yellow light."],
  ["ইটের মতো লাল শিখা কোন আয়নের?","Which ion gives a brick-red flame?",
    ["Ba²⁺","Ca²⁺","Na⁺"],["Ba²⁺","Ca²⁺","Na⁺"],1,
    "ক্যালসিয়াম যৌগ শিখায় ইটের মতো লাল বর্ণ দেয়।","Calcium compounds give a brick-red flame."],
  ["বারিয়ামের শিখার বর্ণ কোনটি?","What flame colour is associated with barium?",
    ["সোনালি হলুদ","ইটের মতো লাল","আপেল-সবুজ"],["Golden yellow","Brick red","Apple green"],2,
    "বারিয়াম যৌগ শিখায় আপেল-সবুজ বর্ণ দেয়।","Barium compounds give an apple-green flame."],
  ["একটি p উপস্তরে কয়টি অরবিটাল থাকে?","How many orbitals are in a p subshell?",
    ["১","৩","৫"],["1","3","5"],1,"pₓ, pᵧ ও p_z মিলে তিনটি।","There are three: pₓ, pᵧ and p_z."],
  ["Ksp-এর রাশিতে কোনটি থাকে?","What appears in a Ksp expression?",
    ["দ্রবীভূত আয়নের সক্রিয়তা","বিশুদ্ধ কঠিন লবণের ঘনমাত্রা","পাত্রের আয়তন"],["Activities of dissolved ions","Concentration of the pure solid salt","Vessel volume"],0,
    "বিশুদ্ধ কঠিন পদার্থের সক্রিয়তা ১ ধরা হয়।","The activity of the pure solid is taken as 1."]
].map(([title,titleEn,options,optionsEn,answer,explanation,explanationEn])=>({chapter:"1-2",title,titleEn,options,optionsEn,answer,explanation,explanationEn,public:true}));

starterQuiz.push(...activities);

// Each entry contains a summary, a written question and an answer outline in both languages.
export const chapterReview = {
  "1-1": [
    "ল্যাবরেটরিতে কাজের আগে লেবেল ও হ্যাজার্ড চিহ্ন পড়তে হয়। গগলস, ল্যাব কোট ও উপযুক্ত গ্লাভস ঝুঁকি কমায়।",
    "Read labels and hazard pictograms before working in a lab. Goggles, a lab coat and suitable gloves reduce exposure.",
    "একটি বোতলে ক্ষয়কারী পদার্থের চিহ্ন থাকলে কীভাবে কাজের প্রস্তুতি নেবে?",
    "How would you prepare to handle a bottle labelled corrosive?",
    "লেবেল ও নিরাপত্তা তথ্য পড়বে, প্রয়োজনীয় সুরক্ষা সরঞ্জাম পরবে এবং শিক্ষকের নির্দেশনা নেবে।",
    "Read the label and safety information, use appropriate protection, and follow the teacher’s instructions."
  ],
  "1-2": [
    "গুণগত বিশ্লেষণে পর্যবেক্ষণ থেকে আয়ন শনাক্ত করা হয়। শিখা পরীক্ষা ও অধঃক্ষেপ পরীক্ষা পরস্পরকে সম্পূরক করে।",
    "Qualitative analysis uses observations to identify ions. Flame and precipitation tests provide complementary evidence.",
    "একটি নমুনা সোনালি হলুদ শিখা দেয়। কোন আয়ন থাকতে পারে? পর্যবেক্ষণের কারণ লেখো।",
    "A sample gives a golden-yellow flame. Which ion may be present, and why does the colour appear?",
    "সোডিয়াম আয়ন থাকতে পারে। শিখায় উত্তেজিত সোডিয়াম পরমাণু নিম্ন শক্তিস্তরে ফিরে হলুদ আলো নির্গত করে।",
    "Sodium ions may be present. Excited sodium atoms emit yellow light as they return to a lower energy level."
  ],
  "1-3": [
    "একই পর্যায়ে কার্যকর নিউক্লীয় আধান সাধারণত বাড়ে এবং পরমাণুর ব্যাসার্ধ কমে। VSEPR দিয়ে অণুর আকৃতি অনুমান করা যায়।",
    "Effective nuclear charge generally increases and atomic radius decreases across a period. VSEPR predicts molecular shape.",
    "CH₄ ও NH₃-এর বন্ধন কোণ সমান নয় কেন?",
    "Why are the bond angles in CH₄ and NH₃ different?",
    "NH₃-এ একটি নিঃসঙ্গ ইলেকট্রন জোড় আছে। এর বিকর্ষণে H–N–H কোণ CH₄-এর 109.5° থেকে কম হয়।",
    "NH₃ has one lone pair. Its repulsion compresses the H–N–H angle below the 109.5° angle in CH₄."
  ],
  "1-4": [
    "সাম্যাবস্থায় সম্মুখ ও বিপরীত বিক্রিয়ার হার সমান। অনুঘটক উভয় বিক্রিয়ার হার বাড়ায়।",
    "At equilibrium, forward and reverse reaction rates are equal. A catalyst speeds up both reactions.",
    "অনুঘটক যোগ করলে সাম্য ধ্রুবকের কী পরিবর্তন হয়?",
    "How does adding a catalyst change the equilibrium constant?",
    "নির্দিষ্ট তাপমাত্রায় সাম্য ধ্রুবক অপরিবর্তিত থাকে। সাম্যে পৌঁছানোর সময় কমে।",
    "At fixed temperature the equilibrium constant stays the same. Equilibrium is reached sooner."
  ],
  "1-5": [
    "খাদ্য সংরক্ষণে অণুজীবের বৃদ্ধি ও রাসায়নিক পরিবর্তন নিয়ন্ত্রণ করা হয়। লবণ, চিনি ও শুকানো খাদ্যের পানি সক্রিয়তা কমাতে পারে।",
    "Food preservation limits microbial growth and chemical changes. Salt, sugar and drying can lower water activity.",
    "জ্যামে চিনি কীভাবে সংরক্ষণে সাহায্য করে?",
    "How does sugar help preserve jam?",
    "চিনি পানির সক্রিয়তা কমায়। ফলে অনেক অণুজীবের বৃদ্ধি ধীর হয়।",
    "Sugar lowers water activity, slowing the growth of many microorganisms."
  ],
  "2-1": [
    "দূষকের উৎস, রাসায়নিক রূপ ও প্রভাব আলাদা করে বিশ্লেষণ করতে হয়। অক্সিজেনের চাহিদা জলদূষণ বুঝতে সহায়তা করে।",
    "Environmental analysis considers pollutant sources, chemical forms and effects. Oxygen demand helps assess water pollution.",
    "পুকুরে বেশি জৈব বর্জ্য পড়লে দ্রবীভূত অক্সিজেন কমতে পারে কেন?",
    "Why can dissolved oxygen fall when organic waste enters a pond?",
    "অণুজীব জৈব পদার্থ ভাঙতে দ্রবীভূত অক্সিজেন ব্যবহার করে। অক্সিজেনের চাহিদা বেড়ে যায়।",
    "Microorganisms consume dissolved oxygen while breaking down organic matter, raising oxygen demand."
  ],
  "2-2": [
    "কার্যকরী মূলক জৈব যৌগের অনেক বিক্রিয়া নির্ধারণ করে। সংযোজন, প্রতিস্থাপন ও অপসারণে বন্ধনের পরিবর্তন আলাদা।",
    "Functional groups govern many organic reactions. Addition, substitution and elimination change bonds in different ways.",
    "ইথিনের সঙ্গে ব্রোমিনের বিক্রিয়াকে সংযোজন বলা হয় কেন?",
    "Why is the reaction of ethene with bromine classified as addition?",
    "C=C বন্ধনের π অংশ ভেঙে দুই কার্বনে একটি করে Br যুক্ত হয়। উৎপাদ 1,2-ডাইব্রোমোইথেন।",
    "The π component of C=C is replaced by a C–Br bond at each carbon, forming 1,2-dibromoethane."
  ],
  "2-3": [
    "মোলারিটি হলো প্রতি লিটার দ্রবণে দ্রবের মোলসংখ্যা। টাইট্রেশনে সমীকরণের মোল অনুপাত প্রয়োগ করতে হয়।",
    "Molarity is moles of solute per litre of solution. Titration calculations use the equation’s mole ratio.",
    "0.10 M HCl-এর 20.0 mL প্রশমিত করতে 0.10 M NaOH কত mL লাগবে?",
    "What volume of 0.10 M NaOH neutralizes 20.0 mL of 0.10 M HCl?",
    "সমীকরণে HCl ও NaOH-এর অনুপাত 1:1। মোলারিটি সমান, তাই NaOH লাগবে 20.0 mL।",
    "HCl and NaOH react in a 1:1 ratio. With equal molarities, 20.0 mL of NaOH is needed."
  ],
  "2-4": [
    "অ্যানোডে জারণ এবং ক্যাথোডে বিজারণ ঘটে। গ্যালভানিক কোষে বাহ্যিক বর্তনী দিয়ে ইলেকট্রন প্রবাহিত হয়।",
    "Oxidation occurs at the anode and reduction at the cathode. Electrons travel through the external circuit of a galvanic cell.",
    "ড্যানিয়েল কোষে Zn ও Cu ইলেকট্রোডের কোনটি অ্যানোড এবং কেন?",
    "Which electrode is the anode in a Daniell cell, and why?",
    "Zn অ্যানোড। সেখানে Zn → Zn²⁺ + 2e⁻ বিক্রিয়ায় জারণ হয়।",
    "Zn is the anode. Oxidation occurs there as Zn → Zn²⁺ + 2e⁻."
  ],
  "2-5": [
    "শিল্পে কাঁচামাল, শক্তি, ফলন, ব্যয় ও বর্জ্য বিবেচনা করে উৎপাদন পদ্ধতি বেছে নেওয়া হয়।",
    "Industrial processes are selected by considering feedstocks, energy, yield, cost and waste.",
    "অ্যামোনিয়া উৎপাদনে উচ্চ চাপ ফলন বাড়ায় কেন?",
    "Why does higher pressure increase ammonia yield?",
    "N₂ + 3H₂ ⇌ 2NH₃ বিক্রিয়ায় উৎপাদের দিকে গ্যাসের মোল কম। চাপ বাড়লে সাম্য সেদিকে সরে।",
    "In N₂ + 3H₂ ⇌ 2NH₃, the product side has fewer gas moles. Higher pressure shifts equilibrium toward ammonia."
  ]
};
