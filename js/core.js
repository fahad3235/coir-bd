"use strict";
/* Coir BD core data + pure logic. Sources labelled per fact; checked 2026-12-28. */
const FACTS=[
{id:"what",src:"FAO coir processing report; BSS 29 Nov 2026",
 en:{t:"Fibre from the husk, not the nut",b:"Coir is the coarse fibre in the mesocarp — the fibrous husk between a coconut's (Cocos nucifera) outer skin and hard shell. In Bangla it is chhobra (ছোবড়া). The husk is about 30–35% of a mature coconut's weight (BSS)."},
 bn:{t:"আঁশ আসে ছোবড়া থেকে, বাদাম থেকে নয়",b:"কয়ার হলো নারিকেলের (Cocos nucifera) বাইরের খোসা ও শক্ত খোলের মাঝের আঁশযুক্ত ছোবড়ার মোটা আঁশ। বাংলায় একে ছোবড়া বলে। পাকা নারিকেলের ওজনের প্রায় ৩০–৩৫% ছোবড়া (বাসস)।"}},
{id:"split",src:"BSS 29 Nov 2026 (decorticator yield)",
 en:{t:"Roughly 30% fibre, 70% pith",b:"Modern decorticator machines extract roughly 30% long fibre and 70% dust/pith from husks (BSS). The pith is washed to cut salinity (EC), sun-dried and pressed into 5 kg cocopeat blocks."},
 bn:{t:"প্রায় ৩০% আঁশ, ৭০% গুঁড়া",b:"আধুনিক ডিকর্টিকেটর মেশিনে ছোবড়া থেকে প্রায় ৩০% লম্বা আঁশ ও ৭০% গুঁড়া/পিথ পাওয়া যায় (বাসস)। লবণাক্ততা (EC) কমাতে ধুয়ে রোদে শুকিয়ে ৫ কেজির কোকোপিট ব্লক করা হয়।"}},
{id:"bdprod",src:"FAOSTAT 2024 via Global Farms summary",
 en:{t:"Bangladesh: ~10,279 t raw coir (2024)",b:"FAOSTAT put world raw coir at about 1.77 million tonnes in 2024; Bangladesh produced 10,279 t (0.6%), far behind India (~59%), Viet Nam (~24%) and Sri Lanka (~9%). Small share, real base."},
 bn:{t:"বাংলাদেশ: ২০২৪-এ প্রায় ১০,২৭৯ টন কাঁচা কয়ার",b:"FAOSTAT অনুযায়ী ২০২৪-এ বিশ্বে কাঁচা কয়ার প্রায় ১৭.৭ লক্ষ টন; বাংলাদেশের উৎপাদন ১০,২৭৯ টন (০.৬%), ভারত (~৫৯%), ভিয়েতনাম (~২৪%) ও শ্রীলঙ্কার (~৯%) অনেক পেছনে। অংশ ছোট, ভিত্তি সত্যি।"}},
{id:"hubs",src:"BSS 29 Nov 2026; Dhaka Tribune (Sutiakathi)",
 en:{t:"Southern hubs, 100,000+ livelihoods",b:"Hundreds of small/medium coir factories cluster in Nesarabad (Swarupkathi), Pirojpur; Bagerhat Sadar and Fakirhat; Raipur, Lakshmipur; Begumganj and Subarnachar, Noakhali — employing over 100,000 people directly and indirectly (BSS). Sutiakathi's rope/paposh cottage trade dates to about 1948 (Dhaka Tribune)."},
 bn:{t:"দক্ষিণের কেন্দ্র, লক্ষাধিক জীবিকা",b:"শত শত ছোট-মাঝারি কারখানা পিরোজপুরের নেছারাবাদ (স্বরূপকাঠি), বাগেরহাট সদর ও ফকিরহাট, লক্ষ্মীপুরের রায়পুর, নোয়াখালীর বেগমগঞ্জ ও সুবর্ণচরে — প্রত্যক্ষ-পরোক্ষভাবে লক্ষাধিক মানুষের কর্মসংস্থান (বাসস)। সুতিয়াকাঠির দড়ি-পাপোশ কুটিরশিল্প প্রায় ১৯৪৮ থেকে (ঢাকা ট্রিবিউন)।"}},
{id:"brownwhite",src:"FAO coir processing report",
 en:{t:"Brown vs white coir",b:"Brown coir comes from fully mature husks: thick, stiff, abrasion-resistant — doormats, brushes, rubberised coir. White coir comes from green, immature husks retted for months: finer, smoother, easier to dye, weaker — yarn, rope, mats (FAO)."},
 bn:{t:"বাদামি বনাম সাদা কয়ার",b:"বাদামি কয়ার পাকা ছোবড়া থেকে: মোটা, শক্ত, ঘষা-সহনশীল — পাপোশ, ব্রাশ, রাবারাইজড কয়ার। সাদা কয়ার কাঁচা ছোবড়া মাসের পর মাস পচিয়ে: সূক্ষ্ম, মসৃণ, রং ধরে ভালো, দুর্বলতর — সুতা, দড়ি, মাদুর (FAO)।"}},
{id:"retting",src:"FAO coir processing report",
 en:{t:"Retting: months, or days with machines",b:"Traditional retting soaks husks 3–6 months in brackish ponds, or 10–12 months in salt backwaters/lagoons, then beating extracts the fibre. Mechanical decortication needs only about 5 days' immersion; microbial-enzyme routes cut retting to 3–5 days (FAO). Long retting pollutes surface water — a real cost, not a detail."},
 bn:{t:"পচানো: মাস, অথবা মেশিনে দিন",b:"ঐতিহ্যবাহী পদ্ধতিতে লোনা পুকুরে ৩–৬ মাস, লোনা খাঁড়ি/লেগুনে ১০–১২ মাস ভিজিয়ে তারপর পিটিয়ে আঁশ বের করা হয়। যান্ত্রিক ডিকর্টিকেশনে লাগে প্রায় ৫ দিন ভেজানো; এনজাইম পদ্ধতিতে ৩–৫ দিন (FAO)। দীর্ঘ পচানো পানি দূষিত করে — এটা আসল খরচ।"}},
{id:"lignin",src:"FAO table vs later reviews — shown apart",
 en:{t:"High lignin, figures disagree",b:"Coir's stiffness and rot/salt-water resistance come from exceptionally high lignin. FAO's table puts brown coir at about 35% cellulose / 32% lignin; later reviews report lignin nearer 40–46%. Both are shown here apart — method and origin move the number. FAO also notes 56–65% of fibre is long (>150 mm, staple up to 350 mm)."},
 bn:{t:"বেশি লিগনিন, সংখ্যায় মতভেদ",b:"কয়ারের শক্তভাব ও পচন/লোনা-পানি সহনশীলতার কারণ অস্বাভাবিক বেশি লিগনিন। FAO-র টেবিলে বাদামি কয়ারে সেলুলোজ প্রায় ৩৫% / লিগনিন ৩২%; পরের রিভিউতে লিগনিন ৪০–৪৬%-এর কাছাকাছি। দুটোই আলাদা করে দেখানো হলো — পদ্ধতি ও উৎসে সংখ্যা বদলায়। FAO আরও বলে ৫৬–৬৫% আঁশ লম্বা (>১৫০ মিমি, সর্বোচ্চ ৩৫০ মিমি)।"}},
{id:"exports",src:"BSS 29 Nov 2026 citing EPB/industry; HS 530500",
 en:{t:"Exports still small; HS 530500",b:"Cocopeat and fibre export in small quantities to China, South Korea, Japan, UAE, Saudi Arabia, Germany, the UK and the Netherlands (EPB/industry via BSS). Raw/processed unspun coir sits under HS 530500. No live prices are shown in this app — none were verified."},
 bn:{t:"রপ্তানি এখনো ছোট; HS 530500",b:"কোকোপিট ও আঁশ অল্প পরিমাণে চীন, দক্ষিণ কোরিয়া, জাপান, আমিরাত, সৌদি আরব, জার্মানি, যুক্তরাজ্য ও নেদারল্যান্ডসে যায় (EPB/শিল্পসূত্র, বাসস)। কাঁচা/প্রক্রিয়াজাত অনাবর্তিত কয়ার HS 530500-এর আওতায়। এই অ্যাপে লাইভ দাম নেই — যাচাই করা যায়নি।"}}];
const USES=[
{id:"cocopeat",cat:"agri",en:{t:"Cocopeat / coir pith blocks",b:"Washed, dried pith pressed into 5 kg blocks; growing medium that holds water. Check EC before use."},bn:{t:"কোকোপিট / পিথ ব্লক",b:"ধোয়া-শুকানো পিথ চেপে ৫ কেজির ব্লক; পানি ধরে রাখা চাষের মাধ্যম। ব্যবহারের আগে EC দেখুন।"}},
{id:"paposh",cat:"home",en:{t:"Paposh (doormats) & matting",b:"Sutiakathi's signature: coir yarn woven into doormats, mats and runners that scrape mud and survive wet feet."},bn:{t:"পাপোশ ও মাদুর",b:"সুতিয়াকাঠির পরিচিতি: কয়ার সুতায় বোনা পাপোশ, মাদুর, রানার — কাদা ঘষে তোলে, ভেজা পায়ে টেকে।"}},
{id:"rope",cat:"industry",en:{t:"Rope & yarn (kata)",b:"Longer, tougher fibres (katchi) become rope for launches, boats and trawlers; finer yarn is spun as kata."},bn:{t:"দড়ি ও সুতা (কাটা)",b:"লম্বা শক্ত আঁশ (কাচি) দিয়ে লঞ্চ-নৌকা-ট্রলারের দড়ি; সূক্ষ্ম সুতা কাটা নামে পাকানো হয়।"}},
{id:"rubberised",cat:"home",en:{t:"Rubberised coir sheets",b:"Long fibre bonded with natural latex under heat and pressure — mattress and upholstery padding that breathes."},bn:{t:"রাবারাইজড কয়ার শিট",b:"লম্বা আঁশ প্রাকৃতিক ল্যাটেক্সে তাপ-চাপে জোড়া — তোষক ও আসবাবের হাওয়া-চলা প্যাডিং।"}},
{id:"geotextile",cat:"industry",en:{t:"Geotextiles & erosion blankets",b:"Woven coir nets/blankets hold riverbank and slope soil while vegetation establishes, then biodegrade in place."},bn:{t:"জিওটেক্সটাইল ও ভাঙন-রোধী চাদর",b:"বোনা কয়ার জাল/চাদর নদীতীর ও ঢালের মাটি ধরে রাখে গাছ গজানো পর্যন্ত, তারপর মাটিতেই মিশে যায়।"}},
{id:"brush",cat:"home",en:{t:"Brushes & brooms",b:"Stiff bristle fibre makes kitchen, toilet and industrial brushes that keep working wet."},bn:{t:"ব্রাশ ও ঝাড়ু",b:"শক্ত ব্রিসল আঁশে রান্নাঘর, টয়লেট ও শিল্পের ব্রাশ — ভেজা অবস্থায়ও কাজ করে।"}},
{id:"board",cat:"industry",en:{t:"Coir boards",b:"Processed fibre pressed into boards as a wood alternative (BSS) — quality varies; test before structural use."},bn:{t:"কয়ার বোর্ড",b:"প্রক্রিয়াজাত আঁশ চেপে কাঠের বিকল্প বোর্ড (বাসস) — মান ভিন্ন হয়; কাঠামোগত কাজের আগে পরীক্ষা করুন।"}},
{id:"pots",cat:"agri",en:{t:"Nursery pots",b:"Biodegradable coir pots plant straight into soil, roots and all — no plastic to strip at transplant."},bn:{t:"নার্সারি টব",b:"পচনশীল কয়ার টব শিকড়সহ সরাসরি মাটিতে বসে — রোপণে প্লাস্টিক খুলতে হয় না।"}}];
const SAFETY=[
{id:"ec",en:{t:"Wash pith, check EC",b:"Unwashed pith can carry salt. Wash until runoff EC is acceptable for your crop; never assume a block is ready."},bn:{t:"পিথ ধুয়ে EC দেখুন",b:"না-ধোয়া পিথে লবণ থাকতে পারে। ফসলের উপযোগী EC না আসা পর্যন্ত ধুতে থাকুন; ব্লক তৈরি ধরে নেবেন না।"}},
{id:"retting-water",en:{t:"Retting water is polluted water",b:"Months of retting load ponds/backwaters with organics and polyphenols (FAO). Keep retting away from drinking/fish water where possible."},bn:{t:"পচানো পানি দূষিত পানি",b:"মাসব্যাপী পচানোয় পুকুর/খাঁড়িতে জৈব পদার্থ ও পলিফেনল জমে (FAO)। সম্ভব হলে পানীয়/মাছের পানি থেকে দূরে রাখুন।"}},
{id:"dust",en:{t:"Dust at the decorticator",b:"Dry husk beating throws fine dust. Mask and eye protection for operators; keep children out of the dust zone."},bn:{t:"ডিকর্টিকেটরে ধুলা",b:"শুকনো ছোবড়া পেটালে সূক্ষ্ম ধুলা ওড়ে। অপারেটরের মাস্ক ও চোখের সুরক্ষা; শিশুদের ধুলার এলাকা থেকে দূরে রাখুন।"}},
{id:"dry",en:{t:"Dry before baling",b:"Wet fibre moulds and loses grade. FAO drying trials worked from ~50% moisture down to ~15%, a common contract limit."},bn:{t:"বেল করার আগে শুকান",b:"ভেজা আঁশে ছত্রাক ধরে, গ্রেড নামে। FAO-র শুকানোর পরীক্ষায় ~৫০% আর্দ্রতা থেকে ~১৫%-এ নামানো হয়, যা প্রচলিত চুক্তির সীমা।"}},
{id:"fire",en:{t:"Dry husk burns fast",b:"Stored husk and fibre are fuel. Keep stacks away from stoves/sparks and leave fire lanes in godowns."},bn:{t:"শুকনো ছোবড়া দ্রুত জ্বলে",b:"মজুত ছোবড়া ও আঁশ জ্বালানি। চুলা/স্ফুলিঙ্গ থেকে দূরে রাখুন, গুদামে আগুনের গলি রাখুন।"}},
{id:"grade",en:{t:"Grade honestly",b:"Buyers grade on colour, length and cleanliness (impurity/pith/moisture). Mixed lots sold as long fibre kill repeat orders."},bn:{t:"সৎভাবে গ্রেড করুন",b:"ক্রেতা রং, দৈর্ঘ্য ও পরিচ্ছন্নতা (ময়লা/পিথ/আর্দ্রতা) দেখে গ্রেড করে। মিশ্র লট লম্বা আঁশ বলে বিক্রি করলে পরের অর্ডার মরে।"}}];
const QUIZ=[
{q:{en:"Coir fibre comes from which part?",bn:"কয়ার আঁশ কোন অংশ থেকে আসে?"},opts:[{en:"The husk (mesocarp)",bn:"ছোবড়া (মেসোকার্প)"},{en:"The shell",bn:"শক্ত খোল"},{en:"The leaves",bn:"পাতা"}],a:0},
{q:{en:"Decorticator split is roughly…",bn:"ডিকর্টিকেটরে ভাগ প্রায়…"},opts:[{en:"70% fibre / 30% pith",bn:"৭০% আঁশ / ৩০% পিথ"},{en:"30% fibre / 70% pith",bn:"৩০% আঁশ / ৭০% পিথ"},{en:"50/50",bn:"৫০/৫০"}],a:1},
{q:{en:"Brown coir comes from…",bn:"বাদামি কয়ার আসে…"},opts:[{en:"Green husks",bn:"কাঁচা ছোবড়া"},{en:"Mature husks",bn:"পাকা ছোবড়া"},{en:"Roots",bn:"শিকড়"}],a:1},
{q:{en:"Traditional backwater retting can take…",bn:"ঐতিহ্যবাহী খাঁড়িতে পচানো লাগতে পারে…"},opts:[{en:"3–5 days",bn:"৩–৫ দিন"},{en:"3–6 weeks",bn:"৩–৬ সপ্তাহ"},{en:"10–12 months",bn:"১০–১২ মাস"}],a:2},
{q:{en:"FAOSTAT 2024: Bangladesh raw coir ≈",bn:"FAOSTAT ২০২৪: বাংলাদেশের কাঁচা কয়ার ≈"},opts:[{en:"10,279 t",bn:"১০,২৭৯ টন"},{en:"165,000 t",bn:"১,৬৫,০০০ টন"},{en:"1.05 million t",bn:"১০.৫ লক্ষ টন"}],a:0},
{q:{en:"Cocopeat blocks are commonly…",bn:"কোকোপিট ব্লক সাধারণত…"},opts:[{en:"1 kg",bn:"১ কেজি"},{en:"5 kg",bn:"৫ কেজি"},{en:"25 kg",bn:"২৫ কেজি"}],a:1},
{q:{en:"Which town is famed for paposh?",bn:"পাপোশের জন্য বিখ্যাত কোন এলাকা?"},opts:[{en:"Sutiakathi, Pirojpur",bn:"সুতিয়াকাঠি, পিরোজপুর"},{en:"Savar, Dhaka",bn:"সাভার, ঢাকা"},{en:"Teknaf, Cox's Bazar",bn:"টেকনাফ, কক্সবাজার"}],a:0},
{q:{en:"Before using pith for seedlings, check…",bn:"চারায় পিথ ব্যবহারের আগে দেখুন…"},opts:[{en:"Colour only",bn:"শুধু রং"},{en:"EC / salinity after washing",bn:"ধোয়ার পর EC / লবণাক্ততা"},{en:"Nothing",bn:"কিছুই না"}],a:1}];
const RETTING={pond:{min:90,max:180,label:{en:"Brackish pond (traditional)",bn:"লোনা পুকুর (ঐতিহ্যবাহী)"}},
 backwater:{min:300,max:365,label:{en:"Salt backwater / lagoon",bn:"লোনা খাঁড়ি / লেগুন"}},
 mechanical:{min:5,max:5,label:{en:"Mechanical decortication (immersion)",bn:"যান্ত্রিক ডিকর্টিকেশন (ভেজানো)"}},
 enzyme:{min:3,max:5,label:{en:"Microbial-enzyme retting",bn:"এনজাইম পচানো"}}};
function num(v){const n=Number(v);return Number.isFinite(n)?n:NaN;}
function huskPlan(nuts,nutKg){nuts=num(nuts);nutKg=num(nutKg);
 if(!Number.isInteger(nuts)||nuts<=0||nuts>10000000)throw new Error("nuts");
 if(!(nutKg>0)||nutKg>5)throw new Error("nutKg");
 const total=nuts*nutKg,huskLow=total*0.30,huskHigh=total*0.35;
 return{totalKg:total,huskLow,huskHigh,fibreLow:huskLow*0.30,fibreHigh:huskHigh*0.30,pithLow:huskLow*0.70,pithHigh:huskHigh*0.70};}
function fibreSplit(huskKg){huskKg=num(huskKg);
 if(!(huskKg>0)||huskKg>1000000)throw new Error("huskKg");
 const fibre=huskKg*0.30,pith=huskKg*0.70;
 return{huskKg,fibreKg:fibre,pithKg:pith,blocks5kg:Math.floor(pith/5),pithRemainderKg:pith-Math.floor(pith/5)*5};}
function readyWindow(dateISO,method){const r=RETTING[method];if(!r)throw new Error("method");
 const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(String(dateISO));if(!m)throw new Error("date");
 const d=new Date(Date.UTC(+m[1],+m[2]-1,+m[3]));
 if(d.getUTCFullYear()!==+m[1]||d.getUTCMonth()!==+m[2]-1||d.getUTCDate()!==+m[3])throw new Error("date");
 const add=n=>{const x=new Date(d);x.setUTCDate(x.getUTCDate()+n);return x.toISOString().slice(0,10);};
 return{method,minDays:r.min,maxDays:r.max,from:add(r.min),to:add(r.max)};}
function validateLog(e,todayISO){if(!e||typeof e!=="object")throw new Error("entry");
 if(!/^\d{4}-\d{2}-\d{2}$/.test(e.date||""))throw new Error("date");
 if(e.date>todayISO)throw new Error("future");
 if(!["husk","fibre","pith","sale"].includes(e.kind))throw new Error("kind");
 const kg=num(e.kg);if(!(kg>0)||kg>100000)throw new Error("kg");
 return{date:e.date,kind:e.kind,kg,note:String(e.note||"").slice(0,120)};}
function parseImport(text){let o;try{o=JSON.parse(text);}catch{throw new Error("json");}
 if(!o||o.app!=="coir-bd"||!Array.isArray(o.entries))throw new Error("shape");
 const today=new Date().toISOString().slice(0,10);
 return o.entries.map(e=>validateLog(e,today));}
function quizScore(answers){if(!Array.isArray(answers)||answers.length!==QUIZ.length)throw new Error("answers");
 return answers.reduce((s,a,i)=>s+(a===QUIZ[i].a?1:0),0);}
function bnDigits(s){return String(s).replace(/[0-9]/g,d=>"০১২৩৪৫৬৭৮৯"[+d]);}
function fmt(n,lang,dec=1){const s=Number(n).toLocaleString("en-US",{minimumFractionDigits:dec,maximumFractionDigits:dec});
 return lang==="bn"?bnDigits(s):s;}
if(typeof module!=="undefined")module.exports={FACTS,USES,SAFETY,QUIZ,RETTING,huskPlan,fibreSplit,readyWindow,validateLog,parseImport,quizScore,bnDigits,fmt};
