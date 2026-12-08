const app=document.getElementById("app");
const h=(t,c,x,f)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;if(f)f(e);return e};
const btn=(x,f,c="btn")=>h("button",c,x,e=>e.onclick=f);
const sh=b=>b.map(q=>{const o=q[1].map((t,i)=>[t,i===q[2]]).sort(()=>Math.random()-.5);return[q[0],o.map(x=>x[0]),o.findIndex(x=>x[1])]}).sort(()=>Math.random()-.5);
const TH={christmas:{n:"Christmas",e:"\ud83c\udf84",f:"\u2744\ufe0f",t:"Family Christmas Arcade",q:QC,w:WC},newyear:{n:"New Year",e:"\ud83c\udf86",f:"\u2728",t:"New Year Party Arcade",q:QN,w:WN},diwali:{n:"Diwali",e:"\ud83e\ude94",f:"\ud83e\ude94",t:"Diwali Family Arcade",q:QD,w:WD},holi:{n:"Holi",e:"\ud83c\udfa8",f:"\ud83c\udf38",t:"Holi Party Arcade",q:QH,w:WH},general:{n:"General",e:"\ud83c\udf89",f:"\u2b50",t:"Family Game Night",q:QG,w:WG}};
let Q=QG,W=WG,curTh="";
const T=()=>TH[S.th]||TH.general;
const fl=h("div","fl");document.body.prepend(fl);
function theme(k){if(!TH[k])k="general";if(k===curTh)return;curTh=k;const t=TH[k];document.documentElement.dataset.th=k;Q=t.q;W=t.w;document.title=t.t;
 fl.replaceChildren(...Array.from({length:14},(_,i)=>{const s=h("span",0,t.f);s.style.cssText="left:"+(i*7+Math.random()*5)+"%;font-size:"+(16+Math.random()*18)+"px;animation-duration:"+(9+Math.random()*9)+"s;animation-delay:-"+Math.random()*12+"s";return s}))}
theme("general");
const tsel=h("select","tsel");tsel.setAttribute("aria-label","Theme");
["general","christmas","newyear","diwali","holi"].forEach(k=>{const o=h("option",0,TH[k].e+" "+TH[k].n);o.value=k;tsel.append(o)});
tsel.style.display="none";tsel.onchange=()=>{S.th=tsel.value;up()};document.body.append(tsel);
const COL=["#ffffff","#ff5a5f","#4ade80","#facc15","#60a5fa"];
const L=[];for(let i=0;i<5;i++)L.push([0,1,2,3,4].map(c=>i*5+c),[0,1,2,3,4].map(r=>r*5+i));L.push([0,6,12,18,24],[4,8,12,16,20]);
let WHY="",R,S={g:"lobby",v:-1,pl:{}},host=false,A={},mine={},myName="",lastSig,card=null,cardBg=-1,rdSeen=-1;
const myId=Math.random().toString(36).slice(2,9);
const N=()=>Object.keys(S.pl).length;
const TVC=h("canvas","cv"),PC=h("canvas","cv"),TS={},PS={};
TVC.width=PC.width=800;TVC.height=PC.height=500;
function wipe(cv,st){const g=cv.getContext("2d");g.fillStyle="#12233d";g.fillRect(0,0,cv.width,cv.height);st.lp=null}
wipe(TVC,TS);wipe(PC,PS);
function paint(cv,st,pts,n,c){const g=cv.getContext("2d");g.lineWidth=cv.width/80;g.lineCap=g.lineJoin="round";g.strokeStyle=c||"#fff";
 pts.forEach(([x,y],i)=>{x*=cv.width;y*=cv.height;g.beginPath();if(st.lp&&!(n&&i===0))g.moveTo(st.lp[0],st.lp[1]);else g.moveTo(x-.1,y);g.lineTo(x,y);g.stroke();st.lp=[x,y]})}

async function conn(code){
 try{
  if(!window.supabase){WHY="The Supabase library did not load (blocked by network, ad blocker or offline).";return null}
  if(!SB_URL.startsWith("https")||SB_KEY.startsWith("PASTE")){WHY="Supabase URL/key are not set at the top of index.html.";return null}
  const sb=window.__sb||(window.__sb=supabase.createClient(SB_URL,SB_KEY,{realtime:{params:{eventsPerSecond:30}}}));
  const ch=sb.channel("xmas-"+code,{config:{broadcast:{self:false}}}),H={};
  ch.on("broadcast",{event:"*"},m=>(H[m.event]||[]).forEach(f=>f({data:m.payload,sameTab:false,isMe:false})));
  await new Promise((ok,no)=>ch.subscribe((st,err)=>{if(st==="SUBSCRIBED")ok();else if(st==="CHANNEL_ERROR"||st==="TIMED_OUT"||st==="CLOSED")no(new Error(st+(err&&err.message?": "+err.message:"")))}));
  R={emit:(t,d)=>ch.send({type:"broadcast",event:t,payload:d}),on:(t,f)=>{(H[t]=H[t]||[]).push(f)}};
  return R
 }catch(e){console.error(e);WHY="Connection failed: "+(e&&e.message?e.message:e)+" [url: "+SB_URL+" | key starts: "+SB_KEY.slice(0,16)+"...]";return null}
}
function fail(){app.replaceChildren(h("h2",0,"Can\u2019t connect"),h("p","mut","Couldn\u2019t reach the game server."),h("p","mut",WHY||""))}

/* ---------- landing ---------- */
function landing(){app.replaceChildren(h("h1","hero","\ud83c\udf89 Family Celebration Arcade"),h("p","mut","Trivia, Bingo and Draw & Guess. One screen on the TV, everyone plays on their phone."),
 h("div","row",null,r=>r.append(btn("\ud83d\udcfa Host on the TV",startHost,"btn big"),btn("\ud83d\udcf1 Join with a code",joinUI,"btn big alt"))))}
function joinUI(){const n=h("input","in");n.placeholder="Your name";n.maxLength=14;const c=h("input","in");c.placeholder="TV code";c.maxLength=4;c.autocapitalize="characters";
 app.replaceChildren(h("h2",0,"Join the game"),n,c,btn("Join",async()=>{myName=n.value.trim()||"Guest";const code=c.value.toLowerCase().replace(/[^a-z]/g,"");if(code.length<4)return;
  if(!await conn(code))return fail();
  R.on("st",m=>{if(m.sameTab)return;const d=m.data;if(!d||d.v==null||!d.pl)return;if(!d.pl[myId])sendJ();if(d.v===S.v)return;S=d;render()});
  sendJ();app.replaceChildren(h("p","mut","Connecting\u2026 waiting for the TV."));
  setTimeout(()=>{if(S.v<0)app.append(h("p","mut","Still looking. Check the code, and make sure the TV page is open on its lobby screen."))},8000)},"btn big")),n.focus()}
const sendJ=()=>R.emit("a",{k:"j",id:myId,n:myName}).catch(()=>{});

/* ---------- host logic ---------- */
async function startHost(){host=true;S={g:"lobby",v:0,th:"general",pl:{},code:Array.from({length:4},()=>"abcdefghjkmnpqrstuvwxyz"[Math.random()*23|0]).join("")};
 if(!await conn(S.code))return fail();R.on("a",onA);setInterval(()=>R.emit("st",S).catch(()=>{}),2000);render()}
const up=()=>{S.v++;R.emit("st",S).catch(()=>{});render()};
const menu=()=>{S.g="lobby";up()};
function onA(m){const d=m.data;if(!d||!d.id)return;const id=String(d.id).slice(0,12);
 if(!S.pl[id]){S.pl[id]={n:String(d.n||"?").slice(0,14),s:0};up()}
 if(d.k==="ans"&&S.g==="trivia"&&S.ph==="q"&&!A[id]&&d.q===S.q&&d.c>=0&&d.c<4){A[id]={c:d.c,t:Date.now()-S.t0};S.na=Object.keys(A).length;up()}
 else if(d.k==="bg"&&S.g==="bingo"&&!S.win)claim(id,d.card);
 else if(S.g==="draw"){
  if(id===S.dr&&d.k==="d"&&S.ph==="d"&&Array.isArray(d.p)&&d.p.length<200&&d.p.every(q=>Array.isArray(q)&&isFinite(q[0])&&isFinite(q[1])))paint(TVC,TS,d.p,d.n,COL.includes(d.c)?d.c:"#fff");
  else if(id===S.dr&&d.k==="c")wipe(TVC,TS);
  else if(d.k==="gs"&&S.ph==="d"&&id!==S.dr)guess(id,String(d.t||"").slice(0,30))}}
function trivia(i){S.g="trivia";S.q=i;S.ph="q";S.t0=Date.now();A={};S.na=0;S.qt=Q[i][0];S.op=Q[i][1];S.cr=-1;up()}
function reveal(){const c=Q[S.q][2];S.cr=c;for(const id in A)if(A[id].c===c&&S.pl[id])S.pl[id].s+=100+Math.max(0,Math.round(100*(1-A[id].t/20000)));S.ph="r";up()}
function bingo(){S.g="bingo";S.called=[];S.last=0;S.win=null;S.msg="";S.bg=(S.bg||0)+1;up()}
function drawNum(){const left=[];for(let i=1;i<=75;i++)if(!S.called.includes(i))left.push(i);if(!left.length||S.win)return;S.last=left[Math.random()*left.length|0];S.called.push(S.last);S.msg="";up()}
function claim(id,c){const ok=Array.isArray(c)&&c.length===25&&c.every((n,i)=>i===12?n===0:Number.isInteger(n)&&n>0&&n<76)&&L.some(l=>l.every(i=>c[i]===0||S.called.includes(c[i])));
 if(ok){S.win=S.pl[id].n;S.pl[id].s+=500}else S.msg=S.pl[id].n+" shouted BINGO too early!";up()}
function drawRound(){const ids=Object.keys(S.pl);if(!ids.length)return;S.dr=ids[(ids.indexOf(S.dr)+1)%ids.length];S.w=W[Math.random()*W.length|0];S.g="draw";S.ph="d";S.gl=[];S.by="";S.rd=(S.rd||0)+1;wipe(TVC,TS);up()}
function guess(id,t){const nz=s=>s.toLowerCase().replace(/[^a-z]/g,"");S.gl=[...S.gl.slice(-4),{n:S.pl[id].n,t}];
 if(nz(t)&&nz(t)===nz(S.w)){S.pl[id].s+=100;if(S.pl[S.dr])S.pl[S.dr].s+=50;S.ph="r";S.by=S.pl[id].n}up()}

/* ---------- views ---------- */
function render(){theme(S.th);app.style.maxWidth=host&&S.g==="bingo"?"none":"";const showSel=host&&S.g==="lobby";tsel.style.display=showSel?"":"none";tsel.value=S.th||"general";app.style.paddingTop=showSel?"56px":"";if(!host){const m=S.pl[myId];const sig=[S.g,S.ph,S.q,S.dr,S.rd,S.bg,S.called&&S.called.length,S.win,S.msg,S.cr,m&&m.s].join("|");if(sig===lastSig&&app.firstChild)return;lastSig=sig}
 app.replaceChildren(host?tv():phone())}
const board=()=>h("div","board",null,b=>Object.values(S.pl).sort((a,b)=>b.s-a.s).forEach(p=>b.append(h("span","chip",p.n+" \u00b7 "+p.s))));
function tv(){const w=h("div","tv");
 if(S.g==="lobby"){w.append(h("h1","hero",T().e+" "+T().t),h("div","mut","Open this page on your phone, tap \u201cJoin with a code\u201d and enter"),h("div","code",S.code.toUpperCase()),
  h("div","row",null,r=>[["\ud83e\udde0 Family Trivia",()=>{Q=sh(TH[S.th].q).slice(0,20);S.cat="";trivia(0)}],["\ud83c\udfac Bollywood Trivia",()=>{Q=sh(QB).slice(0,20);S.cat="Bollywood";trivia(0)}],["\ud83c\udfb1 Bingo",bingo],["\ud83c\udfa8 Draw & Guess",drawRound]].forEach(([l,f])=>r.append(btn(l,f,"btn big")))),
  h("div","mut",N()?"Players:":"Waiting for players\u2026"))}
 else if(S.g==="trivia"){w.append(h("div","mut",(S.cat?S.cat+" \u00b7 ":"")+"Question "+(S.q+1)+" of "+Q.length),h("h2",0,S.qt),
  h("div","opts",null,o=>S.op.forEach((t,i)=>o.append(h("div","opt"+(S.ph==="r"?(i===S.cr?" ok":" dim"):""),"ABCD"[i]+"   "+t)))),
  h("div","mut",S.ph==="q"?S.na+" of "+N()+" answered":"Faster correct answers score more!"),
  h("div","row",null,r=>r.append(S.ph==="q"?btn("Reveal answer",reveal):btn(S.q+1<Q.length?"Next question":"Finish",()=>S.q+1<Q.length?trivia(S.q+1):menu()))))}
 else if(S.g==="bingo"){w.append(h("div","bhead",null,t=>{t.append(h("div","ball"+(S.last?"":" idle"),null,b=>{b.append(h("small",0,S.last?"BINGO"[(S.last-1)/15|0]:"\ud83c\udfb1"),h("b",0,S.last||"Ready?"))}),h("div","rec",null,r=>S.called.slice(-6,-1).reverse().forEach(n=>r.append(h("div","bn on",n)))))}),
  S.win?h("div","win","\ud83c\udf89 BINGO! "+S.win+" wins!"):h("div","mut",S.msg||"Called "+S.called.length+" of 75"),
  h("div","bb",null,g=>{for(let r=0;r<5;r++){g.append(h("div","bl","BINGO"[r]));for(let c=1;c<=15;c++){const n=r*15+c;g.append(h("div","bn"+(S.called.includes(n)?" on":"")+(n===S.last?" cur":""),n))}}}),
  h("div","row",null,r=>{r.append(btn("Draw a number",drawNum));if(S.win)r.append(btn("New game",bingo,"btn alt"))}))}
 else{w.append(h("div","mut",(S.pl[S.dr]?S.pl[S.dr].n:"?")+" is drawing. Guess on your phone!"),TVC,
  h("div","gs",null,g=>(S.gl||[]).forEach(x=>g.append(h("div",0,x.n+": "+x.t)))));
  if(S.ph==="r")w.append(h("div","win","The word was \u201c"+S.w+"\u201d"+(S.by?" \u00b7 "+S.by+" got it! \ud83c\udf89":"")));
  w.append(h("div","row",null,r=>r.append(S.ph==="d"?btn("Reveal / skip",()=>{S.ph="r";up()}):btn("Next drawer",drawRound))))}
 w.append(board());if(S.g!=="lobby")w.append(btn("\u2302 Back to menu",menu,"btn alt small"));return w}

function mk(){const c=Array(25).fill(0);for(let k=0;k<5;k++)Array.from({length:15},(_,i)=>k*15+i+1).sort(()=>Math.random()-.5).slice(0,5).forEach((n,r)=>c[r*5+k]=n);c[12]=0;return c}
const GI=h("input","in");GI.placeholder="Type your guess";GI.maxLength=30;
const sendG=()=>{const t=GI.value.trim();if(t){R.emit("a",{k:"gs",id:myId,n:myName,t}).catch(()=>{});GI.value=""}};
GI.onkeydown=e=>{if(e.key==="Enter")sendG()};
function phone(){const w=h("div","ph"),me=S.pl[myId];
 w.append(h("div","mut",T().e+" "+myName+" \u00b7 "+(me?me.s:0)+" pts"));
 if(S.g==="lobby")w.append(h("h2","hero",T().e+" You\u2019re in!"),h("p","mut","Watch the TV. The host will pick a game."));
 else if(S.g==="trivia"){w.append(h("h3",0,S.qt));
  S.op.forEach((t,i)=>{const b=btn("ABCD"[i]+"   "+t,()=>{mine={q:S.q,c:i};R.emit("a",{k:"ans",id:myId,n:myName,q:S.q,c:i}).catch(()=>{});lastSig="";render()},"opt"+(mine.q===S.q&&mine.c===i?" sel":"")+(S.ph==="r"?(i===S.cr?" ok":" dim"):""));b.disabled=mine.q===S.q||S.ph==="r";w.append(b)});
  if(mine.q===S.q&&S.ph==="q")w.append(h("p","mut","Locked in \u2713 Waiting for the reveal\u2026"));
  if(S.ph==="r")w.append(h("p","win",mine.q!==S.q?"\u23f1 No answer this time":mine.c===S.cr?"\u2705 Correct!":"\u274c Not this time"))}
 else if(S.g==="bingo"){if(!card||cardBg!==S.bg){card=mk();cardBg=S.bg}
  w.append(h("div","mut",S.last?"Last called: "+"BINGO"[(S.last-1)/15|0]+" "+S.last:"Waiting for the first number"),
  h("div","card5",null,g=>{[..."BINGO"].forEach(l=>g.append(h("b",0,l)));card.forEach((n,i)=>g.append(h("div","cell"+(i===12||S.called.includes(n)?" on":""),i===12?"\u2605":n)))}),
  S.win?h("div","win","\ud83c\udf89 "+S.win+" wins!"):btn("BINGO!",()=>R.emit("a",{k:"bg",id:myId,n:myName,card}).catch(()=>{}),"btn big"));
  if(S.msg&&!S.win)w.append(h("p","mut",S.msg))}
 else{if(S.dr===myId){if(rdSeen!==S.rd){wipe(PC,PS);rdSeen=S.rd;pend=[]}
   w.append(h("h3",0,S.ph==="d"?"Draw: "+S.w:"Round over: \u201c"+S.w+"\u201d"),PC);
   if(S.ph==="d")w.append(h("div","row",null,r=>{COL.forEach(c=>r.append(h("button","sw",null,e=>{e.style.background=c;e.onclick=()=>col=c})));
    r.append(btn("Clear",()=>{wipe(PC,PS);R.emit("a",{k:"c",id:myId}).catch(()=>{})},"btn alt small"))}))}
  else if(S.ph==="d")w.append(h("h3",0,(S.pl[S.dr]?S.pl[S.dr].n:"Someone")+" is drawing"),h("p","mut","Watch the TV and type your guess."),GI,btn("Guess",sendG,"btn big"));
  else w.append(h("h3",0,"The word was \u201c"+S.w+"\u201d"),h("p","mut",S.by?S.by+" got it! \ud83c\udf89":"Time\u2019s up!"))}
 return w}

/* phone drawing */
let pend=[],first=false,startF=false,col=COL[0],pen=false;
const canDraw=()=>!host&&S.g==="draw"&&S.dr===myId&&S.ph==="d";
function pt(e){const r=PC.getBoundingClientRect();return[Math.round((e.clientX-r.left)/r.width*1e3)/1e3,Math.round((e.clientY-r.top)/r.height*1e3)/1e3]}
function flush(){if(!pend.length||!R)return;R.emit("a",{k:"d",id:myId,n:startF?1:0,c:col,p:pend}).catch(()=>{});pend=[];startF=false}
PC.onpointerdown=e=>{if(!canDraw())return;pen=true;first=true;PC.setPointerCapture(e.pointerId);mv(e)};
PC.onpointermove=e=>{if(pen)mv(e)};
PC.onpointerup=PC.onpointercancel=()=>{pen=false;flush()};
function mv(e){const p=pt(e);paint(PC,PS,[p],first,col);pend.push(p);if(first){startF=true;first=false}}
setInterval(flush,120);
landing();
