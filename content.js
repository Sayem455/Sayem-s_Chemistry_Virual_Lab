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
  ...chapters.map(([id,bn,en])=>[id,"video",bn+" · ল্যাব ভিডিও",en+" · lab videos","lab.html#videos-"+id]),
  ...activities.map(a=>[a.chapter,"experiment",a.name,a.nameEn,"experiments.html#activity-"+a.chapter]),
  ["1-2","video","শিখার বর্ণ · ভিডিও","Flame colours · video","materials/Sayems_Chemistry_Flame_Colours.mp4"],
  ["1-2","slides","গুণগত রসায়ন · ক্লাস স্লাইড টেমপ্লেট","Qualitative chemistry · class slide template","materials/Sayems_Chemistry_Qualitative_Chemistry_Template.pptx"],
  ["1-2","experiment","শিখা পরীক্ষা","Flame test","experiments.html#flame"],
  ["1-2","pdf","শিখা পরীক্ষার নোট","Flame test notes","materials/flame-test-notes.pdf"],
  ["1-2","bank","গুণগত রসায়ন · অনুশীলন প্রশ্ন","Qualitative chemistry · practice questions","materials/qualitative-practice.pdf"],
  ["1-3","model","পূর্ণ পর্যায় সারণি","Full periodic table","molecular-explorer.html#periodic"],
  ["1-3","model","2D ও 3D অণুর গঠন","2D and 3D molecular explorer","molecular-explorer.html"],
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

// Original HSC-level bilingual practice questions; intentionally independent of protected files.
const extraPractice = [
  ["1-1","ল্যাবের কোনো পাত্রের লেবেল অস্পষ্ট হলে কী করা উচিত?","What should you do if the label on a lab container is unclear?",["অনুমান করা","শিক্ষককে জানানো","নিজে পরীক্ষা করা"],["Guess","Tell the teacher","Test it yourself"],1,"অজানা পদার্থ ব্যবহার না করে শিক্ষকের সাহায্য নিতে হয়।","Do not use an unidentified substance; ask your teacher."],
  ["1-1","সুরক্ষা চশমার প্রধান কাজ কী?","What is the main purpose of safety goggles?",["চোখের সুরক্ষা","তাপমাত্রা মাপা","আয়তন মাপা"],["Protect eyes","Measure temperature","Measure volume"],0,"সুরক্ষা চশমা চোখকে ছিটকে আসা পদার্থ থেকে রক্ষা করতে সাহায্য করে।","Goggles help protect the eyes from splashes."],
  ["1-2","প্রধান কোয়ান্টাম সংখ্যা n = 3 হলে কয়টি উপস্তর সম্ভব?","How many subshells are possible for n = 3?",["2","3","6"],["2","3","6"],1,"l = 0, 1, 2; অর্থাৎ 3s, 3p ও 3d।","l = 0, 1, 2: the 3s, 3p and 3d subshells."],
  ["1-2","একটি অরবিটালে সর্বোচ্চ কয়টি ইলেকট্রন থাকে?","What is the maximum number of electrons in one orbital?",["1","2","6"],["1","2","6"],1,"পাউলির বর্জন নীতি অনুযায়ী বিপরীত স্পিনের দুটি ইলেকট্রন থাকতে পারে।","The Pauli exclusion principle permits two electrons with opposite spins."],
  ["1-3","CO₂ অণুর বন্ধন কোণ কত?","What is the bond angle in CO₂?",["104.5°","120°","180°"],["104.5°","120°","180°"],2,"কেন্দ্রীয় কার্বনের দুটি ইলেকট্রন অঞ্চল থাকায় অণু সরলরৈখিক।","Two electron domains at carbon give a linear molecule."],
  ["1-3","একই পর্যায়ে বাম থেকে ডানে পরমাণুর ব্যাসার্ধ সাধারণত কী হয়?","Across a period, how does atomic radius generally change?",["কমে","বাড়ে","অপরিবর্তিত"],["Decreases","Increases","Unchanged"],0,"কার্যকর নিউক্লীয় আধান বৃদ্ধির ফলে ব্যাসার্ধ সাধারণত কমে।","Increasing effective nuclear charge generally reduces the radius."],
  ["1-4","25°C তাপমাত্রায় বিশুদ্ধ পানির pH কত?","What is the pH of pure water at 25°C?",["0","7","14"],["0","7","14"],1,"এই তাপমাত্রায় [H⁺] = 10⁻⁷ mol L⁻¹।","At this temperature, [H⁺] = 10⁻⁷ mol L⁻¹."],
  ["1-4","উষ্মাক্ষেপী বিক্রিয়ার ΔH-এর চিহ্ন কী?","What is the sign of ΔH for an exothermic reaction?",["ধনাত্মক","ঋণাত্মক","সবসময় শূন্য"],["Positive","Negative","Always zero"],1,"সিস্টেম তাপ বর্জন করলে এনথালপি কমে।","The system loses heat and its enthalpy decreases."],
  ["1-5","অ্যান্টিঅক্সিডেন্টের প্রধান ভূমিকা কী?","What is the main role of an antioxidant?",["জারণ ধীর করা","ঘনত্ব বাড়ানো","pH সবসময় 7 করা"],["Slow oxidation","Increase density","Always set pH to 7"],0,"অ্যান্টিঅক্সিডেন্ট জারণের হার কমাতে সাহায্য করে।","Antioxidants help slow oxidation."],
  ["1-5","দুধ কোন ধরনের বিচ্ছুরিত ব্যবস্থা?","What kind of dispersed system is milk?",["বিশুদ্ধ মৌল","ইমালশন","গ্যাসীয় দ্রবণ"],["Pure element","Emulsion","Gaseous solution"],1,"দুধে অন্যান্য উপাদানের সঙ্গে পানিতে চর্বির ক্ষুদ্র কণা বিচ্ছুরিত থাকে।","Milk contains fat droplets dispersed in water, among other components."],
  ["2-1","ডাল্টনের সূত্রে গ্যাস মিশ্রণের মোট চাপ কী?","According to Dalton's law, what is total pressure?",["আংশিক চাপগুলোর যোগফল","আংশিক চাপগুলোর গুণফল","সর্বনিম্ন আংশিক চাপ"],["Sum of partial pressures","Product of partial pressures","Lowest partial pressure"],0,"আদর্শ গ্যাসের মিশ্রণে P = ΣPᵢ।","For an ideal gas mixture, P = ΣPᵢ."],
  ["2-1","CO₂ প্রধানত কোন প্রাকৃতিক প্রভাবের সঙ্গে সম্পর্কিত?","CO₂ is most directly associated with which natural effect?",["গ্রিনহাউস প্রভাব","চৌম্বকত্ব","আলোক তড়িৎ প্রভাব"],["Greenhouse effect","Magnetism","Photoelectric effect"],0,"CO₂ অবলোহিত বিকিরণ শোষণ করতে পারে।","CO₂ can absorb infrared radiation."],
  ["2-2","ইথিনে কার্বনের হাইব্রিডাইজেশন কী?","What is the hybridization of carbon in ethene?",["sp","sp²","sp³"],["sp","sp²","sp³"],1,"প্রতিটি কার্বনে তিনটি σ বন্ধনের অঞ্চল ও একটি π বন্ধন থাকে।","Each carbon has three sigma bonding domains and a pi bond."],
  ["2-2","অ্যালডিহাইডের কার্যকরী মূলক কোনটি?","Which is the aldehyde functional group?",["–OH","–CHO","–COOH"],["–OH","–CHO","–COOH"],1,"অ্যালডিহাইডে প্রান্তীয় কার্বনিল কার্বনের সঙ্গে H যুক্ত থাকে।","An aldehyde has a terminal carbonyl carbon bonded to H."],
  ["2-3","2 mol পদার্থে কণার সংখ্যা কত?","How many particles are in 2 mol of a substance?",["Nₐ/2","Nₐ","2Nₐ"],["Nₐ/2","Nₐ","2Nₐ"],2,"কণার সংখ্যা = মোল সংখ্যা × অ্যাভোগাড্রো ধ্রুবক।","Particle count equals moles multiplied by Avogadro's constant."],
  ["2-3","0.50 mol দ্রব 2 L দ্রবণে থাকলে মোলারিটি কত?","What is the molarity of 0.50 mol solute in 2 L of solution?",["0.25 M","1 M","4 M"],["0.25 M","1 M","4 M"],0,"মোলারিটি = 0.50/2 = 0.25 mol L⁻¹।","Molarity = 0.50/2 = 0.25 mol L⁻¹."],
  ["2-4","জারণে কী ঘটে?","What happens during oxidation?",["ইলেকট্রন গ্রহণ","ইলেকট্রন ত্যাগ","নিউট্রন গ্রহণ"],["Gain electrons","Lose electrons","Gain neutrons"],1,"জারণ হলো ইলেকট্রন ত্যাগের প্রক্রিয়া।","Oxidation is electron loss."],
  ["2-4","স্বতঃস্ফূর্ত গ্যালভানিক কোষের Ecell-এর চিহ্ন কী?","What is the sign of Ecell for a spontaneous galvanic cell?",["ধনাত্মক","ঋণাত্মক","সবসময় শূন্য"],["Positive","Negative","Always zero"],0,"ΔG = −nFEcell; স্বতঃস্ফূর্ত বিক্রিয়ায় ΔG < 0।","ΔG = −nFEcell; a spontaneous reaction has ΔG < 0."],
  ["2-5","ভগ্নাংশ পাতনে পৃথকীকরণের ভিত্তি কী?","What property drives separation in fractional distillation?",["স্ফুটনাঙ্কের পার্থক্য","ভরের সমতা","শুধু বর্ণ"],["Differences in boiling points","Equal masses","Colour alone"],0,"বিভিন্ন উপাদানের উদ্বায়িতা ও স্ফুটনাঙ্ক আলাদা।","Components have different volatilities and boiling points."],
  ["2-5","পলিমার কী দিয়ে গঠিত?","What is a polymer made from?",["পুনরাবৃত্ত মনোমার একক","শুধু ধাতব আয়ন","একটি নিউট্রন"],["Repeating monomer units","Only metal ions","One neutron"],0,"পলিমারে অনেক পুনরাবৃত্ত গাঠনিক একক যুক্ত থাকে।","Polymers contain many repeating structural units."]
];
starterQuiz.push(...extraPractice.map(([chapter,title,titleEn,options,optionsEn,answer,explanation,explanationEn])=>({chapter,title,titleEn,options,optionsEn,answer,explanation,explanationEn,public:true})));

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
