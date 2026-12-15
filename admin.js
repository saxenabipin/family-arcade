/* Admin settings: password-protected content manager (trivia questions, draw words, music links, pictures, videos).
   Everything is stored in this browser (localStorage key fa_admin) and applied by applyAdmin() in app.js.
   The password is a salted SHA-256 hash kept in the same place: it keeps players out of the settings on this device,
   but it is not server-side security. A one-time recovery key (hash kept in rk) resets a forgotten password without losing content.
   Use Backup > Export to keep a copy. */
(function(){
const E=(t,c,x,f)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;if(f)f(e);return e};
const add=(p,...k)=>{k.flat().forEach(n=>n&&p.append(n));return p};
const ST={tab:"g",bank:"general",pic:"general",wth:"general"};
const THK=()=>Object.keys(TH).map(k=>[k,TH[k].n]);
const BANKS=()=>THK().concat([["bw","Bollywood"],["cu","\u2728 "+CUN+" (yours)"]]);
const A=()=>ADM.get();
const arr=(o,f,k)=>{o[f]=o[f]||{};o[f][k]=o[f][k]||[];return o[f][k]};
const bu=e=>/^(https?:|data:|bk\/)/.test(e)?e:"https://images.unsplash.com/photo-"+e+"?auto=format&fit=crop&w=420&q=60";
let ov=null,body=null,msgEl=null,tries=0,lockUntil=0;

async function hash(pw,salt,fb){const s=salt+"|"+pw;
 if(!fb){try{if(window.crypto&&crypto.subtle){const b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(s));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("")}}catch(e){}}
 let h1=0xdeadbeef,h2=0x41c6ce57;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);h1=Math.imul(h1^c,2654435761);h2=Math.imul(h2^c,1597334677)}
 h1=Math.imul(h1^(h1>>>16),2246822507)^Math.imul(h2^(h2>>>13),3266489909);h2=Math.imul(h2^(h2>>>16),2246822507)^Math.imul(h1^(h1>>>13),3266489909);
 return"f"+(4294967296*(2097151&h2)+(h1>>>0)).toString(16)}
const rsalt=()=>[...crypto.getRandomValues(new Uint8Array(8))].map(x=>x.toString(16).padStart(2,"0")).join("");
const mkpw=async pw=>{const s=rsalt();return{s,h:await hash(pw,s)}};
const chkpw=async(pw,p)=>(await hash(pw,p.s,String(p.h).startsWith("f")))===p.h;

const KC="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const genKey=()=>{const r=crypto.getRandomValues(new Uint8Array(16));let k="";r.forEach((x,i)=>{k+=KC[x%32];if(i%4==3&&i<15)k+="-"});return k};
const normKey=k=>String(k||"").toUpperCase().replace(/[^A-Z0-9]/g,"");
async function newKey(o){const k=genKey();o.rk=await mkpw(normKey(k));return k}
function keyScreen(k,next,title){body.replaceChildren();let ok=false;
 const done=b("I\u2019ve saved it",()=>{if(!ok)return note("Tick the box first so you know it\u2019s saved.",1);note("");next()},"btn");
 const ck=E("input",0,null,i=>{i.type="checkbox";i.onchange=()=>{ok=i.checked}});
 add(body,E("div","adm-gate glass",null,g=>add(g,E("div","lic","\ud83d\udddd\ufe0f"),E("h2",0,title||"Your recovery key"),
  E("p","mut","If you ever forget the admin password, this key lets you set a new one and keep all your content. It is shown only once. Save it somewhere safe."),
  E("div","adm-key",k),
  E("div","adm-bar",null,x=>add(x,b("Copy",()=>{try{navigator.clipboard.writeText(k).then(()=>note("Copied."),()=>note("Couldn\u2019t copy. Select the key and copy it by hand.",1))}catch(e){note("Couldn\u2019t copy. Select the key and copy it by hand.",1)}},"btn small"),
   b("Download .txt",()=>{const u=URL.createObjectURL(new Blob(["Family Arcade admin recovery key\n"+k+"\n"],{type:"text/plain"})),a=E("a");a.href=u;a.download="family-arcade-recovery-key.txt";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),1500)},"btn small"))),
  E("label","adm-ck",null,l=>add(l,ck,E("span",0," I have saved this key"))),done)))}

function note(t,bad){if(msgEl){msgEl.textContent=t||"";msgEl.className="adm-msg"+(bad?" bad":"")}}
function put(o){if(!ADM.set(o)){note("Couldn’t save: this browser’s storage is full. Remove some uploaded pictures.",1);return false}applyAdmin();return true}
function sel(opts,cur,fn){return E("select","vsel",null,s=>{opts.forEach(([v,t])=>{const o=E("option",0,t);o.value=v;if(v===cur)o.selected=true;s.append(o)});s.onchange=()=>fn(s.value)})}
const b=(t,fn,c)=>E("button","btn "+(c||"alt small"),t,x=>{x.type="button";x.onclick=fn});
const inp=(ph,v)=>E("input","in",null,i=>{i.placeholder=ph||"";if(v)i.value=v;i.autocomplete="off"});
const sec=(t,...k)=>E("section","adm-sec",null,s=>{if(t)s.append(E("h3",0,t));add(s,...k)});

/* ---------- gate ---------- */
function gate(){const p=A().pw;body.replaceChildren();
 const pw=E("input","in",null,i=>{i.type="password";i.placeholder=p?"Admin password":"Choose a password";i.autocomplete=p?"current-password":"new-password"});
 const pw2=E("input","in",null,i=>{i.type="password";i.placeholder="Repeat the password";i.autocomplete="new-password"});
 const go=async()=>{
  if(!p){if(pw.value.length<4)return note("Use at least 4 characters.",1);if(pw.value!==pw2.value)return note("The two passwords don’t match.",1);
   const o=A();o.pw=await mkpw(pw.value);const k=await newKey(o);if(put(o)){note("");keyScreen(k,show,"Save your recovery key")}return}
  if(Date.now()<lockUntil)return note("Too many tries. Wait "+Math.ceil((lockUntil-Date.now())/1000)+" seconds.",1);
  if(await chkpw(pw.value,p)){tries=0;note("");show()}else{tries++;if(tries>=5){lockUntil=Date.now()+30000;tries=0}note("That password isn’t right.",1);pw.select()}};
 pw.onkeydown=pw2.onkeydown=e=>{if(e.key==="Enter")go()};
 add(body,E("div","adm-gate glass",null,g=>add(g,E("div","lic","🔒"),E("h2",0,p?"Admin sign-in":"Set an admin password"),
  E("p","mut",p?"Enter the admin password to manage questions, pictures, music and videos.":"Choose a password. You’ll need it every time you open Settings."),
  pw,p?null:pw2,b(p?"Unlock":"Save password",go,"btn"),
  p?b("Forgot password?",forgot,"btn alt small"):null)));
 setTimeout(()=>pw.focus(),50)}

function forgot(){const o0=A();
 if(!o0.rk){if(confirm("No recovery key was ever created, so resetting removes the password AND all content changes you made in Settings (custom questions, pictures, links). Continue?")){localStorage.removeItem("fa_admin");applyAdmin();gate()}return}
 body.replaceChildren();note("");
 const k=E("input","in",null,i=>{i.placeholder="Recovery key (XXXX-XXXX-XXXX-XXXX)";i.autocomplete="off";i.spellcheck=false});
 const n1=E("input","in",null,i=>{i.type="password";i.placeholder="New password";i.autocomplete="new-password"});
 const n2=E("input","in",null,i=>{i.type="password";i.placeholder="Repeat the new password";i.autocomplete="new-password"});
 const go=async()=>{
  if(Date.now()<lockUntil)return note("Too many tries. Wait "+Math.ceil((lockUntil-Date.now())/1000)+" seconds.",1);
  if(n1.value.length<4)return note("Use at least 4 characters for the new password.",1);if(n1.value!==n2.value)return note("The two passwords don\u2019t match.",1);
  const o=A();if(!(o.rk&&await chkpw(normKey(k.value),o.rk))){tries++;if(tries>=5){lockUntil=Date.now()+30000;tries=0}return note("That recovery key isn\u2019t right.",1)}
  tries=0;o.pw=await mkpw(n1.value);const nk=await newKey(o);if(put(o)){note("");keyScreen(nk,show,"Password reset. Here is your new key")}};
 n2.onkeydown=k.onkeydown=e=>{if(e.key==="Enter")go()};
 add(body,E("div","adm-gate glass",null,g=>add(g,E("div","lic","\ud83d\udddd\ufe0f"),E("h2",0,"Reset with recovery key"),
  E("p","mut","Enter your recovery key and choose a new password. Your content stays. You\u2019ll get a fresh key afterwards and the old one stops working."),
  k,n1,n2,b("Reset password",go,"btn"),b("Back",gate,"btn alt small"))));
 setTimeout(()=>k.focus(),50)}

/* ---------- shell ---------- */
const TABS=[["g","Games"],["q","Questions"],["w","Draw words"],["m","Music"],["p","Pictures"],["v","Videos"],["b","Backup"],["s","Security"]];
function show(){body.replaceChildren();
 if(!A().rk)add(body,E("div","adm-ban",null,x=>add(x,E("span",0,"No recovery key yet. Create one so a forgotten password doesn\u2019t cost you your content."),b("Create key",async()=>{const o=A(),k=await newKey(o);if(put(o))keyScreen(k,show,"Your recovery key")},"btn small"))));
 add(body,E("div","adm-tabs",null,t=>TABS.forEach(([k,n])=>t.append(E("button","adm-tab"+(ST.tab===k?" on":""),n,x=>{x.type="button";x.onclick=()=>{ST.tab=k;note("");show()}})))));
 const c=E("div","adm-body");body.append(c);({g:tabG,q:tabQ,w:tabW,m:tabM,p:tabP,v:tabV,b:tabB,s:tabS})[ST.tab](c)}

/* ---------- games ---------- */
function tabG(c){const hd=hiddenGames(),all=gameList(),on=all.filter(g=>!hd.includes(g[2])),ids=all.map(g=>g[2]);
 const move=(i,d)=>{const j=i+d;if(j<0||j>=ids.length)return;const n=ids.slice();[n[i],n[j]]=[n[j],n[i]];const oo=A();oo.go=n;if(put(oo)){note("");show()}};
 const arrow=(t,lbl,i,d,off)=>E("button","adm-mv",t,x=>{x.type="button";x.setAttribute("aria-label",lbl);x.title=lbl;x.disabled=off;x.onclick=()=>move(i,d)});
 add(c,sec("Games on the menu",E("p","mut","Turn games on or off, and use the arrows to choose the order they appear on the host\u2019s game menu (the first one is top left). A hidden game disappears from the menu and from the list on the first page. At least one game must stay on."),
  E("div","adm-list",null,l=>all.forEach(([e,t,id],i)=>{const vis=!hd.includes(id);l.append(E("div","adm-row",null,r=>add(r,E("div","adm-mvs",null,m=>add(m,arrow("\u25b2","Move "+t+" up",i,-1,i===0),arrow("\u25bc","Move "+t+" down",i,1,i===all.length-1))),E("div","adm-q",null,d=>add(d,E("b",0,(i+1)+". "+e+" "+t),E("small","mut",vis?"Shown on the menu":(OFFDEF.includes(id)?"Off until you turn it on":"Hidden")))),
   E("button","swt"+(vis?" on":""),null,x=>{x.type="button";x.setAttribute("role","switch");x.setAttribute("aria-checked",vis?"true":"false");x.setAttribute("aria-label",t);x.append(E("i"));
    x.onclick=()=>{const oo=A(),cur=hiddenGames();const gn=(Array.isArray(oo.gn)?oo.gn:[]).filter(z=>z!==id);if(vis){if(on.length<=1)return note("At least one game must stay on.",1);oo.gh=[...cur,id];oo.gn=gn}else{oo.gh=cur.filter(z=>z!==id);oo.gn=OFFDEF.includes(id)?[...gn,id]:gn}if(put(oo)){note("");show()}}}))))})),
  E("div","adm-bar",null,x=>add(x,b("Reset to default order",()=>{if(!confirm("Reset the game menu to the default order? Your custom order will be lost. Shown and hidden games are not changed."))return;const oo=A();delete oo.go;if(put(oo)){note("Order reset.");show()}}))),
  E("p","mut",on.length+" of "+GAMES.length+" games shown.")),
  sec("\u2728 Custom Trivia (your own game)",
   E("p",CU.length>=CUMIN?"adm-ok":"mut",CU.length>=CUMIN?"\u2713 Custom Trivia is ready: "+CU.length+" questions. You can show or hide it in the list above.":"Custom Trivia isn\u2019t on the menu yet: "+CU.length+" of "+CUMIN+" questions written."),
   E("div","adm-bar",null,x=>add(x,b(CU.length>=CUMIN?"Manage my questions \u2192":"Set up Custom Trivia \u2192",()=>{ST.tab="q";ST.bank="cu";note("");show()},"btn")))))}

/* ---------- bulk question import (paste or file) ---------- */
const TPL_TXT="# Family Arcade question template\n# Lines that start with # are ignored.\n# One question per block. Leave a blank line between questions.\n# Put * in front of the ONE correct option.\n\nQ: What is the capital of France?\nA) Berlin\nB) Madrid\n*C) Paris\nD) Rome\n\nQ: Which planet is known as the Red Planet?\nA) Venus\n*B) Mars\nC) Jupiter\nD) Saturn\n\n# You can also give the answer on its own line instead of using *\nQ: Who is the youngest person in our family?\nA) Asha\nB) Rohan\nC) Mira\nD) Dev\nAnswer: C\n";
const TPL_CSV="Question,Option A,Option B,Option C,Option D,Correct\nWhat is the capital of France?,Berlin,Madrid,Paris,Rome,C\nWhich planet is known as the Red Planet?,Venus,Mars,Jupiter,Saturn,B\n\"Which year did we move to the new house, and who helped?\",2015,2017,2019,2021,B\n";
const AI_PROMPT="Write 25 multiple-choice trivia questions about [YOUR TOPIC] for a family game night.\nFollow this format exactly. Put one blank line between questions. Give exactly four options labelled A) to D). Put * in front of the one correct option. Do not add numbering, notes or any other text.\n\nQ: What is the capital of France?\nA) Berlin\nB) Madrid\n*C) Paris\nD) Rome\n";
function csvRows(t,d){const rows=[];let r=[],f="",q=false;for(let i=0;i<t.length;i++){const c=t[i];if(q){if(c==='"'){if(t[i+1]==='"'){f+='"';i++}else q=false}else f+=c}else if(c==='"'&&!f)q=true;else if(c===d){r.push(f);f=""}else if(c==="\n"){r.push(f);rows.push(r);r=[];f=""}else f+=c}r.push(f);rows.push(r);return rows.map(x=>x.map(y=>y.trim())).filter(x=>x.some(Boolean))}
function parseQs(text){text=String(text||"").replace(/^﻿/,"").replace(/\r\n?/g,"\n");const items=[],errs=[];
 const lines=text.split("\n").filter(l=>!/^\s*#/.test(l));text=lines.join("\n").trim();if(!text)return{items,errs};
 const L=text.split("\n"),optRe=/^\s*\*?\s*\(?[A-Da-d][\).:]\s/;
 const ok=(n,q,os,c)=>{const sn=q.length>48?q.slice(0,48)+"…":q;
  if(q.length<5)return errs.push({n,sn,m:"The question is too short."});if(q.length>220)return errs.push({n,sn,m:"The question is over 220 characters."});
  if(os.length!==4)return errs.push({n,sn,m:"Needs exactly 4 options, found "+os.length+"."});
  if(os.some(x=>!x||x.length>90))return errs.push({n,sn,m:"Each option must be 1 to 90 characters."});
  if(new Set(os.map(x=>x.toLowerCase())).size<4)return errs.push({n,sn,m:"The four options must all be different."});
  if(c<0||c>3)return errs.push({n,sn,m:"Mark the correct option (put * in front of it, or add an Answer: line)."});
  items.push([q,os,c])};
 const tok=(s,os)=>{s=String(s||"").trim().replace(/^\(?([A-Da-d])[\).]?$/,"$1");if(/^[A-Da-d]$/.test(s))return s.toUpperCase().charCodeAt(0)-65;if(/^[1-4]$/.test(s))return +s-1;const i=os.findIndex(x=>x.toLowerCase()===s.toLowerCase());return i};
 const table=/\t/.test(L[0])||(L[0].split(",").length>=6&&!optRe.test(L[1]||""));
 if(table){const d=/\t/.test(L[0])?"\t":",";let rows=csvRows(text,d);
  if(rows.length&&/^question$/i.test(rows[0][0])&&/correct|answer/i.test(rows[0][rows[0].length-1]))rows=rows.slice(1);
  rows.forEach((r,i)=>{const n=i+1;if(r.length<6)return errs.push({n,sn:(r[0]||"").slice(0,48),m:"Needs 6 columns: question, four options, correct answer (found "+r.length+")."});
   const os=r.slice(1,5);ok(n,r[0],os,tok(r[5],os))});return{items,errs}}
 text.split(/\n\s*\n/).forEach((blk,i)=>{const n=i+1,ls=blk.split("\n").map(x=>x.trim()).filter(Boolean),ql=[],os=[];let c=-1,multi=false,ans="";
  ls.forEach(l=>{const m=l.match(/^(\*|✓|✔)?\s*\(?([A-Da-d])[\).:\-]\s+(.+?)\s*(\*|✓|✔)?$/),am=l.match(/^(answer|ans|correct)\s*[:=\-]\s*(.+)$/i);
   if(m&&(os.length||ql.length)){os.push(m[3].trim());if(m[1]||m[4]){if(c>=0)multi=true;c=os.length-1}}
   else if(am&&os.length)ans=am[2];
   else if(!os.length)ql.push(l)});
  let q=ql.join(" ").replace(/^(q(uestion)?\s*\d*\s*[:.)\-]\s*|\d+\s*[.)]\s*)/i,"").trim();
  if(multi)return errs.push({n,sn:q.slice(0,48),m:"More than one option is marked correct."});
  if(ans){const t=tok(ans,os);if(t<0||t>3)return errs.push({n,sn:q.slice(0,48),m:"The Answer: line doesn’t match any option."});c=t}
  ok(n,q,os,c)});
 return{items,errs}}
window.FA_parseQs=parseQs;
function dl(name,txt,type){const u=URL.createObjectURL(new Blob([txt],{type:type||"text/plain"})),a=E("a");a.href=u;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),1500)}
function bulkSec(bank,onDone){const o0=A();let res={items:[],errs:[]};
 const ta=E("textarea","in adm-ta adm-bulk",null,t=>{t.rows=8;t.placeholder="Paste your questions here, or choose a file below.\n\nQ: What is the capital of France?\nA) Berlin\nB) Madrid\n*C) Paris\nD) Rome"}),
  st=E("p","mut"),iss=E("ul","adm-issues"),go=b("Import 0 questions",()=>{},"btn");go.disabled=true;
 const check=()=>{res=parseQs(ta.value);const n=res.items.length,e=res.errs.length;
  st.textContent=!ta.value.trim()?"Nothing pasted yet.":n+" question"+(n===1?"":"s")+" ready"+(e?" • "+e+" with problems (these will be skipped)":" • no problems found");
  st.className=!ta.value.trim()?"mut":e?"adm-warn":"adm-ok";
  iss.replaceChildren(...res.errs.slice(0,12).map(x=>E("li",0,"Question "+x.n+(x.sn?" (“"+x.sn+"”)":"")+": "+x.m)));if(res.errs.length>12)iss.append(E("li",0,"…and "+(res.errs.length-12)+" more."));
  go.textContent="Import "+n+" question"+(n===1?"":"s");go.disabled=!n};
 ta.oninput=check;
 go.onclick=()=>{const oo=A(),base=BASE.q[bank],del=(oo.qd&&oo.qd[bank])||[],cur=arr(oo,"qa",bank),seen=new Set([...base.filter(x=>!del.includes(x[0])),...cur].map(x=>x[0].trim().toLowerCase()));let add1=0,dup=0;
  res.items.forEach(it=>{const k=it[0].toLowerCase();if(seen.has(k)){dup++;return}seen.add(k);cur.push(it);add1++});
  if(!put(oo))return;ST.bank=bank;note("Imported "+add1+" question"+(add1===1?"":"s")+(dup?" ("+dup+" duplicate"+(dup===1?"":"s")+" skipped)":"")+(res.errs.length?", "+res.errs.length+" skipped with problems":"")+".");onDone()};
 const fi=E("input",0,null,i=>{i.type="file";i.accept=".txt,.csv,.tsv,.md,text/plain,text/csv";i.hidden=true;i.onchange=()=>{const f=i.files&&i.files[0];i.value="";if(!f)return;if(f.size>1e6)return note("That file is too big (max 1 MB).",1);const r=new FileReader();r.onload=()=>{ta.value=String(r.result||"");check();note("Loaded "+f.name+". Check the summary, then press Import.")};r.onerror=()=>note("Couldn’t read that file.",1);r.readAsText(f)}});
 const copy=(t,msg)=>{try{navigator.clipboard.writeText(t).then(()=>note(msg),()=>note("Couldn’t copy. Select the text and copy it by hand.",1))}catch(e){note("Couldn’t copy. Select the text and copy it by hand.",1)}};
 const guide=E("details","adm-help",null,d=>add(d,E("summary",0,"How to format your questions"),
  E("p","mut","Pick whichever is easier. Both can be pasted straight in or loaded from a file."),
  E("h4",0,"Option 1: plain text"),
  E("pre","adm-pre","Q: What is the capital of France?\nA) Berlin\nB) Madrid\n*C) Paris\nD) Rome\n\nQ: Which planet is known as the Red Planet?\nA) Venus\nB) Mars\nC) Jupiter\nD) Saturn\nAnswer: B"),
  E("ul","adm-tips",null,u=>["One question per block, with a blank line between blocks.","Exactly four options, starting with A) B) C) D).","Mark the correct one with * in front of it, or add an Answer: line (a letter A to D) under the options.","Lines that start with # are ignored, so you can leave notes to yourself."].forEach(t=>u.append(E("li",0,t)))),
  E("h4",0,"Option 2: spreadsheet (Google Sheets, Excel)"),
  E("p","mut","Use six columns, one question per row: Question, Option A, Option B, Option C, Option D, Correct (the letter A to D). Select the cells, copy and paste them here. Or save the sheet as a .csv file and choose it with the button below."),
  E("pre","adm-pre","Question\tOption A\tOption B\tOption C\tOption D\tCorrect\nWhat is the capital of France?\tBerlin\tMadrid\tParis\tRome\tC"),
  E("h4",0,"Good to know"),
  E("ul","adm-tips",null,u=>["Questions already in this bank are skipped, so you can safely import the same list twice.","Questions with a problem are skipped and listed so you can fix them and paste again.","Questions up to 220 characters, options up to 90.","Want help writing questions? Copy the AI prompt below, add your topic, paste it into any AI chat, then paste the answer back here."].forEach(t=>u.append(E("li",0,t))))));
 return E("div",0,null,d=>add(d,E("p","mut","Paste a whole list of questions and answers, or load a file, instead of typing them one by one. They are added to: "+(BANKS().find(x=>x[0]===bank)||[0,bank])[1]+". Change the bank in the Trivia questions box below."),guide,
  E("div","adm-bar",null,x=>add(x,b("⬇ Text template",()=>dl("family-arcade-questions-template.txt",TPL_TXT)),b("⬇ Spreadsheet template (.csv)",()=>dl("family-arcade-questions-template.csv",TPL_CSV,"text/csv")),b("📋 Copy AI prompt",()=>copy(AI_PROMPT,"AI prompt copied. Replace [YOUR TOPIC] and paste it into an AI chat.")))),
  ta,st,iss,E("div","adm-bar",null,x=>add(x,b("Choose a file…",()=>fi.click()),fi,go,b("Clear",()=>{ta.value="";check()})))))}

/* ---------- questions ---------- */
function tabQ(c){const bank=ST.bank,o=A(),base=BASE.q[bank],del=(o.qd&&o.qd[bank])||[],cus=(o.qa&&o.qa[bank])||[];let q="",edit=null;
 const list=E("div","adm-list"),count=E("p","mut");
 const F={q:E("textarea","in adm-ta",null,t=>{t.placeholder="Question";t.rows=2}),o:[0,1,2,3].map(i=>inp("Option "+"ABCD"[i])),r:0};
 const radios=[0,1,2,3].map(i=>E("input",0,null,r=>{r.type="radio";r.name="adm-correct";r.checked=i===0;r.setAttribute("aria-label","Option "+"ABCD"[i]+" is correct");r.onchange=()=>{F.r=i}}));
 const fb=E("div","adm-form",null,f=>{f.append(E("h4",0,"Add a question"),F.q);F.o.forEach((x,i)=>f.append(E("label","adm-opt",null,l=>add(l,radios[i],x))));f.append(E("p","mut","Tick the radio button next to the correct answer."))});
 const saveBtn=b("Add question",()=>{const t=F.q.value.trim(),os=F.o.map(x=>x.value.trim());
  if(t.length<5)return note("Write the question first.",1);if(os.some(x=>!x)||new Set(os.map(x=>x.toLowerCase())).size<4)return note("Give four different options.",1);
  const item=[t,os,F.r],oo=A();
  if(edit){if(edit.cus)arr(oo,"qa",bank)[edit.i]=item;else{arr(oo,"qd",bank).push(edit.q[0]);arr(oo,"qa",bank).push(item)}}else arr(oo,"qa",bank).push(item);
  if(put(oo)){note(edit?"Question updated.":"Question added.");ST.bank=bank;show()}},"btn");
 const startEdit=(cus,i,it)=>{edit={cus,i,q:it};F.q.value=it[0];it[1].forEach((x,k)=>F.o[k].value=x);F.r=it[2];radios.forEach((r2,k)=>r2.checked=k===it[2]);saveBtn.textContent="Save changes";addSec.scrollIntoView({behavior:"smooth",block:"center"})};
 const row=(it,cus,i)=>E("div","adm-row",null,r=>{r.append(E("div","adm-q",null,d=>{add(d,E("b",0,it[0]),cus?E("span","adm-badge","custom"):null);d.append(E("ol","adm-ops",null,ol=>it[1].forEach((x,k)=>ol.append(E("li",k===it[2]?"ok":"",x)))))}),
  E("div","adm-act",null,a=>add(a,b("Edit",()=>{if(ST.addMode==="many"){ST.addMode="one";ST.pe=[cus,i,it];show()}else startEdit(cus,i,it)}),
   b("Delete",()=>{const oo=A();if(cus)arr(oo,"qa",bank).splice(i,1);else arr(oo,"qd",bank).push(it[0]);if(put(oo))show()},"btn alt small danger"))))});
 const draw=()=>{list.replaceChildren();let n=0;const m=s=>!q||s[0].toLowerCase().includes(q)||s[1].some(x=>x.toLowerCase().includes(q));
  base.forEach(it=>{if(del.includes(it[0]))return;if(m(it)){n++;list.append(row(it,false,0))}});cus.forEach((it,i)=>{if(m(it)){n++;list.append(row(it,true,i))}});count.textContent=n+" question"+(n===1?"":"s")+" shown • "+(base.length-base.filter(x=>del.includes(x[0])).length+cus.length)+" in this bank"};
 const cuHead=bank==="cu"?sec("Custom Trivia (your own game)",E("p","mut","Write or import at least "+CUMIN+" questions of your own. Once you have "+CUMIN+", the game appears on the host\u2019s menu and you can turn it on or off in the Games tab."),
  E("p",CU.length>=CUMIN?"adm-ok":"adm-warn",CU.length>=CUMIN?"\u2713 "+CU.length+" questions. The game is ready.":CU.length+" of "+CUMIN+" questions. Add "+(CUMIN-CU.length)+" more to unlock the game."),
  E("div","adm-bar",null,x=>{const ni=inp("Game name",A().cn||"");ni.maxLength=24;add(x,ni,b("Save name",()=>{const nn=ni.value.trim();if(!nn)return note("Give the game a name.",1);const oo=A();oo.cn=nn.slice(0,24);if(put(oo)){note("Name saved.");show()}}))})):null;
 const mode=ST.addMode==="many"?"many":"one";
 const addSec=sec("Add questions",E("div","adm-tabs",null,t=>[["one","\u270f\ufe0f Add one by one"],["many","\ud83d\udccb Import many"]].forEach(([k,n])=>t.append(E("button","adm-tab"+(mode===k?" on":""),n,x=>{x.type="button";x.setAttribute("aria-pressed",mode===k?"true":"false");x.onclick=()=>{if(mode===k)return;ST.addMode=k;note("");show()}})))),
  mode==="many"?bulkSec(bank,show):E("div",0,null,d=>add(d,fb,E("div","adm-bar",null,x=>add(x,saveBtn,b("Clear form",()=>{edit=null;F.q.value="";F.o.forEach(i=>i.value="");saveBtn.textContent="Add question"}))))));
 add(c,cuHead,sec("Trivia questions",E("div","adm-bar",null,x=>add(x,sel(BANKS(),bank,v=>{ST.bank=v;show()}),E("input","in",null,i=>{i.type="search";i.placeholder="Search questions";i.oninput=()=>{q=i.value.toLowerCase();draw()}}),del.length?b("Restore "+del.length+" deleted",()=>{const oo=A();oo.qd[bank]=[];if(put(oo))show()}):null)),count,list),addSec);draw();
 if(ST.pe){const p=ST.pe;ST.pe=null;setTimeout(()=>startEdit(...p),0)}}

/* ---------- draw words ---------- */
function tabW(c){const k=ST.wth,o=A(),base=BASE.w[k],del=(o.wd&&o.wd[k])||[],cus=(o.wa&&o.wa[k])||[];
 const ni=inp("New word, e.g. Snowman"),add1=()=>{const w=ni.value.trim();if(!w)return;if(w.length>30)return note("Keep words short (30 characters).",1);
  const oo=A(),cur=[...base.filter(x=>!del.includes(x)),...cus].map(x=>x.toLowerCase());if(cur.includes(w.toLowerCase()))return note("That word is already there.",1);
  arr(oo,"wa",k).push(w);const d=arr(oo,"wd",k),ix=d.findIndex(x=>x.toLowerCase()===w.toLowerCase());if(ix>=0)d.splice(ix,1);if(put(oo))show()};
 ni.onkeydown=e=>{if(e.key==="Enter")add1()};
 const chip=(w,cus)=>E("span","adm-chip"+(cus?" cus":""),null,s=>add(s,E("span",0,w),E("button",0,"✕",x=>{x.type="button";x.setAttribute("aria-label","Remove "+w);x.onclick=()=>{const oo=A();if(cus){const l=arr(oo,"wa",k);l.splice(l.indexOf(w),1)}else arr(oo,"wd",k).push(w);if(put(oo))show()}})));
 add(c,sec("Draw & Guess words",E("div","adm-bar",null,x=>add(x,sel(THK(),k,v=>{ST.wth=v;show()}),del.length?b("Restore "+del.length+" removed",()=>{const oo=A();oo.wd[k]=[];if(put(oo))show()}):null)),
  E("p","mut",base.filter(x=>!del.includes(x)).length+cus.length+" words. Keep at least 50 for variety. The reference picture is looked up from Wikipedia by the word."),
  E("div","adm-chips",null,d=>{base.filter(x=>!del.includes(x)).forEach(w=>d.append(chip(w,false)));cus.forEach(w=>d.append(chip(w,true)))}),
  E("div","adm-bar",null,x=>add(x,ni,b("Add word",add1,"btn")))))}

/* ---------- music ---------- */
const ytid=s=>{s=(s||"").trim();const m=s.match(/(?:youtu\.be\/|[?&]v=|embed\/|shorts\/|live\/)([A-Za-z0-9_-]{11})/);return m?m[1]:/^[A-Za-z0-9_-]{11}$/.test(s)?s:""};
function tabM(c){const o=A();
 add(c,sec("Lounge music (YouTube)",E("p","mut","Soft music plays on the TV while players join. Paste any YouTube link (or the 11-character video id) per theme. The video needs to allow embedding. Clear it to go back to the default."),
  ...THK().map(([k,n])=>E("div","adm-mrow",null,r=>{const cur=YTM[k],ip=inp("Paste a YouTube link",""),custom=!!(o.yt&&o.yt[k]);
   add(r,E("div","adm-mt",null,d=>add(d,E("b",0,n),E("small","mut",cur?(custom?"Custom: ":"Default: ")+cur:"No track (generated music)"),cur?E("a","adm-lnk","Open on YouTube",a=>{a.href="https://youtu.be/"+cur;a.target="_blank";a.rel="noopener"}):null)),ip,
    b("Save",()=>{const id=ytid(ip.value);if(!id)return note("That doesn’t look like a YouTube link.",1);const oo=A();oo.yt=oo.yt||{};oo.yt[k]=id;if(put(oo)){note(n+" music saved.");show()}},"btn small"),
    custom?b("Use default",()=>{const oo=A();delete oo.yt[k];if(put(oo))show()}):null)}))))}

/* ---------- pictures ---------- */
function shrinkImg(f,max){return new Promise((ok,no)=>{const u=URL.createObjectURL(f),im=new Image();im.onload=()=>{const s=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);c.getContext("2d").drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);ok(c.toDataURL("image/jpeg",.68))};im.onerror=()=>{URL.revokeObjectURL(u);no()};im.src=u})}
function tabP(c){const k=ST.pic,o=A(),base=BASE.bki[k],del=(o.bd&&o.bd[k])||[],eff=BKI[k];
 const ui=inp("Image address (https://…)"),fi=E("input",0,null,f=>{f.type="file";f.accept="image/*";f.multiple=true;f.hidden=true});
 const addImg=src=>{const oo=A();arr(oo,"ba",k).push(src);return oo};
 fi.onchange=async()=>{let oo=A(),n=0;for(const f of fi.files){try{arr(oo,"ba",k).push(await shrinkImg(f,1600));n++}catch(e){}}fi.value="";if(n&&put(oo)){note(n+" picture"+(n>1?"s":"")+" added.");show()}else if(!n)note("Couldn’t read that picture.",1)};
 add(c,sec("Background pictures",E("p","mut","These random backdrops appear behind each theme (and behind the Bollywood quiz). Add pictures by web address or upload them from this device (they’re shrunk to save space). Choose scenes with no recognisable faces."),
  E("div","adm-bar",null,x=>add(x,sel(BANKS(),k,v=>{ST.pic=v;show()}),del.length?b("Restore "+del.length+" removed",()=>{const oo=A();oo.bd[k]=[];if(put(oo))show()}):null)),
  E("div","adm-grid",null,g=>eff.forEach(e=>{const isBase=base.includes(e);g.append(E("figure","adm-pic",null,f=>add(f,E("img",0,null,i=>{i.loading="lazy";i.alt="";i.src=bu(e)}),E("figcaption",0,null,cp=>add(cp,E("span",isBase?"":"cus",isBase?"default":"custom"),
   eff.length>1?E("button",0,"Remove",x=>{x.type="button";x.onclick=()=>{const oo=A();if(isBase)arr(oo,"bd",k).push(e);else{const l=arr(oo,"ba",k);l.splice(l.indexOf(e),1)}if(put(oo))show()}}):null)))))})),
  E("div","adm-bar",null,x=>add(x,ui,b("Add address",()=>{const u=ui.value.trim();if(!/^https:\/\/[^\s"'()]+$/.test(u))return note("Use a full https:// image address.",1);if(put(addImg(u)))show()},"btn small"),b("Upload pictures",()=>fi.click(),"btn small"),fi))))}

/* ---------- videos ---------- */
function tabV(c){const o=A(),base=BASE.bkv,del=o.vd||[],ui=inp("Video address (https://….mp4)");
 add(c,sec("Opening-screen videos",E("p","mut","One of these loops silently behind the first page, chosen at random each time. Use short, subtle .mp4 clips from a site that allows embedding and free use."),
  del.length?E("div","adm-bar",null,x=>x.append(b("Restore "+del.length+" removed",()=>{const oo=A();oo.vd=[];if(put(oo))show()}))):null,
  E("div","adm-list",null,l=>BKV.forEach(u=>{const isBase=base.includes(u);l.append(E("div","adm-row",null,r=>add(r,E("div","adm-q",null,d=>add(d,E("span",isBase?"adm-badge":"adm-badge cus",isBase?"default":"custom"),E("a","adm-lnk",u.length>70?u.slice(0,67)+"…":u,a=>{a.href=u;a.target="_blank";a.rel="noopener"}))),
   BKV.length>1?E("div","adm-act",null,a=>a.append(b("Remove",()=>{const oo=A();if(isBase)(oo.vd=oo.vd||[]).push(u);else oo.va.splice(oo.va.indexOf(u),1);if(put(oo))show()},"btn alt small danger"))):null)))})),
  E("div","adm-bar",null,x=>add(x,ui,b("Add video",()=>{const u=ui.value.trim();if(!/^https:\/\/[^\s"'()]+\.mp4(\?[^\s"']*)?$/i.test(u))return note("Use a full https:// address ending in .mp4",1);const oo=A();(oo.va=oo.va||[]).push(u);if(put(oo))show()},"btn small")))))}

/* ---------- backup ---------- */
function tabB(c){const fi=E("input",0,null,f=>{f.type="file";f.accept="application/json,.json";f.hidden=true});
 fi.onchange=async()=>{const f=fi.files[0];fi.value="";if(!f)return;try{const j=JSON.parse(await f.text());if(typeof j!=="object"||!j)throw 0;const oo=A(),pw=oo.pw,rk=oo.rk;delete j.pw;delete j.rk;const n={...j};if(pw)n.pw=pw;if(rk)n.rk=rk;if(confirm("Replace your current content changes with this backup? The password stays the same.")&&put(n)){note("Backup restored.");show()}}catch(e){note("That isn’t a valid backup file.",1)}};
 add(c,sec("Backup & restore",E("p","mut","Everything you change here lives in this browser on this device. Export a backup file to keep it safe or to move it to another device (the password and recovery key are not included)."),
  E("div","adm-bar",null,x=>add(x,b("Export backup",()=>{const oo=A();delete oo.pw;delete oo.rk;const u=URL.createObjectURL(new Blob([JSON.stringify(oo,null,1)],{type:"application/json"})),a=E("a");a.href=u;a.download="family-arcade-content.json";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),1500);note("Backup downloaded.")},"btn small"),b("Restore from file",()=>fi.click(),"btn small"),fi))),
  sec("Reset",E("p","mut","Remove every custom question, word, picture, link and video and go back to the built-in content. The password and recovery key are kept."),
   b("Reset all content",()=>{if(confirm("Remove ALL custom content and go back to the defaults?")){const oo=A();put({pw:oo.pw,rk:oo.rk});note("Back to defaults.");show()}},"btn alt small danger")))}

/* ---------- security ---------- */
function tabS(c){const cu=E("input","in",null,i=>{i.type="password";i.placeholder="Current password";i.autocomplete="current-password"}),n1=E("input","in",null,i=>{i.type="password";i.placeholder="New password";i.autocomplete="new-password"}),n2=E("input","in",null,i=>{i.type="password";i.placeholder="Repeat the new password";i.autocomplete="new-password"});
 add(c,sec("Change password",E("p","mut","Passwords keep other people on this device out of Settings. They aren’t a server-side lock, so don’t reuse one from anywhere important."),cu,n1,n2,
  b("Change password",async()=>{const oo=A();if(!(await chkpw(cu.value,oo.pw)))return note("The current password isn’t right.",1);if(n1.value.length<4)return note("Use at least 4 characters.",1);if(n1.value!==n2.value)return note("The new passwords don’t match.",1);oo.pw=await mkpw(n1.value);if(put(oo)){note("Password changed.");cu.value=n1.value=n2.value=""}},"btn")),
  sec("Recovery key",E("p","mut",A().rk?"A recovery key is set. It resets a forgotten password and keeps your content. Making a new one cancels the old one.":"No recovery key yet. Create one so a forgotten password doesn\u2019t cost you your content."),
   (()=>{const pc=E("input","in",null,i=>{i.type="password";i.placeholder="Current password";i.autocomplete="current-password"});
    return E("div",0,null,d=>add(d,pc,b(A().rk?"Make a new recovery key":"Create recovery key",async()=>{const oo=A();if(!(await chkpw(pc.value,oo.pw)))return note("The current password isn\u2019t right.",1);const k=await newKey(oo);if(put(oo))keyScreen(k,show,"Your new recovery key")},"btn")))})()))}

/* ---------- open / close ---------- */
function close(){if(ov){ov.remove();ov=null}const gl=document.querySelector(".gl");if(gl)gl.replaceChildren(...gameList().filter(g=>!hiddenGames().includes(g[2])).map(([e,t])=>E("span","gchip",e+" "+t)));document.body.style.overflow="";document.removeEventListener("keydown",esc);if(typeof host!=="undefined"&&host&&S&&S.g){bkKey="";render()}}
const esc=e=>{if(e.key==="Escape")close()};
window.faAdmin=function(){if(ov)return;ov=E("div","adm");msgEl=E("div","adm-msg");body=E("div","adm-main");
 add(ov,E("div","adm-top",null,t=>add(t,E("h2",0,"⚙ Admin settings"),E("button","adm-x","✕ Close",x=>{x.type="button";x.onclick=close}))),msgEl,body);
 document.body.append(ov);document.body.style.overflow="hidden";document.addEventListener("keydown",esc);gate()};
window.faAdmin();
})();
