#!/usr/bin/env node
/* Family Arcade theme completeness check.
   Run:  node scripts/check-themes.js
   Fails (exit 1) when any theme is missing something every other theme has.
   See THEMES.md for the full "add a theme" checklist. */
const fs=require("fs"),vm=require("vm"),path=require("path");
const root=path.join(__dirname,"..");
const rd=f=>fs.readFileSync(path.join(root,f),"utf8");
const app=rd("app.js"),css=rd("style.css"),qsrc=rd("questions.js"),html=rd("index.html");
const MIN={questions:100,words:50,images:1};
const ctx=vm.createContext({});vm.runInContext(qsrc,ctx);
const ffsrc=rd("faceoff.js"),fctx=vm.createContext({});vm.runInContext(ffsrc+"\n;this.FF=FF;",fctx);const FFB=fctx.FF||{};
MIN.boards=10;
const emsrc=rd("emoji.js"),ectx=vm.createContext({});vm.runInContext(emsrc+"\n;this.EM=EM;",ectx);const EMB=ectx.EM||{};
MIN.emoji=30;
const fnsrc=rd("funny.js"),fnctx=vm.createContext({});vm.runInContext(fnsrc+"\n;this.FQ=FQ;",fnctx);const FQB=fnctx.FQ||{};
MIN.funny=30;
const scsrc=rd("scramble.js").split("/* ---------- game logic")[0],scctx=vm.createContext({});vm.runInContext(scsrc+"\n;this.SCQ=SCQ;",scctx);const SCB=scctx.SCQ||{};
MIN.scramble=60;
const grab=(start,end)=>{const i=app.indexOf(start);if(i<0)throw new Error("Cannot find "+start);const j=app.indexOf(end,i);return app.slice(i,j)};
const evalIn=(expr)=>vm.runInContext(expr,ctx);
const TH=evalIn("("+grab("const TH=","\nlet Q=").replace(/^const TH=/,"").replace(/;\s*$/,"")+")");
const BKI=evalIn("("+grab("const BKI=","\nlet bkKey").replace(/^const BKI=/,"").replace(/;\s*$/,"")+")");
const YTM=evalIn("("+grab("const YTM=","\nconst ytVol").replace(/^const YTM=/,"").replace(/;\s*$/,"")+")");
const FXD=evalIn("("+grab("const FXD=","\nfunction fxSize").replace(/^const FXD=/,"").replace(/;\s*$/,"")+")");
const LMT=evalIn("("+grab("const LMT=","\nconst LM=").replace(/^const LMT=/,"").replace(/;\s*$/,"")+")");
let bad=0;const rows=[];
const fail=(th,msg)=>{bad++;rows.push("  ✗ "+th+": "+msg)};
const ok=(th,msg)=>rows.push("  ✓ "+th+": "+msg);
for(const k of Object.keys(TH)){
  const t=TH[k];
  for(const f of ["n","e","f","t","g","q","w"])if(t[f]==null||t[f]==="")fail(k,"TH."+f+" missing");
  // questions
  const q=t.q||[],keys=new Set();let badQ=0;
  q.forEach(x=>{const okq=Array.isArray(x)&&typeof x[0]==="string"&&Array.isArray(x[1])&&x[1].length===4&&new Set(x[1]).size===4&&Number.isInteger(x[2])&&x[2]>=0&&x[2]<4;if(!okq)badQ++;keys.add((x[0]||"").toLowerCase())});
  if(q.length<MIN.questions)fail(k,"only "+q.length+" trivia questions (need "+MIN.questions+")");else if(badQ)fail(k,badQ+" malformed questions (need 4 distinct options and an answer index 0-3)");else if(keys.size!==q.length)fail(k,"duplicate questions");else ok(k,q.length+" trivia questions");
  // draw words
  const w=t.w||[],wl=new Set(w.map(x=>x.toLowerCase()));
  if(w.length<MIN.words)fail(k,"only "+w.length+" draw words (need "+MIN.words+")");else if(wl.size!==w.length)fail(k,"duplicate draw words");else ok(k,w.length+" draw words");
  // photos
  const im=BKI[k];if(!im||im.length<MIN.images)fail(k,"BKI needs "+MIN.images+"+ background photos (has "+(im?im.length:0)+")");else if(new Set(im).size!==im.length)fail(k,"duplicate photo ids");else{const miss=im.filter(x=>/^bk\//.test(x)&&!require("fs").existsSync(require("path").join(__dirname,"..",x)));if(miss.length)fail(k,"backdrop file missing: "+miss.join(", "));else ok(k,im.length+" background photo(s)")}
  // music
  if(YTM[k]){if(/^[A-Za-z0-9_-]{11}$/.test(YTM[k]))ok(k,"lounge music: YouTube "+YTM[k]);else fail(k,"YTM id is not a valid 11-char YouTube id")}else{const m=LMT[k];if(!m)fail(k,"lounge music missing: add a YTM YouTube id or an LMT config");else{const need=["bpm","root","sc","ch","lead","p"];const miss=need.filter(f=>m[f]==null);if(miss.length)fail(k,"LMT missing "+miss.join(","));else ok(k,"lounge music ("+m.lead+", "+m.bpm+" bpm)")}}
  // Family Face-Off boards
  const fb=FFB[k]||[];let fbad=0;fb.forEach(b=>{const a=b.a||[];const sum=a.reduce((n,x)=>n+x.p,0);const desc=a.every((x,i)=>!i||a[i-1].p>=x.p);if(!b.q||a.length<4||a.length>8||!desc||sum<85||sum>100||a.some(x=>!x.t||!(x.p>0)))fbad++});
  if(fb.length<MIN.boards)fail(k,"only "+fb.length+" Family Face-Off boards (need "+MIN.boards+" in faceoff.js FF)");else if(fbad)fail(k,fbad+" malformed Face-Off boards (4-8 answers, descending points, total 85-100)");else ok(k,fb.length+" Face-Off boards");
  // Emoji Challenge puzzles
  const eb=EMB[k]||[],eseen=new Set();let ebad=0;eb.forEach(x=>{const okc=x&&typeof x.e==="string"&&x.e.length>0&&Array.isArray(x.a)&&x.a.length>0&&x.a.every(a=>typeof a==="string"&&a.trim())&&["M","S","P"].includes(x.c);if(!okc)ebad++;if(x&&x.a)eseen.add(String(x.a[0]).toLowerCase())});
  if(eb.length<MIN.emoji)fail(k,"only "+eb.length+" Emoji Challenge puzzles (need "+MIN.emoji+" in emoji.js EM)");else if(ebad)fail(k,ebad+" malformed Emoji Challenge puzzles (emoji, answer list, category M/S/P)");else if(eseen.size!==eb.length)fail(k,"duplicate Emoji Challenge answers");else if(!["M","S","P"].every(cc=>eb.some(x=>x.c===cc)))fail(k,"Emoji Challenge needs movies (M), songs (S) and personalities (P)");else ok(k,eb.length+" Emoji Challenge puzzles");
  // Emoji Challenge badge defaults (what players see above the emojis, e.g. "English Song")
  {const em=app.match(/EML=\{([\s\S]*?)\},emLab/);const row=em&&new RegExp("(^|[,{])"+k+":\\{M:\"[^\"]+\",S:\"[^\"]+\",P:\"[^\"]+\"\\}").test(em[1]);if(!row)fail(k,"no Emoji Challenge badge defaults: add "+k+":{M:\"...\",S:\"...\",P:\"...\"} to EML in app.js");else ok(k,"Emoji Challenge badge labels");}
  // Funny Answers prompts
  const fq=FQB[k]||[],fqs=new Set(fq.map(x=>String(x).toLowerCase()));
  if(fq.length<MIN.funny)fail(k,"only "+fq.length+" Funny Answers prompts (need "+MIN.funny+" in funny.js FQ)");else if(fq.some(x=>typeof x!=="string"||x.trim().length<10))fail(k,"malformed Funny Answers prompt (must be a real sentence)");else if(fqs.size!==fq.length)fail(k,"duplicate Funny Answers prompts");else ok(k,fq.length+" Funny Answers prompts");
  // Word Scramble words ("answer|hint", answers are letters only)
  {const sw=SCB[k]||[];let sbad="",seenS=new Set(),sorted=new Set();
   sw.forEach(e=>{const p=String(e).split("|"),ans=(p[0]||"").split("/"),w=ans[0],hint=p.slice(1).join("|");
    if(!/^[a-z]{4,10}$/.test(w)||ans.some(x=>!/^[a-z]+$/.test(x)))sbad=sbad||"answer must be 4 to 10 letters a-z: "+e;
    else if(new Set(w).size<3)sbad=sbad||"too few different letters: "+w;
    else if(hint.trim().length<8)sbad=sbad||"missing hint: "+w;
    else if(ans.some(x=>hint.toLowerCase().includes(x)))sbad=sbad||"hint gives away the answer: "+w;
    else if(seenS.has(w))sbad=sbad||"duplicate word: "+w;
    else{const so=w.split("").sort().join("");if(sorted.has(so))sbad=sbad||"two words are anagrams of each other: "+w;sorted.add(so)}
    seenS.add(w)});
   if(sw.length<MIN.scramble)fail(k,"only "+sw.length+" Word Scramble words (need "+MIN.scramble+" in scramble.js SCQ)");else if(sbad)fail(k,"Word Scramble: "+sbad);else ok(k,sw.length+" Word Scramble words")}
  // lobby ambience animation
  if(FXD[k]&&typeof FXD[k].init==="function"&&typeof FXD[k].draw==="function")ok(k,"lobby ambience animation");else fail(k,"FXD lobby animation missing (add init and draw in app.js FXD)");
  // css variables (general lives on :root)
  const sel=k==="general"?":root{":':root[data-th="'+k+'"]{';
  const blocks=[...css.matchAll(new RegExp(sel.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"([^}]*)}","g"))].map(x=>x[1]).join(";");
  const vars=["--bg","--bg2","--rd","--gn","--go","--mu","--hg","--glow","--tf","--kr","--k1","--k2","--ko","--ks","--kb","--bk"];
  const mv=vars.filter(v=>!new RegExp(v+"\\s*:").test(blocks));
  if(mv.length)fail(k,"CSS variables missing: "+mv.join(" ")+" (add to "+sel+"})");else ok(k,"CSS colour + trivia + backdrop variables");
}
// each theme needs its own question bank and word list (no sharing)
const ks=Object.keys(TH);
for(const a of ks)for(const b of ks)if(a<b){if(TH[a].q===TH[b].q)fail(a,"shares its trivia bank with "+b+" (give it its own)");if(TH[a].w===TH[b].w)fail(a,"shares its draw words with "+b+" (give it its own)")}
// every game tile needs a thumbnail screenshot (shown on hover on the game selection page), not just a description
{const shotSrc=grab("const SHOT=","\n"),shots=vm.runInContext("("+shotSrc.replace(/^const SHOT=/,"").replace(/;\s*$/,"")+")",vm.createContext({}));
 const ids=new Set([...grab("const GM0=","\nconst GM=").matchAll(/\{id:"([a-z0-9]+)"/g)].map(m=>m[1]));
 for(const m of grab("const GAMES=","\n").matchAll(/,"([a-z0-9]+)"\]/g))ids.add(m[1]);
 for(const id of ids){const f=shots[id];if(!f){fail("game "+id,"no thumbnail in SHOT (app.js). Add shots/"+id+".webp, 480x300, like the other games");continue}
  const p=path.join(root,f);if(!fs.existsSync(p)){fail("game "+id,"thumbnail file "+f+" is missing");continue}
  const b=fs.readFileSync(p);if(b.length<1500||b.toString("ascii",0,4)!=="RIFF"||b.toString("ascii",8,12)!=="WEBP")fail("game "+id,f+" is not a valid .webp thumbnail")}
 if(!rows.some(r=>r.includes("game ")))ok("games","every game has a thumbnail ("+[...ids].join(", ")+")")}
// shared wiring
if(!/Object\.keys\(TH\)\.forEach/.test(app))fail("(app)","theme dropdown must be built from Object.keys(TH)");
if(!/<script src="questions\.js/.test(html))fail("(app)","questions.js not loaded by index.html");
if(!/<script src="faceoff\.js/.test(html))fail("(app)","faceoff.js not loaded by index.html");
if(!/<script src="emoji\.js/.test(html))fail("(app)","emoji.js not loaded by index.html");
if(!/<script src="funny\.js/.test(html))fail("(app)","funny.js not loaded by index.html");
if(!/<script src="tv\.js/.test(html))fail("(app)","tv.js not loaded by index.html (TV mode)");
if(!/<script src="scramble\.js/.test(html))fail("(app)","scramble.js not loaded by index.html");
if(!/<script src="poker\.js/.test(html))fail("(app)","poker.js not loaded by index.html");
console.log("Themes checked: "+Object.keys(TH).join(", "));console.log(rows.join("\n"));
console.log(bad?"\nFAILED: "+bad+" problem(s). Fix them before pushing (see THEMES.md).":"\nAll themes complete.");
process.exit(bad?1:0);
