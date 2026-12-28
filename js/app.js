"use strict";
const $=id=>document.getElementById(id);
let lang=localStorage.getItem("coir-bd-lang")||"en";
const T={en:{sub:"Coconut coir (ছোবড়া) in Bangladesh — offline, bilingual, source-labelled.",
 tabs:{guide:"Guide",uses:"Grades & uses",plan:"Planner",safety:"Safety",log:"Log",quiz:"Quiz"},
 search:"Search uses…",empty:"No uses match. Try another word.",fav:"☆ Favourite",favOn:"★ Favourited",
 huskT:"Nuts → husk, fibre, pith (bands)",nuts:"Mature nuts (count)",nutKg:"Average whole-nut weight (kg)",
 splitT:"Husk → fibre / pith / 5 kg blocks",huskKg:"Husk (kg)",retT:"Retting ready-date helper",
 start:"Start date",method:"Method",calc:"Calculate",invalid:"Please enter valid values.",
 huskOut:r=>`Husk ≈ ${fmt(r.huskLow,lang)}–${fmt(r.huskHigh,lang)} kg (30–35% of nut weight) · Fibre ≈ ${fmt(r.fibreLow,lang)}–${fmt(r.fibreHigh,lang)} kg · Pith ≈ ${fmt(r.pithLow,lang)}–${fmt(r.pithHigh,lang)} kg. Bands, not promises — variety and moisture move them.`,
 splitOut:r=>`Fibre ≈ ${fmt(r.fibreKg,lang)} kg · Pith ≈ ${fmt(r.pithKg,lang)} kg · ${fmt(r.blocks5kg,lang,0)} × 5 kg cocopeat blocks + ${fmt(r.pithRemainderKg,lang)} kg pith left (before washing/drying loss).`,
 retOut:r=>`Ready window: ${r.from} to ${r.to} (${r.minDays}–${r.maxDays} days, FAO ranges).`,
 safetyDone:"Done",safetyTodo:"Mark done",logT:"Batch log (this device only)",date:"Date",kind:"Kind",kg:"Kg",note:"Note",
 add:"Add entry",noLog:"No entries yet. Your first husk, fibre, pith or sale batch goes here.",
 export:"Export JSON",import:"Import JSON",erase:"Erase all (type DELETE)",check:"Check answers",
 quizBest:s=>`Best score: ${fmt(s,lang,0)} / 8`,quizScore:s=>`You scored ${fmt(s,lang,0)} / 8.`,
 foot:"Sources labelled on each card (FAO, BSS, FAOSTAT, Dhaka Tribune). Estimates are bands. No live prices. Works offline; data stays in your browser."},
 bn:{sub:"বাংলাদেশে নারিকেলের ছোবড়া (কয়ার) — অফলাইন, দ্বিভাষিক, সূত্রসহ।",
 tabs:{guide:"গাইড",uses:"গ্রেড ও ব্যবহার",plan:"পরিকল্পনা",safety:"নিরাপত্তা",log:"খাতা",quiz:"কুইজ"},
 search:"ব্যবহার খুঁজুন…",empty:"কোনো ব্যবহার মেলেনি। অন্য শব্দ চেষ্টা করুন।",fav:"☆ পছন্দ",favOn:"★ পছন্দের",
 huskT:"নারিকেল → ছোবড়া, আঁশ, পিথ (পরিসর)",nuts:"পাকা নারিকেল (সংখ্যা)",nutKg:"গড় পুরো নারিকেলের ওজন (কেজি)",
 splitT:"ছোবড়া → আঁশ / পিথ / ৫ কেজির ব্লক",huskKg:"ছোবড়া (কেজি)",retT:"পচানো শেষের তারিখ",
 start:"শুরুর তারিখ",method:"পদ্ধতি",calc:"হিসাব করুন",invalid:"সঠিক মান দিন।",
 huskOut:r=>`ছোবড়া ≈ ${fmt(r.huskLow,lang)}–${fmt(r.huskHigh,lang)} কেজি (নারিকেলের ওজনের ৩০–৩৫%) · আঁশ ≈ ${fmt(r.fibreLow,lang)}–${fmt(r.fibreHigh,lang)} কেজি · পিথ ≈ ${fmt(r.pithLow,lang)}–${fmt(r.pithHigh,lang)} কেজি। এগুলো পরিসর, প্রতিশ্রুতি নয় — জাত ও আর্দ্রতায় বদলায়।`,
 splitOut:r=>`আঁশ ≈ ${fmt(r.fibreKg,lang)} কেজি · পিথ ≈ ${fmt(r.pithKg,lang)} কেজি · ${fmt(r.blocks5kg,lang,0)}টি ৫ কেজির কোকোপিট ব্লক + ${fmt(r.pithRemainderKg,lang)} কেজি পিথ বাকি (ধোয়া/শুকানোর ক্ষতির আগে)।`,
 retOut:r=>`তৈরি হওয়ার সময়: ${bnDigits(r.from)} থেকে ${bnDigits(r.to)} (${bnDigits(r.minDays)}–${bnDigits(r.maxDays)} দিন, FAO পরিসর)।`,
 safetyDone:"হয়েছে",safetyTodo:"হয়েছে বলে চিহ্ন দিন",logT:"ব্যাচের খাতা (শুধু এই ডিভাইসে)",date:"তারিখ",kind:"ধরন",kg:"কেজি",note:"নোট",
 add:"যোগ করুন",noLog:"এখনো কোনো এন্ট্রি নেই। প্রথম ছোবড়া, আঁশ, পিথ বা বিক্রির ব্যাচ এখানে আসবে।",
 export:"JSON রপ্তানি",import:"JSON আমদানি",erase:"সব মুছুন (DELETE লিখুন)",check:"উত্তর দেখুন",
 quizBest:s=>`সেরা স্কোর: ${fmt(s,lang,0)} / ৮`,quizScore:s=>`আপনার স্কোর ${fmt(s,lang,0)} / ৮।`,
 foot:"প্রতিটি কার্ডে সূত্র দেওয়া (FAO, বাসস, FAOSTAT, ঢাকা ট্রিবিউন)। হিসাব পরিসরভিত্তিক। লাইভ দাম নেই। অফলাইনে চলে; তথ্য আপনার ব্রাউজারেই থাকে।"}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const store=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d;}catch{return d;}};
let favs=store("coir-bd-favs",[]),safetyDone=store("coir-bd-safety",[]),log=store("coir-bd-log",[]);
function render(){
 const t=T[lang];document.documentElement.lang=lang==="bn"?"bn":"en";
 $("appSub").textContent=t.sub;$("langBtn").textContent=lang==="bn"?"English":"বাংলা";$("foot").textContent=t.foot;
 document.querySelectorAll("[data-i]").forEach(el=>{if(t[el.dataset.i])el.textContent=t[el.dataset.i];});
 $("tabs").innerHTML=Object.keys(t.tabs).map((k,i)=>`<button role="tab" data-tab="${k}" aria-selected="${i===0}">${t.tabs[k]}</button>`).join("");
 document.querySelectorAll("#tabs button").forEach(b=>b.onclick=()=>{
  document.querySelectorAll("#tabs button").forEach(x=>x.setAttribute("aria-selected",x===b?"true":"false"));
  document.querySelectorAll(".tab").forEach(s=>s.hidden=s.id!=="tab-"+b.dataset.tab);});
 $("facts").innerHTML=FACTS.map(f=>`<article class="card"><h3>${esc(f[lang].t)}</h3><p>${esc(f[lang].b)}</p><p class="src">${esc(f.src)}</p></article>`).join("");
 $("useSearch").placeholder=t.search;renderUses();
 $("retMethod").innerHTML=Object.entries(RETTING).map(([k,v])=>`<option value="${k}">${esc(v.label[lang])}</option>`).join("");
 $("safety").innerHTML=SAFETY.map(s=>`<article class="card"><h3>${esc(s[lang].t)}</h3><p>${esc(s[lang].b)}</p>
  <button class="fav ${safetyDone.includes(s.id)?"on":""}" data-safety="${s.id}">${safetyDone.includes(s.id)?t.safetyDone:t.safetyTodo}</button></article>`).join("");
 document.querySelectorAll("[data-safety]").forEach(b=>b.onclick=()=>{
  safetyDone=safetyDone.includes(b.dataset.safety)?safetyDone.filter(x=>x!==b.dataset.safety):[...safetyDone,b.dataset.safety];
  localStorage.setItem("coir-bd-safety",JSON.stringify(safetyDone));render();});
 renderLog();renderQuiz();
}
function renderUses(){const t=T[lang],q=$("useSearch").value.trim().toLowerCase(),cat=$("useCat").value;
 const list=USES.filter(u=>(cat==="all"||u.cat===cat)&&(!q||(u.en.t+u.en.b+u.bn.t+u.bn.b).toLowerCase().includes(q)));
 $("useEmpty").hidden=list.length>0;$("useEmpty").textContent=t.empty;
 $("uses").innerHTML=list.map(u=>`<article class="card"><p class="cat">${esc(u.cat)}</p><h3>${esc(u[lang].t)}</h3><p>${esc(u[lang].b)}</p>
  <button class="fav ${favs.includes(u.id)?"on":""}" data-fav="${u.id}">${favs.includes(u.id)?t.favOn:t.fav}</button></article>`).join("");
 document.querySelectorAll("[data-fav]").forEach(b=>b.onclick=()=>{
  favs=favs.includes(b.dataset.fav)?favs.filter(x=>x!==b.dataset.fav):[...favs,b.dataset.fav];
  localStorage.setItem("coir-bd-favs",JSON.stringify(favs));renderUses();});}
function renderLog(){const t=T[lang];
 $("logList").innerHTML=log.length?`<div class="card"><table><tr><th>${t.date}</th><th>${t.kind}</th><th>${t.kg}</th><th>${t.note}</th></tr>${
  log.map(e=>`<tr><td>${esc(lang==="bn"?bnDigits(e.date):e.date)}</td><td>${esc(e.kind)}</td><td>${fmt(e.kg,lang)}</td><td>${esc(e.note)}</td></tr>`).join("")}</table></div>`
  :`<p>${t.noLog}</p>`;}
function renderQuiz(){const best=store("coir-bd-quiz-best",null);
 $("quiz").innerHTML=QUIZ.map((q,i)=>`<div class="quiz-q"><p><strong>${fmt(i+1,lang,0)}.</strong> ${esc(q.q[lang])}</p>${
  q.opts.map((o,j)=>`<label><input type="radio" name="q${i}" value="${j}">${esc(o[lang])}</label>`).join("")}</div>`).join("")
  +(best!==null?`<p>${T[lang].quizBest(best)}</p>`:"");}
$("langBtn").onclick=()=>{lang=lang==="bn"?"en":"bn";localStorage.setItem("coir-bd-lang",lang);render();};
$("useSearch").addEventListener("input",renderUses);$("useCat").addEventListener("change",renderUses);
$("huskForm").onsubmit=e=>{e.preventDefault();try{$("huskErr").textContent="";
 $("huskOut").innerHTML=`<p>${T[lang].huskOut(huskPlan($("nuts").value,$("nutKg").value))}</p>`;}
 catch{$("huskErr").textContent=T[lang].invalid;$("huskOut").innerHTML="";}};
$("splitForm").onsubmit=e=>{e.preventDefault();try{$("splitErr").textContent="";
 $("splitOut").innerHTML=`<p>${T[lang].splitOut(fibreSplit($("huskKg").value))}</p>`;}
 catch{$("splitErr").textContent=T[lang].invalid;$("splitOut").innerHTML="";}};
$("retForm").onsubmit=e=>{e.preventDefault();try{$("retErr").textContent="";
 $("retOut").innerHTML=`<p>${T[lang].retOut(readyWindow($("retDate").value,$("retMethod").value))}</p>`;}
 catch{$("retErr").textContent=T[lang].invalid;$("retOut").innerHTML="";}};
$("logForm").onsubmit=e=>{e.preventDefault();try{
 const entry=validateLog({date:$("logDate").value,kind:$("logKind").value,kg:$("logKg").value,note:$("logNote").value},
  new Date().toISOString().slice(0,10));
 log=[...log,entry];localStorage.setItem("coir-bd-log",JSON.stringify(log));$("logErr").textContent="";renderLog();}
 catch{$("logErr").textContent=T[lang].invalid;}};
$("exportBtn").onclick=()=>{$("importText").value=JSON.stringify({app:"coir-bd",entries:log},null,2);$("ioErr").textContent="";};
$("importBtn").onclick=()=>{try{log=parseImport($("importText").value);
 localStorage.setItem("coir-bd-log",JSON.stringify(log));$("ioErr").textContent="";renderLog();}
 catch{$("ioErr").textContent=T[lang].invalid;}};
$("eraseBtn").onclick=()=>{if(prompt("Type DELETE to erase the log")==="DELETE"){
 log=[];localStorage.setItem("coir-bd-log","[]");renderLog();}};
$("quizBtn").onclick=()=>{const answers=QUIZ.map((_,i)=>{
  const sel=document.querySelector(`input[name="q${i}"]:checked`);return sel?Number(sel.value):-1;});
 const s=quizScore(answers),best=Math.max(s,store("coir-bd-quiz-best",0));
 localStorage.setItem("coir-bd-quiz-best",JSON.stringify(best));
 $("quizOut").textContent=T[lang].quizScore(s)+" "+T[lang].quizBest(best);};
render();
