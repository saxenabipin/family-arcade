const app=document.getElementById("app");
const logo=c=>h("img","logo "+(c||""),null,i=>{i.src="logo.webp";i.alt="Family Arcade";i.draggable=false});
const h=(t,c,x,f)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;if(f)f(e);return e};
const btn=(x,f,c="btn")=>h("button",c,x,e=>e.onclick=f);
const sh=b=>b.map(q=>{const o=q[1].map((t,i)=>[t,i===q[2]]).sort(()=>Math.random()-.5);return[q[0],o.map(x=>x[0]),o.findIndex(x=>x[1])]}).sort(()=>Math.random()-.5);
const TH={christmas:{n:"Christmas",e:"\ud83c\udf84",f:"\u2744\ufe0f",t:"Family Christmas Arcade",g:"🎄🎁⛄🔔🦌⭐",q:QC,w:WC},newyear:{n:"New Year",e:"\ud83c\udf86",f:"\u2728",t:"New Year Party Arcade",g:"🥂🎆🎊🎇🍾✨",q:QN,w:WN},diwali:{n:"Diwali",e:"\ud83e\ude94",f:"\ud83e\ude94",t:"Diwali Family Arcade",g:"🪔🎇🪷🍬🪔✨",q:QD,w:WD},holi:{n:"Holi",e:"\ud83c\udfa8",f:"\ud83c\udf38",t:"Holi Party Arcade",g:"🎨🌸💦🌈🎉🌺",q:QH,w:WH},general:{n:"General",e:"\ud83c\udf89",f:"\u2b50",t:"Family Arcade",g:"🎉🎈🎲🎯🃏🎵",q:QG,w:WG}};
let Q=QG,W=WG,curTh="";
const T=()=>TH[S.th]||TH.general;
const fl=h("div","fl"),gar=h("div","gar"),bkp=h("div","bkp");bkp.append(h("i","bk-img"),h("i","bk-beam"),h("i","bk-fx"));document.body.prepend(bkp);document.body.append(h("footer","cpy","Copyright "+new Date().getFullYear()+" LexingtonFam. All rights reserved"));document.body.prepend(fl);document.body.append(gar);
const AV=["🦊","🐼","🐯","🦁","🐸","🐵","🦄","🐙","🐧","🐨","🐰","🦉"],AC=["#ff8a3d","#6b7280","#f59e0b","#d97706","#22c55e","#a16207","#ec4899","#8b5cf6","#0ea5e9","#64748b","#f472b6","#b45309"];
const PH_OK=s=>typeof s==="string"&&s.length<=10000&&/^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/.test(s);
const av=(i,s)=>PH_OK(i)?h("span","av ph",null,e=>{e.style.backgroundImage='url("'+i+'")';if(s)e.style.setProperty("--s",s*faK+"px")}):h("span","av",AV[i]||AV[0],e=>{e.style.setProperty("--c",AC[i]||AC[0]);if(s)e.style.setProperty("--s",s*faK+"px")});
const avv=x=>PH_OK(x)?x:(x|0);
/* optional headshot: centre-crop to a small square JPEG (~3 KB) so it travels fast over the realtime channel; kept only for this game.
   The background is removed on the phone itself (MediaPipe selfie segmentation, self-hosted in vendor/selfie) and replaced by a colour. */
const BGC=["#7c6cff","#22c7b8","#f5b942","#ef4d6b","#34b27b","#f0640f","#ec4899","#3b82f6"];
const cv=n=>{const c=document.createElement("canvas");c.width=c.height=n;return c};
function loadSq(file,n){return new Promise((ok,no)=>{const u=URL.createObjectURL(file),im=new Image();im.onload=()=>{try{const c=cv(n),m=Math.min(im.width,im.height);c.getContext("2d").drawImage(im,(im.width-m)/2,(im.height-m)/2,m,m,0,0,n,n);URL.revokeObjectURL(u);ok(c)}catch(e){no(e)}};im.onerror=()=>{URL.revokeObjectURL(u);no()};im.src=u})}
let segP=null;
function segLoad(){return segP||(segP=new Promise((ok,no)=>{const s=document.createElement("script");s.src="vendor/selfie/selfie_segmentation.js";s.onload=()=>{try{const g=new window.SelfieSegmentation({locateFile:f=>"vendor/selfie/"+f});g.setOptions({modelSelection:0});g.initialize().then(()=>ok(g),no)}catch(e){no(e)}};s.onerror=no;document.head.append(s)}).catch(e=>{segP=null;throw e}))}
async function cutOut(sq){const g=await segLoad();const mask=await new Promise((ok,no)=>{const t=setTimeout(()=>no(new Error("timeout")),20000);g.onResults(r=>{clearTimeout(t);const m=cv(256);m.getContext("2d").drawImage(r.segmentationMask,0,0,256,256);ok(m)});g.send({image:sq}).catch(no)});
 const c=cv(256),x=c.getContext("2d");x.drawImage(mask,0,0);x.globalCompositeOperation="source-in";x.drawImage(sq,0,0,256,256);return c}
function photoUrl(src,col){const c=cv(88),x=c.getContext("2d");if(col){x.fillStyle=col;x.fillRect(0,0,88,88)}x.drawImage(src,0,0,88,88);const d=c.toDataURL("image/jpeg",.72);if(!PH_OK(d))throw new Error("size");return d}
function theme(k){if(!TH[k])k="general";if(k===curTh)return;curTh=k;const t=TH[k];document.documentElement.dataset.th=k;Q=t.q;W=t.w;document.title=t.t;gar.textContent=(t.g+" ").repeat(14);
 fl.replaceChildren(...Array.from({length:14},(_,i)=>{const s=h("span",0,t.f);s.style.cssText="left:"+(i*7+Math.random()*5)+"%;font-size:"+(16+Math.random()*18)+"px;animation-duration:"+(9+Math.random()*9)+"s;animation-delay:-"+Math.random()*12+"s";return s}))}
theme("general");
const tsel=h("select","tsel");tsel.setAttribute("aria-label","Theme");
Object.keys(TH).forEach(k=>{const o=h("option",0,TH[k].e+" "+TH[k].n);o.value=k;tsel.append(o)});
const tbox=h("label","tbox");tbox.append(h("span",0,"Select Theme:"),tsel,h("button","btn alt small gear","📖",b=>{b.type="button";b.title="How to play";b.setAttribute("aria-label","How to play");b.onclick=()=>openHowTo("host")}),h("button","btn alt small gear","\u2699",b=>{b.type="button";b.title="Settings";b.setAttribute("aria-label","Settings");b.onclick=()=>openAdmin()}));tbox.style.display="none";tsel.onchange=()=>{S.th=tsel.value;up()};document.body.append(tbox);
const HEXC=/^#[0-9a-f]{6}$/i;
const COL=["#ffffff","#ff5a5f","#4ade80","#facc15","#60a5fa"],ERASE="#12233d";
const L=[];for(let i=0;i<5;i++)L.push([0,1,2,3,4].map(c=>i*5+c),[0,1,2,3,4].map(r=>r*5+i));L.push([0,6,12,18,24],[4,8,12,16,20]);
let bPop=0,bmarks=new Set(),bFlash=new Set(),bBad=false,brSeen=null,bnote="",WHY="",R,S={g:"lobby",v:-1,pl:{}},host=false,A={},mine={},myName="",lastSig,card=null,cardBg=-1,rdSeen=-1;
const LS={get(){try{return JSON.parse(localStorage.getItem("fa_player")||"null")}catch(e){return null}},set(o){try{localStorage.setItem("fa_player",JSON.stringify(o))}catch(e){}},del(){try{localStorage.removeItem("fa_player")}catch(e){}}};
const SAVED=(()=>{const v=LS.get();return v&&v.id&&v.code&&Date.now()-v.t<432e5?v:null})();
const myId=SAVED?SAVED.id:Math.random().toString(36).slice(2,9);
const myTk=SAVED&&SAVED.tk?SAVED.tk:Array.from(crypto.getRandomValues(new Uint8Array(12)),x=>x.toString(16).padStart(2,"0")).join("");
let joined=false,phLeft=false,phLeave=null;
let muted=false;
function ac(){if(muted)return null;try{const c=chime.c||(chime.c=new(window.AudioContext||window.webkitAudioContext)());if(c.resume)c.resume();return c}catch(e){return null}}
function tone(c,f,t,d,type,vol,to){const o=c.createOscillator(),g=c.createGain();o.type=type||"sine";o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol||.15,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+d+.05)}
function chime(){const c=ac();if(!c)return;[660,880,1175].forEach((f,i)=>tone(c,f,c.currentTime+i*.11,.3,"sine",.14))}
function buzz(){const c=ac();if(!c)return;const t=c.currentTime;tone(c,311,t,.38,"sawtooth",.16,277);tone(c,277,t+.4,.38,"sawtooth",.16,247);tone(c,233,t+.8,.8,"sawtooth",.18,155)}
function applause(){const c=ac();if(!c)return;const sr=c.sampleRate,buf=c.createBuffer(1,sr*2,sr),d=buf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 const T=c.currentTime+.15;for(let i=0;i<110;i++){const r=Math.random(),t=T+r*2.6,env=Math.sin(Math.PI*Math.min(1,r*.95+.03)),sc=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();sc.buffer=buf;f.type="bandpass";f.frequency.value=1200+Math.random()*2800;f.Q.value=.9;
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.5*(.3+.7*env)*(.4+Math.random()*.6),t+.004);g.gain.exponentialRampToValueAtTime(.0001,t+.05+Math.random()*.05);sc.connect(f);f.connect(g);g.connect(c.destination);sc.start(t,Math.random()*1.7,.14)}
 [523,659,784,1047].forEach((f,i)=>tone(c,f,c.currentTime+i*.12,.45,"triangle",.12))}
const N=()=>Object.keys(S.pl).length;
const TVC=h("canvas","cv"),PC=h("canvas","cv"),TS={},PS={};
TVC.width=PC.width=800;TVC.height=PC.height=500;
function wipe(cv,st){const g=cv.getContext("2d");g.fillStyle="#12233d";g.fillRect(0,0,cv.width,cv.height);st.lp=null}
wipe(TVC,TS);wipe(PC,PS);
function paint(cv,st,pts,n,c){const g=cv.getContext("2d");g.lineWidth=cv.width/80*(c===ERASE?5:1);g.lineCap=g.lineJoin="round";g.strokeStyle=c||"#fff";
 pts.forEach(([x,y],i)=>{x*=cv.width;y*=cv.height;g.beginPath();if(st.lp&&!(n&&i===0))g.moveTo(st.lp[0],st.lp[1]);else g.moveTo(x-.1,y);g.lineTo(x,y);g.stroke();st.lp=[x,y]})}

async function conn(code){
 try{
  if(!window.supabase){WHY="The Supabase library did not load (blocked by network, ad blocker or offline).";return null}
  if(!SB_URL.startsWith("https")||SB_KEY.startsWith("PASTE")){WHY="Supabase URL/key are not set at the top of index.html.";return null}
  const sb=window.__sb||(window.__sb=supabase.createClient(SB_URL,SB_KEY,{realtime:{params:{eventsPerSecond:30}}}));
  const ch=sb.channel("xmas-"+code,{config:{broadcast:{self:false}}}),H={};
  ch.on("broadcast",{event:"*"},m=>(H[m.event]||[]).forEach(f=>f({data:m.payload,sameTab:false,isMe:false})));
  await new Promise((ok,no)=>ch.subscribe((st,err)=>{if(st==="SUBSCRIBED")ok();else if(st==="CHANNEL_ERROR"||st==="TIMED_OUT"||st==="CLOSED")no(new Error(st+(err&&err.message?": "+err.message:"")))}));
  R={emit:(t,d)=>ch.send({type:"broadcast",event:t,payload:t==="a"&&d?Object.assign({tk:myTk},d):d}),on:(t,f)=>{(H[t]=H[t]||[]).push(f)}};
  return R
 }catch(e){console.error(e);WHY="Connection failed: "+(e&&e.message?e.message:e)+" [url: "+SB_URL+" | key starts: "+SB_KEY.slice(0,16)+"...]";return null}
}
function fail(){app.replaceChildren(h("h2",0,"Can\u2019t connect"),h("p","mut","Couldn\u2019t reach the game server."),h("p","mut",WHY||""))}

/* ---------- landing ---------- */
const PRE=(new URLSearchParams(location.search).get("join")||"").toLowerCase().replace(/[^a-z]/g,"").slice(0,4);
let myAv=Math.random()*12|0;
if(SAVED){myAv=avv(SAVED.a);myName=SAVED.n||""}
async function doJoin(code){
 if(!await conn(code))return fail();
 R.on("st",m=>{if(m.sameTab)return;const d=m.data;if(!d||d.v==null||!d.pl)return;if(phLeft)return;if((d.kk||[]).includes(myId)){removed();return}if(!d.pl[myId]&&!(d.wt&&d.wt[myId]))sendJ();if(d.v===S.v)return;S=d;render()});
 R.on("pv",m=>{const d=m.data;if(d&&d.to===myId&&window.pkPv)pkPv(d)});
 sendJ();LS.set({code,id:myId,tk:myTk,n:myName,a:myAv,t:Date.now()});
 const leave=()=>{LS.del();location.href=location.pathname};
 phLeave=()=>{phLeft=true;R.emit("a",{k:"lv",id:myId,n:myName}).catch(()=>{});LS.del();S={g:"lobby",v:99999,pl:{}};app.className="";app.replaceChildren(h("h2","hero","\ud83d\udc4b You left the arcade"),h("p","mut","You are off the player list. Rejoin any time with the room code."),btn("Back to the start",leave,"btn"))};
 const removed=()=>{LS.del();S={g:"lobby",v:99999,pl:{}};app.className="";app.replaceChildren(h("h2","hero","\ud83d\udc4b You\u2019ve been removed"),h("p","mut","The host removed you from this game."),btn("Back to the start",leave,"btn"))};
 app.replaceChildren(h("p","mut","Connecting… waiting for the TV."),btn("Cancel",leave,"btn alt small"));
 setTimeout(()=>{if(S.v<0)app.insertBefore(h("p","mut","Room "+code.toUpperCase()+" isn\u2019t open yet. Check the code, and ask the host to tap Start the party on the TV."),app.lastChild)},5000)}
/* ---------- lobby ambience: a subtle themed canvas animation behind the game menu (host lobby only) ---------- */
const FX={cv:null,x:null,raf:0,th:"",on:false,st:null,last:0,t:0,d:1,pn:0,n:0,sum:0,lo:false,ph:false,dead:false},rnd=(a,b)=>a+Math.random()*(b-a);
const glow=(x,X,Y,R,c,al)=>{const g=x.createRadialGradient(X,Y,0,X,Y,R);g.addColorStop(0,"rgba("+c+","+al+")");g.addColorStop(1,"rgba("+c+",0)");x.fillStyle=g;x.beginPath();x.arc(X,Y,R,0,7);x.fill()};
const blobs=(W,H,cols,n)=>[...Array(n)].map((_,i)=>({c:cols[i%cols.length],x:rnd(0,W),y:rnd(0,H),r:rnd(.22,.38)*Math.max(W,H),sx:rnd(.03,.07),sy:rnd(.03,.07),p:rnd(0,6.3),q:rnd(0,6.3)}));
const drawBlobs=(x,s,t,W,H,al)=>s.forEach(b=>glow(x,b.x+Math.sin(t*b.sx+b.p)*W*.12,b.y+Math.cos(t*b.sy+b.q)*H*.12,b.r,b.c,al));
const boom=(s,cx,cy,c,n)=>{for(let i=0;i<n;i++){const a=i/n*6.283,v=rnd(70,170);s.fw.push({x:cx,y:cy,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:0,c})}};
const sparks=(x,s,dt)=>{s.fw=s.fw.filter(o=>{o.l+=dt;if(o.l>1.7)return false;o.vy+=70*dt;o.vx*=.985;o.x+=o.vx*dt;o.y+=o.vy*dt;glow(x,o.x,o.y,7,o.c,(1-o.l/1.7)*.7);return true})};
/* firework rockets: climb from the bottom with a soft trail, then burst */
const rockets=(x,s,dt,W,H,cols,gap,n)=>{if((s.nr-=dt)<0){s.nr=rnd(gap[0],gap[1]);s.rk.push({x:rnd(.12*W,.88*W),y:H+8,v:rnd(.5,.65)*H,ty:rnd(.14*H,.42*H),c:cols[Math.random()*cols.length|0]})}
 s.rk=s.rk.filter(o=>{o.y-=o.v*dt;o.v*=.992;if(o.y<=o.ty){boom(s,o.x,o.y,o.c,n);return false}const g=x.createLinearGradient(o.x,o.y,o.x,o.y+70);g.addColorStop(0,"rgba("+o.c+",.7)");g.addColorStop(1,"rgba("+o.c+",0)");x.strokeStyle=g;x.lineWidth=2;x.beginPath();x.moveTo(o.x,o.y);x.lineTo(o.x,o.y+70);x.stroke();glow(x,o.x,o.y,9,o.c,.8);return true});sparks(x,s,dt)};
const FXD={
 general:{init:(W,H)=>({b:blobs(W,H,["124,108,255","34,199,184","245,185,66","239,77,107","52,178,123"],6),s:[...Array(46)].map(()=>({x:rnd(0,W),y:rnd(0,H),p:rnd(0,6.3),v:rnd(.6,1.6),r:rnd(1,2.6)}))}),
  draw(x,s,t,dt,W,H){x.globalCompositeOperation="lighter";drawBlobs(x,s.b,t,W,H,.16);s.s.forEach(o=>{const a=Math.max(0,Math.sin(t*o.v+o.p));glow(x,o.x,o.y,o.r*6,"255,240,200",a*.6);x.fillStyle="rgba(255,250,230,"+a*.9+")";x.beginPath();x.arc(o.x,o.y,o.r,0,7);x.fill()})}},
 disco:{init:(W,H)=>({bm:[...Array(7)].map((_,i)=>({c:["255,80,170","80,220,255","255,220,90","170,110,255","90,255,170","255,130,60","120,160,255"][i],b:1.571+(i-3)*.3,sp:rnd(.25,.6),p:rnd(0,6.3)})),sp:[...Array(26)].map((_,i)=>({c:["255,80,170","80,220,255","255,220,90","170,110,255","90,255,170"][i%5],a:i/26*6.283,k:rnd(.6,1.2),p:rnd(0,6.3)}))}),
  draw(x,s,t,dt,W,H){const bx=W*.9,R=Math.max(26,Math.min(W,H)*.045),by=Math.max(R+26,H*.1);
   x.globalCompositeOperation="lighter";
   s.bm.forEach(o=>{const a=o.b+Math.sin(t*o.sp+o.p)*.75,L=H*1.25,w=.05+.02*Math.sin(t*.9+o.p),X1=bx+Math.cos(a-w)*L,Y1=by+Math.sin(a-w)*L,X2=bx+Math.cos(a+w)*L,Y2=by+Math.sin(a+w)*L,g=x.createLinearGradient(bx,by,bx+Math.cos(a)*L,by+Math.sin(a)*L);g.addColorStop(0,"rgba("+o.c+",.3)");g.addColorStop(1,"rgba("+o.c+",0)");x.fillStyle=g;x.beginPath();x.moveTo(bx,by);x.lineTo(X1,Y1);x.lineTo(X2,Y2);x.closePath();x.fill()});
   s.sp.forEach((o,i)=>{const a=o.a+t*.22*o.k,X=W*.5+Math.cos(a)*W*.52,Y=H*.5+Math.sin(a*1.3+o.p)*H*.42,f=.55+.45*Math.sin(t*1.6+o.p);glow(x,X,Y,16,o.c,.32*f);x.fillStyle="rgba("+o.c+","+(.5*f)+")";x.beginPath();x.arc(X,Y,2.4,0,7);x.fill()});
   x.globalCompositeOperation="source-over";x.strokeStyle="rgba(200,200,220,.55)";x.lineWidth=1.5;x.beginPath();x.moveTo(bx,0);x.lineTo(bx,by-R);x.stroke();
   const g=x.createRadialGradient(bx-R*.35,by-R*.35,R*.1,bx,by,R);g.addColorStop(0,"rgba(235,235,250,.95)");g.addColorStop(1,"rgba(90,90,130,.95)");x.fillStyle=g;x.beginPath();x.arc(bx,by,R,0,7);x.fill();
   const rot=t*.5;for(let i=-3;i<=3;i++){const lat=i*.36,rr=Math.cos(lat)*R,yy=by+Math.sin(lat)*R;for(let j=0;j<12;j++){const lon=j/12*6.283+rot,z=Math.cos(lon);if(z<.05)continue;const X=bx+Math.sin(lon)*rr,sz=R*.17,f=.5+.5*Math.sin(t*2.2+i*1.7+j*2.3);x.fillStyle="rgba("+(200+55*f|0)+","+(200+55*f|0)+",255,"+(.25+.55*f)*z+")";x.fillRect(X-sz/2,yy-sz/2,sz,sz*.9)}}
   x.globalCompositeOperation="lighter";glow(x,bx,by,R*2.6,"200,180,255",.22)}},
 christmas:{init:(W,H)=>({f:[...Array(Math.round(W*H/16000))].map(()=>({x:rnd(0,W),y:rnd(0,H),r:rnd(1.8,4.8),v:rnd(24,62),sw:rnd(10,30),p:rnd(0,6.3)}))}),
  draw(x,s,t,dt,W,H){x.globalCompositeOperation="source-over";s.f.forEach(o=>{o.y+=o.v*dt;if(o.y>H+6){o.y=-6;o.x=rnd(0,W)}const X=o.x+Math.sin(t*.7+o.p)*o.sw;x.fillStyle="rgba(255,255,255,"+(.45+o.r/10)+")";x.beginPath();x.arc(X,o.y,o.r,0,7);x.fill()});
   const n=Math.ceil(W/78),sag=Math.max(12,H*.022),cols=["255,70,70","255,205,80","70,220,120","90,170,255"];x.strokeStyle="rgba(20,70,45,.7)";x.lineWidth=2;x.beginPath();const P=[];for(let i=0;i<=n;i++){const u=i/n,seg=(u*4)%1,X=u*W,Y=10+Math.sin(seg*Math.PI)*sag;P.push([X,Y,i]);i?x.lineTo(X,Y):x.moveTo(X,Y)}x.stroke();x.globalCompositeOperation="lighter";
   P.forEach(([X,Y,i])=>{const b=.5+.5*Math.sin(t*1.8+i*1.9),c=cols[i%4];glow(x,X,Y+10,46,c,.35+.5*b);x.fillStyle="rgba("+c+","+(.75+.25*b)+")";x.beginPath();x.ellipse(X,Y+9,5.5,8.5,0,0,7);x.fill()})}},
 newyear:{init:(W,H)=>({s:[...Array(70)].map(()=>({x:rnd(0,W),y:rnd(0,H),p:rnd(0,6.3),v:rnd(.5,1.8),r:rnd(.8,2.2)})),sh:[],fw:[],rk:[],ns:0,nr:.8}),
  draw(x,s,t,dt,W,H){x.globalCompositeOperation="lighter";s.s.forEach(o=>{const a=Math.max(0,Math.sin(t*o.v+o.p));glow(x,o.x,o.y,o.r*5,"255,215,120",a*.4);x.fillStyle="rgba(255,235,160,"+a+")";x.beginPath();x.arc(o.x,o.y,o.r*1.3,0,7);x.fill()});
   if((s.ns-=dt)<0){s.ns=rnd(1.4,3);s.sh.push({x:rnd(.25*W,W),y:rnd(0,.45*H),l:0})}
   s.sh=s.sh.filter(o=>{o.l+=dt;const k=o.l/.9;if(k>1)return false;const X=o.x-k*W*.4,Y=o.y+k*H*.3,g=x.createLinearGradient(X,Y,X+170,Y-120);g.addColorStop(0,"rgba(255,235,170,"+(1-k)*.85+")");g.addColorStop(1,"rgba(255,235,170,0)");x.strokeStyle=g;x.lineWidth=2.4;x.beginPath();x.moveTo(X,Y);x.lineTo(X+170,Y-120);x.stroke();return true});
   rockets(x,s,dt,W,H,["255,212,94","255,130,170","140,170,255","120,230,200"],[2.4,4.2],40)}},
 diwali:{init:(W,H)=>({sp:[...Array(Math.round(W*H/22000))].map(()=>({x:rnd(0,W),y:rnd(0,H),v:rnd(18,60),r:rnd(1.4,3.4),p:rnd(0,6.3),sw:rnd(6,22)})),b:blobs(W,H,["255,150,50","255,200,70","240,100,30"],5),fw:[],rk:[],nr:1.5}),
  draw(x,s,t,dt,W,H){x.globalCompositeOperation="lighter";drawBlobs(x,s.b,t,W,H,.13);s.sp.forEach(o=>{o.y-=o.v*dt;if(o.y<-10){o.y=H+10;o.x=rnd(0,W)}const X=o.x+Math.sin(t*.9+o.p)*o.sw,f=.55+.45*Math.sin(t*5+o.p*3);glow(x,X,o.y,o.r*6,"255,170,60",.35*f);x.fillStyle="rgba(255,225,150,"+(.55+.4*f)+")";x.beginPath();x.arc(X,o.y,o.r,0,7);x.fill()});rockets(x,s,dt,W,H,["255,190,70","255,120,60","255,90,140","255,230,150"],[3,5.5],34)}},
 holi:{init:(W,H)=>({b:blobs(W,H,["236,72,153","253,224,71","20,184,166","168,85,247","249,115,22","59,130,246"],7),p:[...Array(30)].map(()=>({x:rnd(0,W),y:rnd(-H,H),v:rnd(30,70),sw:rnd(20,50),p:rnd(0,6.3),r:rnd(6,12),c:["249,140,20","236,72,153","253,200,40","220,60,120"][Math.random()*4|0],ro:rnd(0,6.3)})),q:[],nq:.6}),
  draw(x,s,t,dt,W,H){x.globalCompositeOperation="lighter";drawBlobs(x,s.b,t,W,H,.22);x.globalCompositeOperation="source-over";s.p.forEach(o=>{o.y+=o.v*dt;if(o.y>H+14){o.y=-14;o.x=rnd(0,W)}const X=o.x+Math.sin(t*.8+o.p)*o.sw;x.save();x.translate(X,o.y);x.rotate(o.ro+t*.6);x.scale(1,.55+.35*Math.sin(t*1.7+o.p));x.fillStyle="rgba("+o.c+",.7)";x.beginPath();x.ellipse(0,0,o.r,o.r*.55,0,0,7);x.fill();x.restore()});
   if((s.nq-=dt)<0){s.nq=rnd(1.6,3.2);const c=["236,72,153","253,224,71","20,184,166","168,85,247","249,115,22","59,130,246"][Math.random()*6|0];s.q.push({x:rnd(.08*W,.92*W),y:rnd(.1*H,.85*H),l:0,c,d:[...Array(12)].map(()=>({a:rnd(0,6.283),v:rnd(50,150),r:rnd(2.5,6)}))})}
   s.q=s.q.filter(o=>{o.l+=dt;const k=o.l/2.6;if(k>1)return false;const f=1-k,e=1-(1-Math.min(1,o.l/.6))*(1-Math.min(1,o.l/.6));glow(x,o.x,o.y,30+e*110,o.c,.34*f);o.d.forEach(p=>{const r=p.v*Math.min(o.l,.9);x.fillStyle="rgba("+o.c+","+(.6*f)+")";x.beginPath();x.arc(o.x+Math.cos(p.a)*r,o.y+Math.sin(p.a)*r+o.l*o.l*14,p.r*f+1,0,7);x.fill()});return true})}}
};
function fxSize(){if(!FX.cv)return;const d=fxD();FX.d=d;FX.cv.width=Math.round(innerWidth*d);FX.cv.height=Math.round(innerHeight*d)}
/* themed background animation: drawn on a canvas ABOVE the theme photo (the photo itself is untouched), semi-transparent.
   Runs on the host (lobby and games) and lightly on phones; TVs get a low-resolution version. A frame-rate guard drops
   to half frame rate and then switches the animation off if the device cannot keep up. Disable: localStorage.faFx="0". */
const fxTv=()=>document.documentElement.classList.contains("tv");
function fxD(){return (fxTv()?.5:host?Math.min(devicePixelRatio||1,1.5):.7)*(FX.lo?.7:1)}
function fxLoop(now){if(!FX.on)return;const raw=Math.min(.1,(now-FX.pn)/1000||.016);FX.pn=now;
 if(++FX.n>20){FX.sum+=raw;if(FX.n>=110){const avg=FX.sum/90;FX.n=0;FX.sum=0;if(avg>(FX.lo?.09:.05)&&!FX.ng){if(!FX.lo){FX.lo=true;fxSize();FX.st=FXD[FX.th].init(innerWidth,innerHeight)}else{FX.dead=true;fxStop();return}}}}
 if(FX.lo){FX.ph=!FX.ph;if(FX.ph){FX.raf=requestAnimationFrame(fxLoop);return}}
 const dt=Math.min(.05,(now-FX.last)/1000||.016);FX.last=now;FX.t+=dt;const x=FX.x,c=FX.cv;x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation="source-over";x.clearRect(0,0,c.width,c.height);x.setTransform(FX.d,0,0,FX.d,0,0);try{FXD[FX.th].draw(x,FX.st,FX.t,dt,innerWidth,innerHeight)}catch(e){}FX.raf=requestAnimationFrame(fxLoop)}
function fxStop(){if(!FX.on)return;FX.on=false;cancelAnimationFrame(FX.raf);FX.cv.classList.remove("on")}
function fxSync(land){let off=0;try{off=localStorage.getItem("faFx")==="0"}catch(e){}
 const want=!FX.dead&&!off&&(land||host||(S.g!=="draw"&&S.g!=="poker"))&&!(matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches);if(!want){fxStop();return}
 if(!FX.cv){FX.cv=document.createElement("canvas");FX.cv.className="bk-cv";bkp.append(FX.cv);FX.x=FX.cv.getContext("2d");addEventListener("resize",()=>{fxSize();if(FX.on)FX.st=FXD[FX.th].init(innerWidth,innerHeight)})}
 FX.cv.classList.toggle("sub",!land&&S.g!=="lobby");
 const k=land?"disco":FXD[curTh]?curTh:"general";if(FX.on&&FX.th===k)return;FX.th=k;fxSize();FX.st=FXD[k].init(innerWidth,innerHeight);FX.on=true;FX.last=FX.pn=performance.now();FX.n=0;FX.sum=0;cancelAnimationFrame(FX.raf);FX.cv.classList.add("on");FX.raf=requestAnimationFrame(fxLoop)}
/* ---------- lobby fit: scale the lobby content to fit the screen, then centre it below the title ---------- */
function fitLobby(){const st=document.querySelector(".lobv>.stage"),br=document.querySelector(".lobv>.brand");if(!st||!br)return;
 st.style.transform="";st.style.width="";st.style.marginBottom="";if(innerWidth/faK<1000)return;
 const avail=innerHeight-br.getBoundingClientRect().bottom-Math.max(64*faK,innerHeight*.065);let s=1,nat=st.offsetHeight;
 for(let i=0;i<4&&nat>avail*1.005;i++){s=Math.max(.5,Math.min(1,avail/nat*s));st.style.transformOrigin="top left";st.style.width=(100/s)+"%";st.style.transform="scale("+s+")";nat=st.offsetHeight*s;if(s<=.5)break}
 if(s<1)st.style.marginBottom=(-(st.offsetHeight*(1-s)))+"px"}
new MutationObserver(()=>{if(document.querySelector(".lobv"))fitLobby()}).observe(app,{childList:true});
addEventListener("resize",()=>{if(document.querySelector(".lobv"))fitLobby()});
/* ---------- random photo backdrops ---------- */
const BKI={general:["bk/general.webp"],
christmas:["bk/christmas.webp"],
newyear:["bk/newyear.webp"],
diwali:["bk/diwali.webp"],
holi:["bk/holi.webp"],
bw:["1717915604557-94283edbcc1b","1759103570737-8485420df3a5","1489599849927-2ee91cede3ba","1760170437237-a3654545ab4c","1514306191717-452ec28c7814","1545129139-1beb780cf337","1766054910150-8f9bed0765e6"]};
let bkKey="",bkGame="",bkLast=(()=>{try{return JSON.parse(localStorage.getItem("fa_bk")||"{}")||{}}catch(e){return{}}})();
function bkRefresh(){const key=(S.g==="trivia"||S.g==="qpick"||S.g==="final")&&S.cat==="Bollywood"?"bw":(BKI[curTh]?curTh:"general");if(key===bkKey&&S.g===bkGame)return;bkKey=key;bkGame=S.g;
 const L=BKI[key];let i=Math.random()*L.length|0;if(L.length>1&&i===bkLast[key])i=(i+1+(Math.random()*(L.length-1)|0))%L.length;bkLast[key]=i;try{localStorage.setItem("fa_bk",JSON.stringify(bkLast))}catch(e){}
 const e0=L[i],src=/^(https?:|data:|bk\/)/.test(e0)?e0:"https://images.unsplash.com/photo-"+e0+"?auto=format&fit=crop&w=1920&q=70",url='url("'+src+'")',el=bkp.firstChild;
 if(!el.style.backgroundImage){el.style.backgroundImage=url;return}
 el.classList.add("swp");setTimeout(()=>{el.style.backgroundImage=url;el.classList.remove("swp")},650)}

/* ---------- random looping video on the opening screen ---------- */
const BKV=["https://assets.mixkit.co/active_storage/video_items/99823/1717007007/99823-video-360.mp4","https://assets.mixkit.co/videos/45355/45355-360.mp4","https://assets.mixkit.co/videos/44664/44664-360.mp4","https://assets.mixkit.co/active_storage/video_items/99828/1717025246/99828-video-360.mp4","https://assets.mixkit.co/videos/4408/4408-360.mp4","https://assets.mixkit.co/active_storage/video_items/99974/1718652137/99974-video-360.mp4","https://assets.mixkit.co/active_storage/video_items/99994/1718655757/99994-video-360.mp4","https://assets.mixkit.co/active_storage/video_items/99995/1718655802/99995-video-360.mp4","https://assets.mixkit.co/active_storage/video_items/99975/1718652324/99975-video-360.mp4","https://assets.mixkit.co/active_storage/video_items/100001/1718656240/100001-video-360.mp4"];
function bkVid(on){const o=bkp.querySelector(".bk-vid");if(!on){if(o)o.remove();return}
 if(o||matchMedia("(prefers-reduced-motion:reduce)").matches||(navigator.connection&&navigator.connection.saveData))return;
 let i=Math.random()*BKV.length|0;try{if(i===+localStorage.getItem("fa_bv"))i=(i+1+(Math.random()*(BKV.length-1)|0))%BKV.length;localStorage.setItem("fa_bv",i)}catch(e){}
 const v=h("video","bk-vid");v.muted=true;v.loop=true;v.autoplay=true;v.playsInline=true;v.setAttribute("muted","");v.setAttribute("playsinline","");v.preload="auto";
 (/-360\.mp4$/.test(BKV[i])?[720,360]:[0]).forEach(q=>{const s=document.createElement("source");s.src=q?BKV[i].replace("-360.mp4","-"+q+".mp4"):BKV[i];s.type="video/mp4";v.append(s)});
 v.addEventListener("playing",()=>v.classList.add("on"));bkp.insertBefore(v,bkp.children[1]);const p=v.play();if(p&&p.catch)p.catch(()=>{})}

/* ---------- lounge music: generated live with Web Audio, soft and theme-based ---------- */
let music=true;
const LMT={
 general:{bpm:84,root:48,sc:[0,2,4,7,9],ch:[[0,4,7,11],[-3,0,4,7],[2,5,9,12],[-5,-1,2,5]],lead:"ep",bass:1,perc:"hat",p:.42},
 christmas:{bpm:72,root:55,sc:[0,2,4,7,9],ch:[[0,4,7],[-3,0,4],[-7,-3,0],[-5,-1,2]],lead:"bell",bass:1,perc:"jingle",p:.46},
 newyear:{bpm:96,root:50,sc:[0,2,4,6,7,9,11],ch:[[0,4,7,11],[-3,0,4,7],[-7,-3,0,4],[-5,-1,2]],lead:"pluck",bass:1,perc:"kick",p:.55},
 diwali:{bpm:70,root:50,sc:[0,1,4,5,7,8,11],ch:[[0,7,12]],lead:"sitar",bass:0,drone:1,perc:"tabla",p:.4},
 holi:{bpm:100,root:57,sc:[0,2,4,7,9],ch:[[0,4,7],[-3,0,4],[-7,-3,0],[-5,-1,2]],lead:"marimba",bass:1,perc:"dhol",p:.5}};
const LM={on:false,n:0,t:0,iv:0,bus:null};
const mf=m=>440*Math.pow(2,(m-69)/12);
function lmBus(c){const master=c.createGain();master.gain.value=0;master.connect(c.destination);
 const inp=c.createGain(),dry=c.createGain(),send=c.createGain(),cv=c.createConvolver(),wet=c.createGain();
 const len=c.sampleRate*2.4,ir=c.createBuffer(2,len,c.sampleRate);for(let ch=0;ch<2;ch++){const d=ir.getChannelData(ch);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,2.6)}
 cv.buffer=ir;send.gain.value=.38;wet.gain.value=.9;dry.gain.value=1;
 inp.connect(dry);dry.connect(master);inp.connect(send);send.connect(cv);cv.connect(wet);wet.connect(master);
 return{in:inp,master,noise:(()=>{const b=c.createBuffer(1,c.sampleRate,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return b})()}}
function vox(c,B,f,t,type,a,d,v,lp,det){const o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.value=f;if(det)o.detune.value=det;
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d);
 if(lp){const q=c.createBiquadFilter();q.type="lowpass";q.frequency.value=lp;o.connect(q);q.connect(g)}else o.connect(g);g.connect(B.in);o.start(t);o.stop(t+a+d+.1)}
function padv(c,B,f,t,dur,v){[-7,7].forEach((det,i)=>{const o=c.createOscillator(),g=c.createGain(),q=c.createBiquadFilter();o.type=i?"triangle":"sine";o.frequency.value=f;o.detune.value=det;q.type="lowpass";q.frequency.value=1400;
 g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+1.4);g.gain.setValueAtTime(v,t+Math.max(1.5,dur-1.6));g.gain.linearRampToValueAtTime(.0001,t+dur);o.connect(q);q.connect(g);g.connect(B.in);o.start(t);o.stop(t+dur+.1)})}
function tick(c,B,t,v,hp,d){const s=c.createBufferSource(),g=c.createGain(),f=c.createBiquadFilter();s.buffer=B.noise;f.type="highpass";f.frequency.value=hp;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(f);f.connect(g);g.connect(B.in);s.start(t,Math.random()*.5,d+.05)}
function lead(c,B,k,f,t){
 if(k==="ep"){vox(c,B,f,t,"sine",.01,1.3,.2);vox(c,B,f*2,t,"triangle",.005,.45,.04)}
 else if(k==="bell"){vox(c,B,f,t,"sine",.004,2.4,.2);vox(c,B,f*2.76,t,"sine",.004,1.1,.05);vox(c,B,f*5.4,t,"sine",.003,.4,.02)}
 else if(k==="pluck"){vox(c,B,f,t,"triangle",.005,.7,.17,2600);vox(c,B,f*2,t,"sine",.004,.25,.04)}
 else if(k==="sitar"){vox(c,B,f,t,"sawtooth",.004,1.5,.07,1700);vox(c,B,f*2,t,"sine",.004,.9,.05);vox(c,B,f*1.002,t,"triangle",.004,1.2,.08,2200)}
 else{vox(c,B,f,t,"sine",.003,.55,.24);vox(c,B,f*4,t,"sine",.003,.1,.05)}}
function lmStep(c,B,T,t,n){const e=60/T.bpm/2,bar=Math.floor(n/8)%T.ch.length,pos=n%8,ch=T.ch[bar];
 if(pos===0){ch.forEach(o=>padv(c,B,mf(T.root+o),t,e*8+1.2,.05));if(T.bass)vox(c,B,mf(T.root+ch[0]-12),t,"sine",.03,e*3.6,.3)}
 if(T.bass&&pos===4)vox(c,B,mf(T.root+ch[0]-12+(bar%2?0:7)),t,"sine",.03,e*3,.22);
 if(T.drone&&pos%4===0){vox(c,B,mf(T.root-12+(pos?7:0)),t,"triangle",.02,3.2,.12,900);}
 if(Math.random()<T.p){const strong=pos%2===0,oct=12*(1+(Math.random()*2|0));const off=strong?ch[Math.random()*ch.length|0]:T.sc[Math.random()*T.sc.length|0];lead(c,B,T.lead,mf(T.root+off+oct),t+(Math.random()*.02))}
 const p=T.perc;
 if(p==="hat"&&pos%2===1)tick(c,B,t,.012,6500,.05);
 else if(p==="jingle"&&pos===0)[0,.06,.12].forEach(x=>tick(c,B,t+x,.01,7000,.12));
 else if(p==="kick"&&pos%4===0)vox(c,B,60,t,"sine",.005,.18,.22);
 else if(p==="tabla"&&(pos===0||pos===3||pos===6))vox(c,B,pos?170:110,t,"sine",.004,.22,pos?.07:.12);
 else if(p==="dhol"&&(pos===0||pos===3||pos===5))vox(c,B,pos===0?80:140,t,"sine",.004,.16,pos===0?.2:.08)}
let mvol=15;const lmVol=()=>.26*mvol/30;
function lmTick(){const c=chime.c;if(!c||!LM.on)return;const T=LMT[curTh]||LMT.general,e=60/T.bpm/2;while(LM.t<c.currentTime+1.3){lmStep(c,LM.bus,T,LM.t,LM.n);LM.t+=e;LM.n++}}
function lmStart(){if(LM.on)return;const c=ac();if(!c)return;if(!LM.bus||LM.bus.c!==c){LM.bus=lmBus(c);LM.bus.c=c}
 const g=LM.bus.master.gain,now=c.currentTime;g.cancelScheduledValues(now);g.setValueAtTime(g.value,now);g.linearRampToValueAtTime(lmVol(),now+3.5);
 LM.on=true;LM.n=0;LM.t=now+.3;clearInterval(LM.iv);LM.iv=setInterval(lmTick,200);lmTick()}
function lmStop(){if(!LM.on)return;LM.on=false;const c=chime.c;if(c&&LM.bus){const g=LM.bus.master.gain,now=c.currentTime;g.cancelScheduledValues(now);g.setValueAtTime(g.value,now);g.linearRampToValueAtTime(0,now+1.4)}clearInterval(LM.iv)}
/* real music: a YouTube video per theme (small visible player, YouTube terms). Themes without one use the generated engine above. */
const YTM={general:"1hJ4ZSvnM4g",diwali:"Uu4leJISVm8",christmas:"km-fJsiUJRU",newyear:"MIV7TQlTySU",holi:"4LEjOjwO6Tw"};
const ytVol=()=>Math.round(mvol*.4);let ytp=null,ytId="",ytWant=false,ytIv=0,ytLoad=0;
function ytFade(to,done){clearInterval(ytIv);ytIv=setInterval(()=>{if(!ytp||!ytp.getVolume){clearInterval(ytIv);return}const v=ytp.getVolume(),d=to-v;if(Math.abs(d)<=2){ytp.setVolume(to);clearInterval(ytIv);done&&done()}else ytp.setVolume(v+(d>0?2:-2))},120)}
function ytBox(){let b=document.getElementById("ytm");if(!b){b=document.createElement("div");b.id="ytm";b.innerHTML='<div id="ytm-p"></div>';document.body.append(b)}return b}
function ytOn(id){ytWant=true;const b=ytBox();b.classList.add("on");
 if(ytp&&ytId===id&&ytp.playVideo){try{ytp.playVideo();ytFade(ytVol())}catch(e){}return}
 if(ytp&&ytp.loadVideoById&&ytId!==id){ytId=id;try{ytp.setVolume(0);ytp.loadVideoById(id);ytFade(ytVol())}catch(e){}return}
 if(ytLoad){ytId=id;return}ytLoad=1;ytId=id;const first=id;
 const mk=()=>{ytp=new YT_.Player("ytm-p",{width:200,height:113,videoId:id,playerVars:{autoplay:1,controls:0,rel:0,playsinline:1,modestbranding:1},events:{onReady:e=>{e.target.setVolume(0);ytWatch();if(ytId!==first){try{e.target.loadVideoById(ytId)}catch(x){}}if(ytWant){e.target.playVideo();ytFade(ytVol())}},onStateChange:e=>{if(e.data===0&&ytWant){try{e.target.seekTo(0,true)}catch(x){}e.target.playVideo()}},onError:()=>{ytBox().classList.remove("on");ytBad=1;lmSync()}}})};
 if(window.YT&&window.YT.Player){YT_=window.YT;mk()}else{window.onYouTubeIframeAPIReady=()=>{YT_=window.YT;mk()};const s=document.createElement("script");s.src="https://www.youtube.com/iframe_api";s.onerror=()=>{ytBad=1;ytLoad=0;lmSync()};document.head.append(s)}}
let YT_=null,ytBad=0;
function ytWatch(){if(ytWd)return;ytWd=setInterval(()=>{if(!ytWant||!ytp||!ytp.getPlayerState)return;try{const s=ytp.getPlayerState();if(s===0){ytp.seekTo(0,true);ytp.playVideo()}else if(s===5||s===-1||s===2){ytp.playVideo()}}catch(e){}},4000)}
let ytWd=0;
function ytOff(){ytWant=false;const b=document.getElementById("ytm");if(!ytp||!ytp.pauseVideo){if(b)b.classList.remove("on");return}ytFade(0,()=>{if(!ytWant){try{ytp.pauseVideo()}catch(e){}if(b)b.classList.remove("on")}})}
function mvApply(){const c=chime.c;if(LM.on&&c&&LM.bus){const g=LM.bus.master.gain;g.cancelScheduledValues(c.currentTime);g.setValueAtTime(lmVol(),c.currentTime)}if(ytWant&&ytp&&ytp.setVolume){clearInterval(ytIv);try{ytp.setVolume(ytVol())}catch(e){}}}
function lmSync(){const want=host&&S.g==="lobby"&&music&&!muted,id=YTM[curTh];
 if(want&&id&&!ytBad){lmStop();ytOn(id)}else{ytOff();if(want)lmStart();else lmStop()}}

const GAMES=[["🧠","Family Trivia","trivia"],["🎬","Bollywood Trivia","bw"],["🎱","Bingo","bingo"],["🎨","Draw & Guess","draw"],["🎤","Family Face-Off","ff"],["🤔","Emoji Challenge","emoji"],["😂","Funny Answers","fun"],["🔤","Word Scramble","scr"],["♠️","Poker","poker"]];
/* the host can reorder games in Settings > Games; ids not in the saved order (new games) keep their default place after it */
const byOrder=(arr,idf)=>{const o=ADM.get().go,ox=Array.isArray(o)?o:[],ix=x=>{const i=ox.indexOf(idf(x));return i<0?1e3:i};return arr.map((x,k)=>[x,k]).sort((p,q)=>ix(p[0])-ix(q[0])||p[1]-q[1]).map(x=>x[0])};
const gameList=()=>byOrder(GAMES,g=>g[2]);
/* games that start switched off until the host turns them on in Settings > Games (stored in "gn") */
const OFFDEF=["poker","scr"];
const hiddenGames=()=>{const ad=ADM.get(),gn=Array.isArray(ad.gn)?ad.gn:[],gh=[...new Set([...(ad.gh||[]),...OFFDEF.filter(x=>!gn.includes(x))])].filter(x=>GAMES.some(g=>g[2]===x));return gh.length>=GAMES.length?[]:gh};
function landing(){
 const mob=PRE.length===4||matchMedia("(pointer:coarse)").matches||innerWidth/faK<760;
 if(SAVED&&PRE.length!==4){const nv=performance.getEntriesByType&&performance.getEntriesByType("navigation")[0];if(nv&&(nv.type==="reload"||nv.type==="back_forward"))return doJoin(SAVED.code)}
 bkVid(!document.documentElement.classList.contains("tv"));
 const n=h("input","in");n.placeholder="Your nickname";n.maxLength=14;n.autocomplete="nickname";n.value=SAVED?SAVED.n:"";
 const c=h("input","in code-in");c.placeholder="ROOM CODE";c.maxLength=4;c.autocapitalize="characters";c.autocomplete="off";c.value=PRE.toUpperCase();
 const pv=h("div","phrow");let phO="",phCut=null,phC=0,phBusy=false,phMsg="";
 const mark=()=>[...pk.children].forEach((x,j)=>x.className=j===myAv?"sel":"");
 const useBg=()=>{try{myAv=phC<0||!phCut?phO:photoUrl(phCut,BGC[phC])}catch(e){myAv=phO}showPv();mark()};
 const showPv=()=>{pv.replaceChildren();if(phBusy){pv.append(h("span","mut","\u2728 Removing the background\u2026"));return}
  if(phMsg)pv.append(h("span","mut",phMsg));if(!PH_OK(myAv))return;
  pv.append(av(myAv,64),h("div","phc",null,d=>{d.append(h("span","mut","Your photo"));if(phCut)d.append(h("div","phs",null,s=>{s.append(h("button","pho"+(phC<0?" on":""),"Original",b=>{b.onclick=()=>{phC=-1;useBg()}}));BGC.forEach((col,k)=>s.append(h("button","phd"+(phC===k?" on":""),null,b=>{b.style.background=col;b.setAttribute("aria-label","Background colour "+(k+1));b.onclick=()=>{phC=k;useBg()}})))}));d.append(btn("Remove photo",()=>{myAv=Math.random()*12|0;phO="";phCut=null;phMsg="";showPv();mark()},"btn alt small"))}))};
 const pk=h("div","avp small",null,g=>AV.forEach((_,i)=>g.append(h("button",i===myAv?"sel":"",null,b=>{b.type="button";b.setAttribute("aria-label","Avatar "+(i+1));b.append(av(i));b.onclick=()=>{myAv=i;phO="";phCut=null;phMsg="";showPv();mark()}}))));
 const fi=h("input",0,null,f=>{f.type="file";f.accept="image/*";f.hidden=true;f.onchange=async()=>{const fl=f.files&&f.files[0];f.value="";if(!fl)return;phMsg="";phCut=null;phBusy=true;showPv();
  try{const sq=await loadSq(fl,256);phO=photoUrl(sq);myAv=phO;mark();
   try{phCut=await cutOut(sq);phC=Math.random()*BGC.length|0;useBg()}catch(e){phMsg="Couldn\u2019t remove the background on this device, using your photo as is.";phBusy=false;showPv()}}
  catch(e){phMsg="Couldn\u2019t read that photo. Try another.";phBusy=false;showPv()}
  phBusy=false;showPv()}});
 const phBtn=btn("\ud83d\udcf7 Use my photo (optional)",()=>fi.click(),"btn alt small");showPv();
 const go=async()=>{myName=n.value.trim()||"Guest";const code=c.value.toLowerCase().replace(/[^a-z]/g,"");if(code.length<4){c.focus();return}doJoin(code)};
 c.onkeydown=n.onkeydown=e=>{if(e.key==="Enter")go()};
 const hostCard=h("div","tvc"+(mob?"":" pri"),null,x=>x.append(h("div","tv-bz",null,z=>{z.append(h("div","tv-scr lc",null,s=>s.append(h("h2",0,"Host on the TV"),h("p","mut","Open this on the big screen. A QR code and room code will appear for everyone to join."),btn("Start the party",startHost,"btn big sq"))),h("div","tv-bar",null,r=>r.append(h("i","tv-led"),h("span",0,"FAMILY ARCADE"))))}),h("div","tv-foot")));
 const joinCard=h("div","lc glass"+(mob?" pri":""),null,x=>{x.append(h("div","lic","📱"),h("h2",0,"Join on your phone"));
  if(SAVED&&PRE.length!==4)x.append(btn("↩ Rejoin "+SAVED.code.toUpperCase()+" as "+SAVED.n,()=>{myName=SAVED.n;myAv=avv(SAVED.a);doJoin(SAVED.code)},"btn alt small"));
  x.append(pk,phBtn,fi,pv,n,c,btn("Join the game",go,"btn big alt"))});
 const steps=h("div","steps",null,x=>[["1","Host on the TV"],["2","Scan or enter the code"],["3","Play together"]].forEach(([k,t],i)=>{if(i)x.append(h("span","arr","→"));x.append(h("div","st",null,d=>d.append(h("b",0,k),h("span",0,t))))}));
 const dock=h("div","gdock",null,x=>{x.append(h("div","mut lbl","Included party games"));x.append(h("div","gl",null,l=>GM().forEach(g=>l.append(h("span","gchip",null,c=>{c.style.setProperty("--tc",g.c);c.append(h("span","gci",null,i=>i.innerHTML='<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+g.ic+"</svg>"),h("b",0,g.n))})))))});
 /* the Join card stays hidden until someone has a room code (QR link) or taps "Joining a game?" */
 const QRJ=PRE.length===4;let showJ=QRJ||!!SAVED;const lcs=h("div","lcs"+(showJ?"":" solo")),jl=h("button","joinlnk",null,b=>{b.type="button"});
 const drawL=()=>{lcs.className="lcs"+(showJ?"":" solo");lcs.replaceChildren(...(QRJ?[joinCard]:!showJ?[hostCard]:mob?[joinCard,hostCard]:[hostCard,joinCard]));jl.hidden=showJ;jl.textContent="Joining a game? Enter your room code";jl.setAttribute("aria-label","Joining a game? Show the join form")};
 jl.onclick=()=>{showJ=true;drawL();c.focus()};drawL();
 app.className="land"+(QRJ?" qrj":"");
 app.replaceChildren(h("button","setlnk howlnk gear","📖",b=>{b.type="button";b.title="How to play";b.setAttribute("aria-label","How to play");b.onclick=()=>openHowTo(mob?"play":"host")}),QRJ?"":h("button","setlnk gear","\u2699",b=>{b.type="button";b.title="Settings";b.setAttribute("aria-label","Settings");b.onclick=openAdmin}),h("div","brandrow",null,r=>r.append(logo("l-land"),h("h1","hero","Family Arcade"))),QRJ?"":h("p","mut tagl","One screen on the TV. Everyone plays on their phone."),
  lcs,QRJ?"":jl,QRJ?"":steps,QRJ?"":dock);
 fxSync(1);if(PRE.length===4)n.focus()}
const sendJ=()=>R.emit("a",{k:"j",id:myId,n:myName,a:myAv}).catch(()=>{});

/* ---------- host logic ---------- */
async function startHost(){host=true;try{chime.c=chime.c||new(window.AudioContext||window.webkitAudioContext)();chime.c.resume();mkMute()}catch(e){}S={g:"lobby",v:0,th:"general",sel:"trivia",pl:{},code:Array.from({length:4},()=>"abcdefghjkmnpqrstuvwxyz"[Math.random()*23|0]).join("")};
 if(!await conn(S.code))return fail();R.on("a",onA);setInterval(()=>R.emit("st",S).catch(()=>{}),2000);render()}
const up=()=>{if(S.g==="lobby"||S.g==="final")wtBack();acSync();S.gs=curGS();S.v++;R.emit("st",S).catch(()=>{});render();stRefresh();if(qrEl&&qrFrom==="lobby"&&S.g!=="lobby")qrSet(false)};
/* scores earned in a game are only kept if the game finishes; leaving mid-game restores the scores from when it started */
let SBASE=null,SBANKED=true,exitAsk="",exitT;
const curGS=()=>{const o={};if(SBASE&&S.g!=="lobby"&&S.g!=="final")Object.entries(S.pl).forEach(([id,p])=>o[id]=Math.max(0,(p.s||0)-(SBASE[id]||0)));return o};
function bank(){if(!SBASE||SBANKED)return;SBANKED=true;const sc={};let any=false;Object.entries(S.pl).forEach(([id,p])=>{const d=(p.s||0)-(SBASE[id]||0);if(d>0){sc[id]=d;any=true}});if(!any)return;const m=S.g==="final"?{e:"",n:S.fgame}:gmeta();(S.hist=S.hist||[]).push({n:m.n,e:m.e||"",s:sc})}
const snap=()=>{if(SBASE&&!SBANKED&&finished())bank();SBANKED=false;SBASE={};Object.entries(S.pl).forEach(([id,p])=>SBASE[id]=p.s||0)};
const launch=f=>()=>{snap();f()};
const rollback=()=>{if(SBASE)Object.entries(S.pl).forEach(([id,p])=>p.s=SBASE[id]||0)};
const finished=()=>S.g==="final"||(S.g==="bingo"&&S.done);
const inPlay=()=>S.g==="bingo"?(S.ph==="play"&&!S.done&&S.called.length>0):S.g==="trivia"||S.g==="draw"?true:S.g==="ff"?S.ph!=="setup":S.g==="emoji"||S.g==="fun"||S.g==="scr"?S.ph!=="pick":S.g==="poker"?!!(S.pk&&S.pk.ph!=="setup"):false;
const menu=()=>{wtBack();emClr();fuClr();pkClr();scClr();if(finished())bank();else rollback();SBASE=null;exitAsk="";S.g="lobby";up()};
function exitBar(){const ask=exitAsk;
 const set=v=>{exitAsk=v;clearTimeout(exitT);if(v)exitT=setTimeout(()=>{exitAsk="";render()},8000);render()};
 const run=k=>{exitAsk="";if(k==="end"){rollback();S.done=true;S.msg="Game ended by the host. Points from this game were removed.";up()}else if(k==="finish")finish();else menu()};
 const click=k=>inPlay()?set(k):run(k);
 const xb=(t,k)=>h("button","xb",t,b=>{b.type="button";b.onclick=()=>click(k)});
 const Q={end:["End this game? Points earned in it will be removed.","Yes, end game"],menu:["Leave to the menu? Points earned in this game will be removed.","Yes, leave"],finish:["Finish the game and show the results?","Yes, finish"]};
 return h("div","xbar",null,b=>{if(ask&&Q[ask]){b.append(h("span","xq",Q[ask][0]),h("button","xy",Q[ask][1],x=>{x.type="button";x.onclick=()=>run(ask)}),h("button","xn","Keep playing",x=>{x.type="button";x.onclick=()=>set("")}))}
  else{if(S.g==="bingo"&&!S.done)b.append(xb("End game","end"));if(S.g==="draw"||((S.g==="emoji"||S.g==="fun"||S.g==="scr")&&S.ph!=="pick")||(S.g==="poker"&&S.pk&&S.pk.ph!=="setup"))b.append(xb("\ud83c\udfc1 Finish game","finish"));b.append(xb("\u2302 Back to menu","menu"))}})}
function resetScores(){const ids=Object.keys(S.pl);if(!ids.length)return;if(S.wt)Object.keys(S.wt).forEach(k=>S.wt[k].s=0);if(SBASE)Object.keys(SBASE).forEach(k=>SBASE[k]=0);S.hist=[];ids.forEach(id=>S.pl[id].s=0);up()}
/* in-app confirm dialog (replaces the browser confirm, which looks bad on TVs); works with arrow keys + OK.
   o: {icon (node), title, text, yes, no, onYes, danger} */
function askBox(o){const old=document.querySelector(".rm-ov");if(old)old.remove();
 const prev=document.activeElement,close=()=>{ov.remove();document.removeEventListener("keydown",key,true);try{prev&&prev.focus&&prev.focus()}catch(e){}};
 const key=e=>{if(e.key==="Escape"){e.preventDefault();e.stopPropagation();close()}};
 const ov=h("div","rm-ov",null,w=>{w.onclick=e=>{if(e.target===w)close()};
  w.append(h("div","rm-card glass",null,c=>{c.setAttribute("role","alertdialog");c.setAttribute("aria-modal","true");c.setAttribute("aria-label",o.title);
   c.append(h("div","rm-av",null,a=>{if(o.icon)a.append(o.icon)}),h("h3","rm-t",o.title),h("p","mut rm-s",o.text),
    h("div","rm-b",null,b=>b.append(h("button","btn alt rm-no",o.no,x=>{x.type="button";x.onclick=close}),h("button","btn rm-yes",o.yes,x=>{x.type="button";x.onclick=()=>{close();o.onYes()}}))))}))});
 document.body.appendChild(ov);document.addEventListener("keydown",key,true);const no=ov.querySelector(".rm-no");if(no)no.focus();return close}
function removePlayer(id){const p=S.pl[id];if(!p)return;
 askBox({icon:av(p.a,72),title:"Are you sure you want to remove "+p.n+"?",text:"They will leave the game and lose their score. They can rejoin with the room code.",no:"Keep "+p.n,yes:"Yes, remove",onYes:()=>doRemove(id)})}
/* a player can sit out the running game (they wait on a waiting screen and can hop back in) or leave the arcade for good */
function wtBack(){if(S.wt&&Object.keys(S.wt).length){Object.assign(S.pl,S.wt);S.wt={}}}
function wtJoin(id){const p=S.wt&&S.wt[id];if(!p)return;if(S.g==="poker")return;if(S.g!=="lobby"&&S.g!=="final"&&Object.keys(S.pl).length>=MAXP)return;delete S.wt[id];S.pl[id]=p;chime();up()}
function doRemove(id,mode){const p=S.pl[id];if(!p)return;
 const wasDrawer=S.g==="draw"&&S.ph==="d"&&S.dr===id;delete S.pl[id];if(mode==="sit")(S.wt=S.wt||{})[id]=p;else S.kk=(S.kk||[]).concat(id);
 if(A[id]){delete A[id];S.na=Object.keys(A).length;S.an=Object.keys(A)}
 if(S.g==="draw"&&S.dr===id&&!wasDrawer)S.dr="";
 if(S.g==="ff"&&S.fw===id&&(S.ph==="play"||S.ph==="steal"))ffTurn(S.ph==="play"?S.fa:S.fst);
 if(S.g==="fun")fuDrop(id);
 if(S.g==="scr")scDrop(id);
 if(S.g==="poker")pkDrop(id);
 if(S.g==="emoji"&&S.ph==="play"){S.es=(S.es||[]).filter(x=>x.id!==id);if(Object.keys(S.pl).length&&Object.keys(S.pl).every(k=>S.es.some(x=>x.id===k))){emEnd();return}}
 if(wasDrawer&&Object.keys(S.pl).length){drawRound();return}
 up()}
const PTK={},MAXP=20;
function onA(m){const d=m.data;if(!d||!d.id)return;const id=String(d.id).slice(0,12);if((S.kk||[]).includes(id))return;
 /* each phone proves who it is with a secret token; the first one seen for an id is the owner, so nobody can act as another player */
 const tk=String(d.tk||"").slice(0,40);if(tk.length<8||(PTK[id]&&PTK[id]!==tk))return;PTK[id]=tk;
 if(d.k==="ty"){if(S.pl[id])tyMark(id);return}tyClr(id);
 if(S.wt&&S.wt[id]){if(d.k==="back")wtJoin(id);else if(d.k==="lv"){delete S.wt[id];S.kk=(S.kk||[]).concat(id);up()}return}
 if(d.k==="sit"){if(S.pl[id]&&S.g!=="lobby"&&S.g!=="final")doRemove(id,"sit");return}
 if(d.k==="lv"){if(S.pl[id])doRemove(id,"leave");return}
 if(!S.pl[id]){if(Object.keys(S.pl).length>=MAXP)return;S.pl[id]={n:String(d.n||"?").slice(0,14),s:0,a:PH_OK(d.a)?d.a:((+d.a>=0&&+d.a<12)?+d.a|0:0)};chime();up()}
 if(d.k==="ans"&&S.g==="trivia"&&S.ph==="q"&&!A[id]&&d.q===S.q&&d.c>=0&&d.c<4){A[id]={c:d.c,t:Date.now()-S.t0};S.na=Object.keys(A).length;S.an=Object.keys(A);up()}
 else if(d.k==="bg"&&S.g==="bingo"&&S.ph==="play"&&!S.done)claim(id,d.card,d.mk);
 else if(d.k==="fa"&&S.g==="ff")ffAnswer(id,String(d.t||"").slice(0,40));
 else if(d.k==="eg"&&S.g==="emoji")emGuess(id,String(d.t||"").slice(0,60));
 else if(d.k==="ua"&&S.g==="fun")fuAnswer(id,String(d.t||""));
 else if(d.k==="uv"&&S.g==="fun")fuCast(id,d.o);
 else if(d.k==="sg"&&S.g==="scr")scGuess(id,String(d.t||"").slice(0,30));
 else if(d.k==="pk"&&S.g==="poker")pkOnA(id,d);
 else if(S.g==="draw"){
  if(id===S.dr&&d.k==="d"&&S.ph==="d"&&Array.isArray(d.p)&&d.p.length<200&&d.p.every(q=>Array.isArray(q)&&isFinite(q[0])&&isFinite(q[1])))paint(TVC,TS,d.p,d.n,HEXC.test(d.c)||d.c===ERASE?d.c:"#fff");
  else if(id===S.dr&&d.k==="c")wipe(TVC,TS);
  else if(d.k==="gs"&&S.ph==="d"&&id!==S.dr)guess(id,String(d.t||"").slice(0,30))
  }}
function trivia(i){S.g="trivia";S.q=i;S.ph="q";S.t0=Date.now();A={};S.na=0;S.an=[];S.qt=Q[i][0];S.op=Q[i][1];S.cr=-1;up()}
const CU=[],CUMIN=20;let CUN="Custom Trivia";
const qbank=()=>S.pk==="bw"?QB:S.pk==="cu"?CU:TH[S.th].q;
function pickQ(k){S.pk=k;S.cn=CUN;S.cat=k==="bw"?"Bollywood":"";S.nq=S.nq||20;S.g="qpick";up()}
function startTrivia(){Q=sh(qbank()).slice(0,S.nq);trivia(0)}
const NQ=[5,10,15,20,25,30,40,50];
function qpickView(){const bank=qbank().length,o=NQ.filter(n=>n<=bank);if(!o.includes(S.nq))S.nq=o[o.length-1];
 return h("div","qp",null,q=>q.append(h("div","qp-t hero","How many questions?"),h("div","mut","Pick the length of the game. About 45 seconds per question."),
  h("div","opts kb qn-g",null,g=>o.forEach(n=>g.append(h("button","opt hx qn"+(n===S.nq?" sel":""),null,b=>{b.append(h("b","ol",n),h("span",0,"~"+Math.max(1,Math.round(n*.75))+" min"));b.onclick=()=>{S.nq=n;up()}})))),
  h("div","row",null,r=>r.append(btn("▶  Start with "+S.nq+" questions",startTrivia,"btn big cta")))))}
function finish(){wtBack();emClr();fuClr();pkClr();scClr();if(S.g==="poker"&&S.pk)pkScore();S.fgs=Object.entries(S.pl).map(([id,p])=>({id,n:p.n,a:p.a,s:Math.max(0,(p.s||0)-((SBASE||{})[id]||0))})).sort((x,y)=>y.s-x.s);bank();S.fin=Object.entries(S.pl).map(([id,p])=>({id,n:p.n,a:p.a,s:p.s})).sort((x,y)=>y.s-x.s);S.fgame=gmeta().n;S.pkt=S.g==="poker"&&S.pk&&S.pk.fin?S.pk.fin:null;S.ffin=S.g==="poker"?null:S.g==="ff"&&S.fs?S.fg.map((g,i)=>({n:g.n,s:S.fs[i],c:FFC[i%FFC.length]})).sort((a,b)=>b.s-a.s):null;S.g="final";applause();up()}
const rankd=ps=>{let rk=0,pv=null;return ps.map((p,i)=>{if(p.s!==pv){rk=i+1;pv=p.s}return{...p,r:rk}})};
function finalView(){const R=rankd(S.fin||[]),G=rankd(S.fgs||[]),top=R.slice(0,3),order=[1,0,2].filter(i=>top[i]),dl=[.9,.5,.15],gm=S.fgame||"this game";
 const gpanel=()=>h("div","fgm glass",null,c=>{c.append(h("div","fgm-t","\ud83c\udfae "+gm),h("div","fgm-s","This game\u2019s standings"));
  if(!G.some(x=>x.s>0))c.append(h("div","mut","No points scored this game."));
  else G.forEach(x=>c.append(h("div","fgm-r"+(x.r===1&&x.s>0?" lead":""),null,r=>r.append(h("span","fgm-n",x.r),av(x.a,40),h("em",0,x.n),h("b",0,"+"+x.s)))))});
 const overall=()=>h("div","fcol",null,c=>{c.append(h("div","fcol-t","\ud83c\udfc6 Overall standings"),h("div","podium",null,p=>order.forEach(i=>{const x=top[i];p.append(h("div","pod pos"+(i+1),null,d=>{d.style.animationDelay=dl[i]+"s";d.append(h("div","crown",i===0?"\ud83d\udc51":""),av(x.a,i===0?120:96),h("div","pn",x.n),h("div","ps",x.s+" pts"),h("div","step",x.r))}))})));
  if(R.length>3)c.append(h("div","frest",null,l=>R.slice(3).forEach(x=>l.append(h("div","fr",null,r=>r.append(h("span",0,x.r),av(x.a,30),h("em",0,x.n),h("b",0,x.s)))))))});
 return h("div","final"+(S.pkt?" pkfin":""),null,f=>f.append(logo("l-fin"),h("div","fin-t hero","\ud83c\udfc6 Final Standings"),h("div","mut",gm),S.ffin?h("div","ffin",null,l=>S.ffin.forEach((g,i)=>l.append(h("span","ffin-i"+(i===0?" win":""),null,x=>{x.style.setProperty("--fc",g.c);x.append((i===0?"\ud83c\udfc6 ":"")+g.n+": "+g.s)})))):"",
  S.pkt?pkTable2(S.pkt):h("div","fwrap",null,w=>w.append(overall(),gpanel())),
  S.pkt?h("div","fovr",null,o=>{o.append(h("b",0,"Overall: "));R.forEach(x=>o.append(h("span",0,x.r+". "+x.n+" "+x.s)))}):"",
  btn("\u2302  Back to main page",menu,"btn big cta")))}
/* ---------- Family Face-Off ---------- */
const FFC=["#ff6b81","#4dabf7","#ffd43b","#69db7c"],ffBank=()=>FF[S.th]||FF.general,shf=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
const ffIdx=id=>(S.fg||[]).findIndex(g=>g.m.includes(id)),ffMem=gi=>S.fg[gi].m.filter(id=>S.pl[id]);
function ffClean(){(S.fg||[]).forEach(g=>g.m=g.m.filter(id=>S.pl[id]))}
function ffAuto(){const ids=shf(Object.keys(S.pl));S.fg.forEach(g=>g.m=[]);ids.forEach((id,i)=>S.fg[i%S.fg.length].m.push(id))}
function ffCycle(id){const gi=ffIdx(id);if(gi>=0)S.fg[gi].m=S.fg[gi].m.filter(x=>x!==id);const nx=gi+1;if(nx<S.fg.length)S.fg[nx].m.push(id);up()}
function ffStart(){S.g="ff";S.ph="setup";S.fm="";S.fnr=S.fnr||5;if(!S.fg||S.fg.length<2)S.fg=[{n:"Family 1",m:[]},{n:"Family 2",m:[]}];ffClean();if(!S.fg.some(g=>g.m.length))ffAuto();S.ffin=null;up()}
function ffGo(){ffClean();const as=new Set(S.fg.flatMap(g=>g.m));Object.keys(S.pl).filter(id=>!as.has(id)).forEach(id=>{S.fg.slice().sort((a,b)=>a.m.length-b.m.length)[0].m.push(id)});
 S.fg=S.fg.filter(g=>g.m.length);
 if(S.fg.length<2){S.fm="Every family needs at least one player. Add more players or shuffle.";while(S.fg.length<2)S.fg.push({n:"Family "+(S.fg.length+1),m:[]});up();return}
 S.fb=shf(ffBank()).slice(0,Math.min(S.fnr,ffBank().length));S.fs=S.fg.map(()=>0);S.fp=S.fg.map(()=>0);S.fm="";ffRound(0)}
function ffRound(i){S.fi=i;const b=S.fb[i];S.fr=b.a.map(()=>0);S.fx=0;S.fk=0;S.fa=i%S.fg.length;S.fst=-1;S.fwin=-1;S.fm="";S.ph="play";ffTurn(S.fa);up()}
function ffTurn(gi){const m=ffMem(gi);S.fw=m.length?m[S.fp[gi]%m.length]:"";S.fp[gi]++}
function ffNext(gi){for(let k=1;k<S.fg.length;k++){const j=(gi+k)%S.fg.length;if(ffMem(j).length)return j}return -1}
function ffMatch(b,t){const nm=x=>x.toLowerCase().replace(/[^a-z0-9]+/g,"");
 const sc=a=>{let best=0;[a.t,...a.al].forEach(x=>{if(nm(x)===nm(t))best=Math.max(best,4);else{best=Math.max(best,ffSim(t,x));if(!best&&ffCanon(t).neg===ffCanon(x).neg&&nearGuess(t,x))best=1}});return best};
 let bi=-1,bs=0,ri=-1,rs=0;b.a.forEach((a,i)=>{const v=sc(a);if(!v)return;if(S.fr[i]){if(v>rs){rs=v;ri=i}}else if(v>bs){bs=v;bi=i}});return bi>=0?bi:ri}
function ffEnd(gi,msg){if(gi>=0){S.fs[gi]+=S.fk;S.fwin=gi}S.fm=msg||"";S.fw="";S.ph="reveal";if(S.fk>0)applause();up()}
function ffAnswer(id,t){if(S.g!=="ff"||(S.ph!=="play"&&S.ph!=="steal")||id!==S.fw||!S.pl[id]||!t.trim())return;
 const b=S.fb[S.fi],i=ffMatch(b,t),nm=S.pl[id].n,steal=S.ph==="steal";
 if(i>=0&&S.fr[i]){S.fm="“"+t+"” is already on the board. Try another!";up();return}
 if(i>=0){S.fr[i]=1;const p=b.a[i].p;S.pl[id].s+=p;S.fk+=p;chime();
  if(steal){ffEnd(S.fst,"🔥 STEAL! "+nm+" found “"+b.a[i].t+"”. "+S.fg[S.fst].n+" take the bank of "+S.fk+"!");return}
  S.fm="✅ "+nm+": “"+b.a[i].t+"” for "+p+"!";
  if(S.fr.every(Boolean)){ffEnd(S.fa,"🎉 Board cleared! "+S.fg[S.fa].n+" win "+S.fk+" points.");return}
  ffTurn(S.fa);up();return}
 buzz();
 if(steal){ffEnd(S.fa,"❌ No steal. "+S.fg[S.fa].n+" keep the bank of "+S.fk+"!");return}
 ffStrike("❌ "+nm+": “"+t+"” is not on the board.")}
function ffStrike(msg){S.fx++;S.fm=msg||"❌ Strike!";
 if(S.fx>=3){const g=ffNext(S.fa);if(g<0){ffEnd(S.fa,S.fg[S.fa].n+" keep the bank of "+S.fk+".");return}S.fst=g;S.ph="steal";ffTurn(g);S.fm="❌❌❌ Three strikes! "+S.fg[g].n+" can steal "+S.fk+" points with one guess."}
 else ffTurn(S.fa);up()}
function ffTV(){if(S.ph==="setup")return ffSetup();
 const b=S.fb[S.fi],rv=S.ph==="reveal",gi=S.ph==="steal"?S.fst:S.fa,p=S.pl[S.fw];
 return h("div","ffplay",null,w=>{
  w.append(h("div","ffq",b.q),
   h("div","ffscore",null,r=>{S.fg.forEach((g,i)=>r.append(h("div","ffs-i"+(i===gi&&!rv?" act":"")+(rv&&i===S.fwin?" win":""),null,x=>{x.style.setProperty("--fc",FFC[i%FFC.length]);x.append(h("b","",g.n),h("span","",S.fs[i]+""))})));r.append(h("div","ffbank","Bank "+(S.fk||0)))}),
   h("div","ffx",null,x=>[0,1,2].forEach(i=>x.append(h("i",i<S.fx?"on":"","✖")))),
   h("div","ffboard",null,g=>b.a.forEach((a,i)=>g.append(h("div","ffrow"+(S.fr[i]?" hit":rv?" miss":""),null,r=>{const sh=S.fr[i]||rv;r.append(h("b","",i+1+""),h("span",sh?"ft":"ft hid",sh?a.t:""),h("em",sh?"":"hid",sh?a.p+"":""))})))),
   h("div","ffmsg",null,m=>{if(S.ph==="play"&&p)m.append(h("div","ffturn",null,t=>t.append(av(p.a,40),h("span","",p.n+" ("+S.fg[gi].n+"), name something on the board!"))));else if(S.ph==="steal"&&p)m.append(h("div","ffturn steal",null,t=>t.append(av(p.a,40),h("span","","STEAL! "+p.n+" ("+S.fg[gi].n+") has one guess."))));if(S.fm)m.append(h("div","ffnote",S.fm))}),
   h("div","row",null,r=>{if(rv)r.append(btn(S.fi+1<S.fb.length?"Next round":"Finish game",()=>S.fi+1<S.fb.length?ffRound(S.fi+1):finish()));else r.append(btn("✖ Strike / skip turn",()=>ffStrike("⏭ "+(p?p.n:"Turn")+" skipped.")),btn("End round",()=>ffEnd(S.fa,"Round ended. "+S.fg[S.fa].n+" take "+S.fk+".")))}))})}
function ffSetup(){const un=Object.keys(S.pl).filter(id=>ffIdx(id)<0),avail=ffBank().length,opts=[3,5,8].filter(n=>n<=avail);if(!opts.includes(S.fnr))S.fnr=opts[opts.length-1]||avail;
 const chip=(id,c)=>h("button","ffchip",null,b=>{b.type="button";b.style.setProperty("--fc",c);b.title="Tap to move to the next family";b.append(av(S.pl[id].a,28),h("span","",S.pl[id].n));b.onclick=()=>ffCycle(id)});
 return h("div","ffsetup",null,w=>w.append(h("p","mut","Make your family groups. Families take turns naming the top survey answers; three strikes lets the other family steal. Boards are survey-style estimates, just for fun."),
  h("div","ffgroups",null,g=>{S.fg.forEach((f,i)=>g.append(h("div","ffg",null,c=>{c.style.setProperty("--fc",FFC[i%FFC.length]);const inp=h("input","in ffname");inp.value=f.n;inp.maxLength=16;inp.setAttribute("aria-label","Family name");inp.onchange=()=>{f.n=inp.value.trim()||"Family "+(i+1);up()};c.append(inp,h("div","ffmem",null,m=>{ffMem(i).forEach(id=>m.append(chip(id,FFC[i%FFC.length])));if(!ffMem(i).length)m.append(h("span","mut","No players yet"))}))})));
   if(un.length)g.append(h("div","ffg none",null,c=>c.append(h("b","","Not in a family yet"),h("div","ffmem",null,m=>un.forEach(id=>m.append(chip(id,"#9aa3b2")))))))}),
  h("div","ffbtns",null,r=>{r.append(h("span","mut","Tap a player to move them to the next family."),btn("🔀 Shuffle families",()=>{ffAuto();up()},"btn alt small"));if(S.fg.length<4)r.append(btn("➕ Add a family",()=>{S.fg.push({n:"Family "+(S.fg.length+1),m:[]});up()},"btn alt small"));if(S.fg.length>2)r.append(btn("➖ Remove last family",()=>{S.fg.pop();up()},"btn alt small"))}),
  h("div","ffbtns",null,r=>{r.append(h("span","mut","Rounds:"));opts.forEach(n=>r.append(btn(n+"",()=>{S.fnr=n;up()},"btn small"+(S.fnr===n?"":" alt"))))}),
  S.fm?h("p","bad",S.fm):"",
  btn("Start Family Face-Off",ffGo,"btn big cta")))}
let ffSent=-1;const FI=h("input","in");FI.placeholder="Type your answer";FI.maxLength=40;
const ffSend=()=>{const t=FI.value.trim();if(!t||ffSent===S.v)return;ffSent=S.v;R.emit("a",{k:"fa",id:myId,n:myName,t}).catch(()=>{});FI.value="";lastSig="";render()};
FI.onkeydown=e=>{if(e.key==="Enter")ffSend()};
function ffPhone(){const gi=ffIdx(myId),fam=gi>=0?S.fg[gi].n:"";
 if(S.ph==="setup")return h("div","",null,w=>w.append(h("h3","","The host is making the families"),h("p","mut",gi>=0?"You’re in "+fam+". Get ready!":"Watch the TV to see your family.")));
 const b=S.fb[S.fi],p=S.pl[S.fw],mine=S.fw===myId&&(S.ph==="play"||S.ph==="steal");
 return h("div","",null,w=>{w.append(h("h3","",b.q),h("p","mut",(fam?"You’re in "+fam+". ":"")+"Strikes: "+"✖".repeat(S.fx||0)+"○".repeat(3-(S.fx||0))+" · Bank: "+(S.fk||0)));
  const shown=b.a.map((a,i)=>S.fr[i]?a.t+" ("+a.p+")":null).filter(Boolean);if(shown.length)w.append(h("p","ffph",shown.join(" · ")));
  if(mine){if(ffSent===S.v)w.append(h("p","mut","Answer sent…"));else w.append(h("p","",S.ph==="steal"?"🔥 Steal! One guess to take the bank.":"🎤 Your turn!"),FI,btn("Submit answer",ffSend,"btn big"))}
  else if(S.ph==="reveal")w.append(h("p","mut",S.fm||"Round over. Watch the TV."));
  else{w.append(h("p","mut",p?(p.n+"’s turn"+(ffIdx(S.fw)>=0?" ("+S.fg[ffIdx(S.fw)].n+")":"")+". Cheer them on!"):"Watch the TV."));if(S.fm)w.append(h("p","mut",S.fm))}})}

/* ---------- Emoji Challenge ---------- */
const EMC={M:"🎬",S:"🎵",P:"⭐"},EML={general:{M:"Hollywood Movie",S:"English Song",P:"Famous Personality"},christmas:{M:"Christmas Movie",S:"Christmas Song",P:"Christmas Character"},newyear:{M:"Hollywood Movie",S:"English Song",P:"New Year Character"},diwali:{M:"Bollywood Movie",S:"Bollywood Song",P:"Indian Personality"},holi:{M:"Bollywood Movie",S:"Bollywood Song",P:"Holi Story Character"}},emLab=b=>EMC[b.c]+" "+(b.l||(EML[S.th]||EML.general)[b.c]),EMT=30,EMH=[10,20],EMP=[150,100,60];
let emT=[],emLast={},emAK="",emPK="";const emClr=()=>{emT.forEach(clearTimeout);emT=[]};
const emBank=()=>EM[S.th]||EM.general;
function emStart(){S.g="emoji";S.ph="pick";S.eb=null;S.es=[];S.ex={};const n=emBank().length,o=[5,8,10,15,20].filter(x=>x<=n);if(!o.includes(S.enr))S.enr=o.includes(10)?10:o[o.length-1];up()}
function emGo(){S.eb=shf(emBank()).slice(0,S.enr);emRound(0)}
function emRound(i){emClr();emLast={};emAK="";S.ei=i;S.ph="play";S.eh=0;S.ew=0;S.es=[];S.ex={};S.et0=Date.now();
 emT=[setTimeout(()=>{if(S.g==="emoji"&&S.ph==="play"&&S.ei===i){S.eh=1;up()}},EMH[0]*1000),setTimeout(()=>{if(S.g==="emoji"&&S.ph==="play"&&S.ei===i){S.eh=2;up()}},EMH[1]*1000),setTimeout(()=>{if(S.g!=="emoji"||S.ph!=="play"||S.ei!==i)return;if((S.es||[]).length)emEnd();else{S.ew=1;up()}},EMT*1000)];up()}
function emEnd(){if(S.g!=="emoji"||S.ph!=="play")return;emClr();S.ph="reveal";up()}
const emNext=()=>S.ei+1<S.eb.length?emRound(S.ei+1):finish();
const emNorm=x=>x.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/&/g," and ").replace(/[^a-z0-9]+/g," ").trim().replace(/^(the|a|an) /,"");
/* 2 = correct, 1 = close (not a point), 0 = wrong */
function emJudge(b,t){const g=emNorm(t).replace(/ /g,"");if(!g)return 0;let near=false;
 for(const a of b.a){const w=emNorm(a).replace(/ /g,"");if(g===w||lev(g,w)<=tolOf(w))return 2;if(nearGuess(t,a))near=true}return near?1:0}
function emGuess(id,t){if(S.g!=="emoji"||S.ph!=="play"||!S.pl[id]||!t.trim())return;S.es=S.es||[];S.ex=S.ex||{};if(S.es.some(x=>x.id===id))return;
 const now=Date.now();if(now-(emLast[id]||0)<600)return;emLast[id]=now;
 const r=emJudge(S.eb[S.ei],t),q=(S.ex[id]?S.ex[id].q:0)+1;
 if(r===2){const p=EMP[S.eh]+(S.es.length?0:25);S.pl[id].s+=p;S.es.push({id,p});S.ex[id]={q,m:"ok"};chime();
  if(S.ew&&S.es.length===1){const i=S.ei;S.ew=2;emT.push(setTimeout(()=>{if(S.g==="emoji"&&S.ph==="play"&&S.ei===i)emEnd()},12000))}
  if(Object.keys(S.pl).every(k=>S.es.some(x=>x.id===k))){emEnd();return}up();return}
 S.ex[id]={q,m:r===1?"close":"no"};if(r!==1)buzz();up()}
const emPat=(a,lv)=>a.split(" ").map(w=>[...w].map((c,i)=>/[A-Za-z0-9]/.test(c)?(lv>=2&&i===0?c.toUpperCase():"_"):c).join("\u00a0")).join("   ");
const emPatEl=(a,lv)=>h("div","em-pat",null,e=>{e.style.setProperty("--emL",a.length);a.split(" ").forEach(w=>e.append(h("span","em-w",[...w].map((c,i)=>/[A-Za-z0-9]/.test(c)?(lv>=2&&i===0?c.toUpperCase():"_"):c).join("\u00a0"))))});
function emPick(){const n=emBank().length,o=[5,8,10,15,20].filter(x=>x<=n);if(!o.includes(S.enr))S.enr=o.includes(10)?10:o[o.length-1];
 return h("div","qp",null,q=>q.append(h("div","qp-t hero","How many rounds?"),h("div","mut","Decode the emojis: movies, songs and famous people. About 45 seconds per round."),
  h("div","opts kb qn-g",null,g=>o.forEach(n=>g.append(h("button","opt hx qn"+(n===S.enr?" sel":""),null,b=>{b.append(h("b","ol",n),h("span",0,"~"+Math.max(1,Math.round(n*.75))+" min"));b.onclick=()=>{S.enr=n;up()}})))),
  h("div","row",null,r=>r.append(btn("▶  Start with "+S.enr+" rounds",emGo,"btn big cta")))))}
function emTV(){const b=S.eb[S.ei],rv=S.ph==="reveal",ans=b.a[0],el=rv?0:Math.max(0,Date.now()-S.et0),sv=S.es||[];
 return h("div","emv",null,w=>{
  const pop=emAK!==S.ei+"";emAK=S.ei+"";w.append(h("div","em-cat "+b.c,emLab(b)),h("div","em-big"+(pop?" pop":""),b.e),
   rv?h("div","em-ans",null,a=>a.append("It was ",h("b","",ans))):emPatEl(ans,S.eh),
   !rv&&S.eh>=1&&b.h?h("div","em-hint","💡 "+b.h):"",
   !rv&&!S.ew?h("div","tmr emt",null,t=>t.append(h("i",0,null,i=>i.style.animationDelay="-"+el+"ms"))):"",
   !rv&&S.ew===1?h("div","mut em-open","No time limit now. Keep guessing! The answer stays hidden until someone gets it or you reveal it."):"",
   !rv&&S.ew===2?h("div","mut em-open","Someone got it! Last chance for everyone else…"):"",
   h("div","ans-strip",null,d=>Object.keys(S.pl).forEach(id=>{const p=S.pl[id],s=sv.find(x=>x.id===id);d.append(h("span","ans-chip"+(s?" ok":""),null,c=>c.append(av(p.a,28),h("b",0,p.n),h("i",0,s?"+"+s.p:"…"))))})),
   h("div","mut",rv?(sv.length?sv.length+" of "+Object.keys(S.pl).length+" got it. Fast guesses earn more points.":"Nobody got it this time."):sv.length+" of "+Object.keys(S.pl).length+" solved · fewer hints means more points"),
   h("div","row",null,r=>r.append(rv?btn(S.ei+1<S.eb.length?"Next round":"Finish game",emNext):btn("Reveal now",emEnd))))})}
const EI=h("input","in");EI.placeholder="Type the answer";EI.maxLength=60;EI.autocomplete="off";
const emSend=()=>{const t=EI.value.trim();if(!t)return;R.emit("a",{k:"eg",id:myId,n:myName,t}).catch(()=>{});EI.value=""};
EI.onkeydown=e=>{if(e.key==="Enter")emSend()};
function emPhone(){if(S.ph==="pick"||!S.eb)return h("div","",null,w=>w.append(h("h3","","The host is choosing how many rounds"),h("p","mut","Get ready to decode some emojis!")));
 const b=S.eb[S.ei],rv=S.ph==="reveal",me=(S.es||[]).find(x=>x.id===myId),ex=S.ex&&S.ex[myId];
 return h("div","emph",null,w=>{const pop=emPK!==S.ei+"";emPK=S.ei+"";w.append(h("div","em-cat "+b.c,emLab(b)),h("div","em-big sm"+(pop?" pop":""),b.e));
  if(rv)w.append(h("p","win","It was “"+b.a[0]+"”"),h("p","mut",me?"You got it! +"+me.p+" pts":"Nobody can win them all. Next one!"));
  else{w.append(emPatEl(b.a[0],S.eh));if(S.eh>=1&&b.h)w.append(h("p","mut","💡 "+b.h));if(S.ew===1)w.append(h("p","mut","No time limit now. Keep trying!"));
   if(me)w.append(h("p","win","✅ Correct! +"+me.p),h("p","mut","Waiting for the others…"));
   else{if(ex&&ex.m==="close")w.append(h("p","bad","So close! Try again."));else if(ex&&ex.m==="no")w.append(h("p","bad","Not it. Try again."));w.append(EI,btn("Answer",emSend,"btn big"));if(ex)setTimeout(()=>{try{EI.focus()}catch(e){}},40)}}})}

/* ---------- Funny Answers ---------- */
/* Who wrote what lives only here on the host (never in S), so phones cannot see authors until the reveal. */
const FUW=75,FUV=40,FUPT=100,FUMIN=3;
let fuT=[],FA={},FV={},FO=[],fuMyAns={r:-1,t:""};
const fuClr=()=>{fuT.forEach(clearTimeout);fuT=[]};
const fuBank=()=>FQ[S.th]||FQ.general,fuN=()=>Object.keys(S.pl).length;
const fuNeed=()=>Object.keys(S.pl).filter(id=>FO.some((o,k)=>o&&o!==id&&!(S.uh||[]).includes(k)));
const fuDone=()=>(S.uan||[]).includes(myId);
function fuStart(){S.g="fun";S.ph="pick";S.ub=null;FA={};FV={};FO=[];const n=fuBank().length,o=[3,5,8,10].filter(x=>x<=n);if(!o.includes(S.unr))S.unr=o.includes(5)?5:o[o.length-1];up()}
function fuGo(){if(fuN()<FUMIN)return;S.ub=shf(fuBank()).slice(0,S.unr);fuRound(0)}
function fuRound(i){fuClr();FA={};FV={};FO=[];S.ui=i;S.ph="write";S.uan=[];S.uo=[];S.uvd=[];S.uh=[];S.ur=[];S.umsg="";S.ut0=Date.now();S.utl=FUW;
 fuT=[setTimeout(()=>{if(S.g==="fun"&&S.ph==="write"&&S.ui===i)fuVote()},FUW*1000)];up()}
function fuAnswer(id,t){if(S.g!=="fun"||S.ph!=="write"||!S.pl[id])return;t=t.replace(/\s+/g," ").trim().slice(0,90);if(!t||FA[id]!==undefined)return;FA[id]=t;S.uan=Object.keys(FA);chime();
 if(Object.keys(S.pl).every(k=>FA[k]!==undefined))fuVote();else up()}
function fuVote(){if(S.g!=="fun"||S.ph!=="write")return;fuClr();const ids=Object.keys(FA).filter(id=>S.pl[id]),i=S.ui;
 if(ids.length<2){S.ph="reveal";S.ur=[];S.umsg=ids.length?"Only one answer came in, so there is nothing to vote on.":"Nobody answered this time.";up();return}
 FO=shf(ids);S.uo=FO.map((id,k)=>({k,t:FA[id]}));FV={};S.uvd=[];S.uh=[];S.ph="vote";S.ut0=Date.now();S.utl=FUV;
 fuT=[setTimeout(()=>{if(S.g==="fun"&&S.ph==="vote"&&S.ui===i)fuReveal()},FUV*1000)];up()}
function fuCast(id,k){if(S.g!=="fun"||S.ph!=="vote"||!S.pl[id]||FV[id]!==undefined)return;k=+k;if(!(k>=0&&k<FO.length)||FO[k]===id||(S.uh||[]).includes(k))return;FV[id]=k;S.uvd=Object.keys(FV);chime();
 const nd=fuNeed();if(nd.length&&nd.every(x=>FV[x]!==undefined))fuReveal();else up()}
function fuHide(k){if(S.g!=="fun"||S.ph!=="vote")return;(S.uh=S.uh||[]).push(k);S.uo=S.uo.filter(x=>x.k!==k);Object.keys(FV).forEach(id=>{if(FV[id]===k)delete FV[id]});S.uvd=Object.keys(FV);
 if(S.uo.length<2){fuReveal();return}const nd=fuNeed();if(nd.length&&nd.every(x=>FV[x]!==undefined))fuReveal();else up()}
function fuReveal(){if(S.g!=="fun"||S.ph!=="vote")return;fuClr();const cnt={};Object.values(FV).forEach(k=>cnt[k]=(cnt[k]||0)+1);
 const voters=Math.max(0,fuN()-1);
 S.ur=FO.map((id,k)=>({k,id,t:FA[id],v:cnt[k]||0,p:0})).filter(r=>!(S.uh||[]).includes(r.k)).map(r=>{r.p=r.v*FUPT+(r.v>=2&&r.v===voters?FUPT:0);if(S.pl[r.id])S.pl[r.id].s+=r.p;return r}).sort((a,b)=>b.v-a.v);
 S.umsg="";S.ph="reveal";if(S.ur.length&&S.ur[0].v>0)applause();up()}
function fuDrop(id){delete FA[id];delete FV[id];S.uan=Object.keys(FA);S.uvd=Object.keys(FV);
 if(S.ph==="write"&&fuN()&&Object.keys(S.pl).every(k=>FA[k]!==undefined))fuVote();
 else if(S.ph==="vote"){const nd=fuNeed();if(nd.length&&nd.every(x=>FV[x]!==undefined))fuReveal()}}
const fuNext=()=>S.ui+1<S.ub.length?fuRound(S.ui+1):finish();
const fuWho=id=>S.pl[id]||{n:"Someone",a:0};
function fuPick(){const n=fuBank().length,o=[3,5,8,10].filter(x=>x<=n);if(!o.includes(S.unr))S.unr=o.includes(5)?5:o[o.length-1];const few=fuN()<FUMIN;
 return h("div","qp",null,q=>q.append(h("div","qp-t hero","How many rounds?"),h("div","mut","Everyone answers the same question on their phone, then votes for the funniest answer. About 2 to 3 minutes per round."),
  h("div","opts kb qn-g",null,g=>o.forEach(n=>g.append(h("button","opt hx qn"+(n===S.unr?" sel":""),null,b=>{b.append(h("b","ol",n),h("span",0,"~"+Math.max(2,Math.round(n*2.5))+" min"));b.onclick=()=>{S.unr=n;up()}})))),
  few?h("p","bad","Funny Answers needs at least "+FUMIN+" players so everyone has someone to vote for."):"",
  h("div","row",null,r=>{const sb=btn("▶  Start with "+S.unr+" rounds",fuGo,"btn big cta");sb.disabled=few;r.append(sb)}))) }
function fuTV(){const rv=S.ph==="reveal",wr=S.ph==="write",pr=S.ub[S.ui],el=rv?0:Math.max(0,Date.now()-S.ut0),pl=Object.keys(S.pl);
 const bar=()=>h("div","tmr fut",null,t=>t.append(h("i",0,null,i=>{i.style.animationDuration=S.utl+"s";i.style.animationDelay="-"+el+"ms"})));
 return h("div","fuv",null,w=>{w.append(h("div","fu-q",pr));
  if(wr){w.append(bar(),h("div","ans-strip",null,d=>pl.forEach(id=>{const p=S.pl[id],ok=(S.uan||[]).includes(id);d.append(h("span","ans-chip"+(ok?" ok":""),null,c=>c.append(av(p.a,28),h("b",0,p.n),h("i",0,ok?"✓":"…"))))})),
   h("div","mut",(S.uan||[]).length+" of "+pl.length+" answered. Write the funniest thing you can think of!"),h("div","row",null,r=>{const sb=btn("Start voting now",fuVote,"btn");sb.disabled=(S.uan||[]).length<2;r.append(sb)}))}
  else if(S.ph==="vote"){w.append(bar(),h("div","fu-opts",null,g=>S.uo.forEach((o,i)=>g.append(h("div","fu-o",null,d=>d.append(h("b","fu-l","ABCDEFGH"[i]||i+1),h("span","fu-t",o.t),h("button","fu-x","✕",x=>{x.type="button";x.title="Hide this answer";x.setAttribute("aria-label","Hide this answer");x.onclick=()=>fuHide(o.k)})))))),
   h("div","ans-strip",null,d=>pl.forEach(id=>{const p=S.pl[id],ok=(S.uvd||[]).includes(id);d.append(h("span","ans-chip"+(ok?" ok":""),null,c=>c.append(av(p.a,28),h("b",0,p.n),h("i",0,ok?"✓":"…"))))})),
   h("div","mut","Vote for your favourite on your phone. You can’t vote for your own."),h("div","row",null,r=>r.append(btn("Show results",fuReveal))))}
  else{if(S.umsg)w.append(h("div","mut",S.umsg));
   w.append(h("div","fu-res",null,l=>S.ur.forEach((r,i)=>{const p=fuWho(r.id);l.append(h("div","fu-r"+(i===0&&r.v>0?" win":""),null,d=>{d.append(h("span","fu-t",r.t),h("span","fu-by",null,b=>b.append(av(p.a,30),h("em",0,p.n))),h("span","fu-v",(r.v?"★".repeat(Math.min(r.v,12)):"–")+"  "+(r.v+(r.v===1?" vote":" votes"))),h("b","fu-p","+"+r.p))}))})),
   h("div","row",null,r=>r.append(btn(S.ui+1<S.ub.length?"Next round":"Finish game",fuNext))))}})}
const FUI=h("input","in");FUI.placeholder="Type your funniest answer";FUI.maxLength=90;FUI.autocomplete="off";
const fuSend=()=>{const t=FUI.value.trim();if(!t||fuDone())return;fuMyAns={r:S.ui,t};R.emit("a",{k:"ua",id:myId,n:myName,t}).catch(()=>{});FUI.value="";lastSig="";render()};
FUI.onkeydown=e=>{if(e.key==="Enter")fuSend()};
function fuPhone(){if(S.ph==="pick"||!S.ub)return h("div","",null,w=>w.append(h("h3","","The host is choosing how many rounds"),h("p","mut","Get your funniest brain ready!")));
 const pr=S.ub[S.ui],done=fuDone();
 return h("div","fuph",null,w=>{w.append(h("h3","fu-pq",pr));
  if(S.ph==="write"){if(done)w.append(h("p","win","✅ Answer sent"),h("p","mut","Waiting for the others… ("+(S.uan||[]).length+" in)"));else w.append(FUI,btn("Send answer",fuSend,"btn big"),h("p","mut","Everyone sees answers without names. Keep it fun and family-friendly!"))}
  else if(S.ph==="vote"){const mine=(fuMyAns.r===S.ui?fuMyAns.t:"").toLowerCase(),voted=(S.uvd||[]).includes(myId);
   if(voted)w.append(h("p","win","✅ Vote locked in"),h("p","mut","Waiting for the others…"));
   else{w.append(h("p","mut","Tap the funniest answer. You can’t vote for your own."));S.uo.filter(o=>!mine||o.t.toLowerCase()!==mine).forEach(o=>w.append(btn(o.t,()=>{R.emit("a",{k:"uv",id:myId,n:myName,o:o.k}).catch(()=>{})},"opt fu-pick")))}}
  else{const my=S.ur.find(r=>r.id===myId),top=S.ur[0];if(S.umsg)w.append(h("p","mut",S.umsg));
   if(top&&top.v>0)w.append(h("p","win","🏆 Funniest: “"+top.t+"” by "+fuWho(top.id).n));
   w.append(h("p","mut",my?"Your answer got "+my.v+(my.v===1?" vote":" votes")+" (+"+my.p+" pts)":"You didn’t get an answer in this time."))}})}

function reveal(){const c=Q[S.q][2];S.cr=c;for(const id in A)if(A[id].c===c&&S.pl[id])S.pl[id].s+=100+Math.max(0,Math.round(100*(1-A[id].t/20000)));S.ph="r";up()}
const rowm=r=>[0,1,2,3,4].map(c=>r*5+c);
const PT=[{id:"c4",n:"Four Corners",m:[0,4,20,24],pts:150},{id:"e5",n:"Early 5",m:[2,6,12,16,22],pts:100},{id:"top",n:"Top Horizontal Line",m:rowm(0),pts:200},{id:"mid",n:"Middle Horizontal Line",m:rowm(2),pts:200},{id:"bot",n:"Bottom Horizontal Line",m:rowm(4),pts:200},{id:"f1",n:"First Full House",m:null,r:"1st",pts:500},{id:"f2",n:"Second Full House",m:null,r:"2nd",pts:300},{id:"f3",n:"Third Full House",m:null,r:"3rd",pts:200}];
function bingo(){S.g="bingo";S.ph="pick";S.cm=S.cm||"manual";S.ci=S.ci||5;S.ap=false;if(!S.pat||!S.pat.length)S.pat=["f1"];S.called=[];S.last=0;S.done=false;S.wn={};S.wi={};S.wc={};S.fh=[];S.msg="";S.bg=(S.bg||0)+1;up()}
function togglePat(id){S.pat=PT.map(x=>x.id).filter(x=>x===id?!S.pat.includes(x):S.pat.includes(x));up()}
function startBingo(){if(!S.pat.length)return;S.ap=false;S.ph="play";S.called=[];S.last=0;S.done=false;S.wn={};S.wi={};S.wc={};S.fh=[];S.msg="";up()}
/* number calling: Manual (host presses Draw a number) or Auto (a number every 3, 5, 7 or 9 seconds, can be paused) */
let acT=0,acK="";
function acSync(){const on=S.g==="bingo"&&S.ph==="play"&&S.cm==="auto"&&!S.ap&&!S.done&&S.called&&S.called.length<75;
 if(!on){clearTimeout(acT);acT=0;acK="";return}
 const k=S.called.length+":"+S.ci;if(acT&&acK===k)return;clearTimeout(acT);acK=k;acT=setTimeout(()=>{acT=0;acK="";drawNum()},(S.ci||5)*1000)}
function setCm(m){S.cm=m;S.ap=false;up()}
function setCi(n){S.ci=n;up()}
function togAp(){S.ap=!S.ap;up()}
function drawNum(){const left=[];for(let i=1;i<=75;i++)if(!S.called.includes(i))left.push(i);if(!left.length||S.done)return;S.last=left[Math.random()*left.length|0];S.called.push(S.last);S.msg="";say(S.last);up()}
function claim(id,c,m){const ms=new Set(Array.isArray(m)?m.filter(i=>Number.isInteger(i)&&i>=0&&i<25):[]);const ok=Array.isArray(c)&&c.length===25&&new Set(c).size===25&&c.every((n,i)=>i===12?n===0:Number.isInteger(n)&&n>(i%5)*15&&n<=(i%5)*15+15);
 if(!ok||!S.pl[id])return;const cnt=S.called.length,cs=new Set(S.called),mk=i=>i===12||(ms.has(i)&&cs.has(c[i])),all=m=>m.every(mk),won=[],wonIds=[];
 const award=pid=>{const x=PT.find(q=>q.id===pid);wonIds.push(pid);(S.wi[pid]=S.wi[pid]||[]).push(id);S.wn[pid]=(S.wn[pid]||[]).concat(S.pl[id].n);S.wc[pid]=cnt;S.pl[id].s+=x.pts;won.push(x.n)};
 const open=pid=>S.pat.includes(pid)&&!(S.wi[pid]||[]).includes(id)&&(!(S.wi[pid]||[]).length||S.wc[pid]===cnt);
 if(open("e5")&&c.filter((n,i)=>i!==12&&ms.has(i)&&cs.has(n)).length>=5)award("e5");
 PT.filter(x=>x.m&&x.id!=="e5").forEach(x=>{if(open(x.id)&&all(x.m))award(x.id)});
 if(all(c.map((_,i)=>i))){let g=S.fh.find(x=>x.ids.includes(id));if(!g){g=S.fh.find(x=>x.c===cnt);if(!g){g={c:cnt,ids:[]};S.fh.push(g)}g.ids.push(id)}const pid="f"+(S.fh.indexOf(g)+1);if(pid.length===2&&+pid[1]<=3&&open(pid))award(pid)}
 const cells=new Set();wonIds.forEach(pid=>{if(pid==="e5")c.forEach((n,i)=>{if(i!==12&&ms.has(i)&&cs.has(n)&&cells.size<5+(cells.has(12)?1:0))cells.add(i)});else{const x=PT.find(q=>q.id===pid);(x&&x.m?x.m:c.map((_,i)=>i)).forEach(i=>cells.add(i))}});
 S.br={id,seq:(S.bs=(S.bs||0)+1),ok:won.length>0,cells:[...cells].filter(i=>i!==12)};
 if(won.length){applause();winPop(S.pl[id],wonIds);S.msg="🎉 "+S.pl[id].n+" won "+won.join(" + ")+"!";if(S.pat.every(q=>(S.wi[q]||[]).length)){S.done=true;S.msg+=" All patterns won. Game over!"}}
 else{buzz();S.msg=S.pl[id].n+" shouted BINGO but has no new pattern (or hasn\u2019t marked every called number)!"}up()}
const usedW={};
function pickWord(){const k=curTh||"general";let u=usedW[k]=usedW[k]||[];let L=W.filter(x=>!u.includes(x));if(!L.length){u=usedW[k]=[];L=W}const w=L[Math.random()*L.length|0];u.push(w);return w}
/* reference picture from Wikipedia (loaded live in the browser) */
const IMGP={};
const WAPI="https://en.wikipedia.org/w/api.php?action=query&format=json&origin=*&prop=pageimages|pageprops&ppprop=disambiguation&piprop=thumbnail&pithumbsize=700&";
const wpPages=j=>Object.values((j.query&&j.query.pages)||{}).filter(x=>!(x.pageprops&&"disambiguation" in x.pageprops));
const wpTok=x=>x.toLowerCase().split(/[^a-z0-9]+/).filter(t=>t.length>2&&!STOPW.has(t)).map(t=>t.replace(/(es|s)$/,""));
function refUrl(word){if(IMGP[word])return IMGP[word];const q=(typeof WQ!=="undefined"&&WQ[word])||word;
 /* 1) the article whose title IS the word (redirects followed): most reliable. 2) search, but only accept a result whose title contains the word, so a loosely related page is never shown */
 return IMGP[word]=fetch(WAPI+"redirects=1&titles="+encodeURIComponent(q)).then(r=>r.json()).then(j=>{const p=wpPages(j).find(x=>x.thumbnail&&x.thumbnail.source);if(p)return p.thumbnail.source;
  return fetch(WAPI+"generator=search&gsrnamespace=0&gsrlimit=8&gsrsearch="+encodeURIComponent(q+" -disambiguation")).then(r=>r.json()).then(j=>{const k=wpTok(q),p=wpPages(j).sort((a,b)=>a.index-b.index).find(x=>x.thumbnail&&x.thumbnail.source&&k.length&&k.every(t=>wpTok(x.title).includes(t)));return p?p.thumbnail.source:""})}).catch(()=>"")}
function prefetchRef(w){refUrl(w)}
function refPic(word){return h("div","refpic",null,d=>{const msg=h("span","mut","Loading picture…");d.append(msg);refUrl(word).then(u=>{if(!u){msg.textContent="No picture found for “"+word+"”";return}const im=h("img");im.alt=word;im.onload=()=>msg.remove();im.onerror=()=>{im.remove();msg.textContent="No picture found for “"+word+"”"};im.src=u;d.append(im)})})}
function drawRound(){const ids=Object.keys(S.pl);if(!ids.length)return;S.dr=ids[(ids.indexOf(S.dr)+1)%ids.length];S.w=pickWord();prefetchRef(S.w);S.g="draw";S.ph="d";S.gl=[];S.gd=[];S.by="";S.fd=0;S.rd=(S.rd||0)+1;wipe(TVC,TS);up()}
const STOPW=new Set(["the","a","an","of","and","in","on","to","with"]);
function lev(a,b){if(a===b)return 0;const m=a.length,n=b.length;if(!m||!n)return Math.max(m,n);let p=Array.from({length:n+1},(_,k)=>k);for(let x=1;x<=m;x++){const c=[x];for(let y=1;y<=n;y++)c[y]=Math.min(p[y]+1,c[y-1]+1,p[y-1]+(a[x-1]===b[y-1]?0:1));p=c}return p[n]}
const tolOf=w=>w.length>=8?2:w.length>=5?1:0;
/* a guess counts if it matches the answer, names part of it ("Santa" for "Santa Claus"), contains it, or has a small typo */
function nearGuess(g,w){const norm=x=>x.toLowerCase().replace(/[^a-z0-9]+/g," ").trim(),gw=norm(g),ww=norm(w);if(!gw||!ww)return false;
 const gj=gw.replace(/ /g,""),wj=ww.replace(/ /g,"");if(gj===wj)return true;if(wj.length>=3&&gj.includes(wj))return true;if(lev(gj,wj)<=tolOf(wj))return true;
 const key=ww.split(" ").filter(x=>x.length>2&&!STOPW.has(x)),gs=gw.split(" ").filter(x=>!STOPW.has(x));
 return !!key.length&&!!gs.length&&gs.every(x=>x.length>=3&&key.some(k=>lev(x,k)<=tolOf(k)))}
function guess(id,t){if(!S.pl[id])return;S.gd=S.gd||[];if(S.gd.includes(id))return;S.gd.push(id);
 S.gl=[...S.gl.slice(-4),{n:S.pl[id].n,t}];
 if(nearGuess(t,S.w)){S.pl[id].s+=100;if(S.pl[S.dr])S.pl[S.dr].s+=50;S.ph="r";S.by=S.pl[id].n}
 else if(Object.keys(S.pl).filter(k=>k!==S.dr).every(k=>S.gd.includes(k))){S.ph="r";S.by="";S.fd=1}
 up()}

/* ---------- views ---------- */
function render(){if(S.g==="bingo")clWarm();bkVid(false);theme(S.th);lmSync();fxSync();document.documentElement.dataset.bk=(S.g==="trivia"||S.g==="qpick"||S.g==="final")&&S.cat==="Bollywood"?"bw":"";bkRefresh();app.style.maxWidth=host&&(S.g==="bingo"||S.g==="poker")?"none":"";const showSel=host&&S.g==="lobby";const inGame=host&&S.g!=="lobby"&&S.g!=="final"&&S.g!=="qpick"&&!((S.g==="emoji"||S.g==="fun"||S.g==="scr")&&S.ph==="pick");app.className=showSel?"lob":inGame?"inl"+(S.g==="poker"?" pkgm":""):"";lbUpdate(inGame&&S.g!=="poker");jcUpdate(host&&S.g!=="lobby");tbox.style.display=showSel?"":"none";tsel.value=S.th||"general";if(!host){const m=S.pl[myId];const sig=[S.g,S.ph,S.q,S.dr,S.rd,S.bg,S.called&&S.called.length,S.done,S.pat&&S.pat.join(),JSON.stringify(S.wn),S.msg,S.cr,m&&m.s,S.an&&S.an.length,(S.gd||[]).length,myGuessRd===S.rd,S.g==="ff"?S.v:"",S.g==="fun"?[S.ui,fuDone()?(S.uan||[]).length:0,(S.uvd||[]).length,(S.uo||[]).length,(S.ur||[]).length].join(","):"",S.g==="scr"?[S.xi,S.xh,S.ph,(S.xs||[]).length,S.xm&&S.xm[myId]?S.xm[myId].q+S.xm[myId].m:""].join(","):"",S.g==="emoji"?[S.ei,S.eh,S.ew||0,(S.es||[]).length,S.ex&&S.ex[myId]?S.ex[myId].q+S.ex[myId].m:""].join(","):"",S.wt&&S.wt[myId]?"w"+Object.keys(S.pl).length+S.g:"",S.g==="lobby"?Object.keys(S.pl).map(k=>k+":"+S.pl[k].n+":"+S.pl[k].a).join(","):"",S.br?S.br.seq:"",S.g==="poker"&&S.pk?[S.pk.k,S.pk.ph,S.pk.tn,(S.pk.sel||[]).join(),PKME?PKME.j:""].join(","):"",S.gs&&S.gs[myId]].join("|");if(sig===lastSig&&app.firstChild)return;lastSig=sig}
 const fe=document.activeElement,keep=!host&&fe&&fe.tagName==="INPUT"&&app.contains(fe)?fe:null,sel=keep?[fe.selectionStart,fe.selectionEnd]:null;
 app.replaceChildren(host?tv():phone());
 if(keep&&document.contains(keep)){try{keep.focus({preventScroll:true});keep.setSelectionRange(sel[0],sel[1])}catch(e){}}}
const board=()=>h("div","board",null,b=>Object.values(S.pl).sort((a,b)=>b.s-a.s).forEach(p=>b.append(h("span","chip",null,c=>c.append(av(p.a),h("span",0,p.n),h("b",0,p.s))))));
const gmeta=()=>S.g==="trivia"||S.g==="qpick"?(S.pk==="cu"?{e:"✨",n:S.cn||"Custom Trivia",t:"✨ Our questions"}:S.cat==="Bollywood"?{e:"🎬",n:"Bollywood Trivia",t:"🎬 Bollywood"}:{e:"🧠",n:"Family Trivia",t:T().e+" "+T().n}):S.g==="emoji"?{e:"🤔",n:"Emoji Challenge",t:T().e+" "+T().n}:S.g==="fun"?{e:"😂",n:"Funny Answers",t:T().e+" "+T().n}:S.g==="scr"?{e:"🔤",n:"Word Scramble",t:T().e+" "+T().n}:S.g==="ff"?{e:"🎤",n:"Family Face-Off",t:T().e+" "+T().n}:S.g==="bingo"?{e:"🎱",n:"Bingo",t:T().e+" "+T().n}:S.g==="poker"?{e:"♠️",n:"Poker",t:"♠️ "+(S.pk&&S.pk.v==="omaha"?"Omaha":"Texas Hold'em")}:{e:"🎨",n:"Draw & Guess",t:T().e+" "+T().n};
const gbar=()=>{const m=gmeta();return h("div","gbar",null,b=>{b.append(logo("l-bar"),h("span","gname",m.e+" "+m.n));{const wn=Object.values(S.wt||{}).map(p=>p.n);if(wn.length)b.append(h("span","gq gwt","\u23f8 "+(wn.length<=2?wn.join(", "):wn.length+" players")+" sitting out"))}if(S.g==="ff"&&S.fb&&S.ph!=="setup")b.append(h("span","gq","Round "+(S.fi+1)+" / "+S.fb.length));if(S.g==="fun"&&S.ub&&S.ph!=="pick")b.append(h("span","gq","Round "+(S.ui+1)+" / "+S.ub.length));if(S.g==="scr"&&S.xn&&S.ph!=="pick")b.append(h("span","gq","Round "+(S.xi+1)+" / "+S.xn));if(S.g==="emoji"&&S.eb&&S.ph!=="pick")b.append(h("span","gq","Round "+(S.ei+1)+" / "+S.eb.length));if(S.g==="poker"&&S.pk&&S.pk.ph!=="setup")b.append(h("span","gq","Hand "+S.pk.hn));if(S.g==="trivia")b.append(h("span","gq","Question "+(S.q+1)+" / "+Q.length),h("span","pips",null,p=>Q.forEach((_,i)=>p.append(h("i",i<S.q?"d":i===S.q?"c":"")))))})};
function ansStrip(){const an=S.an||[];return h("div","ans-strip",null,d=>Object.keys(S.pl).forEach(id=>{const p=S.pl[id],ok=an.includes(id);d.append(h("span","ans-chip"+(ok?" ok":""),null,c=>c.append(av(p.a,28),h("b",0,p.n),h("i",0,ok?"\u2713":"\u2026"))))}))}
function tv(){if(S.g==="final")return h("div","tv",null,w=>w.append(finalView()));const w=h("div","tv"+(S.g==="trivia"||S.g==="qpick"||((S.g==="emoji"||S.g==="fun"||S.g==="scr")&&S.ph==="pick")?" kbc"+(S.cat==="Bollywood"?" bw":""):""));if(S.g!=="lobby")w.append(gbar());
 if(S.g==="lobby"){w.append(lobby())}else if(S.g==="qpick"){w.append(h("div","kbbg"),qpickView())}else if(S.g==="trivia"){const el=S.ph==="q"?Math.max(0,Date.now()-S.t0):0;
  w.append(h("div","kbbg"),h("div","kq hx",null,q=>q.append(h("span",0,S.qt))),
  h("div","opts kb",null,o=>S.op.forEach((t,i)=>o.append(h("div","opt hx"+(S.ph==="r"?(i===S.cr?" ok":" dim"):""),null,d=>d.append(h("b","ol","ABCD"[i]),h("span",0,t)))))),
  S.ph==="q"?h("div","tmr",null,t=>t.append(h("i",0,null,i=>i.style.animationDelay="-"+el+"ms"))):h("div","tmr off"),
  h("div","mut",S.ph==="q"?S.na+" of "+N()+" answered":"Faster correct answers score more!"),
  S.ph==="q"?ansStrip():null,
  h("div","row",null,r=>r.append(S.ph==="q"?btn("Reveal answer",reveal):btn(S.q+1<Q.length?"Next question":"Finish",()=>S.q+1<Q.length?trivia(S.q+1):finish()))))}
 else if(S.g==="poker"){w.append(pkTV())}
 else if(S.g==="ff"){w.append(ffTV())}
 else if(S.g==="emoji"){if(S.ph==="pick")w.append(h("div","kbbg"),emPick());else w.append(emTV())}
 else if(S.g==="fun"){if(S.ph==="pick")w.append(h("div","kbbg"),fuPick());else w.append(fuTV())}
 else if(S.g==="scr"){if(S.ph==="pick")w.append(h("div","kbbg"),scPick());else w.append(scTV())}
 else if(S.g==="bingo"){w.append(S.ph==="pick"?bingoPick():bingoPlay())} else{w.append(h("div","mut",(S.pl[S.dr]?S.pl[S.dr].n:"?")+(S.ph==="r"?"\u2019s drawing vs the real thing":" is drawing. Guess on your phone!")),S.ph==="r"?h("div","cmp",null,c=>c.append(h("figure",0,null,f=>f.append(TVC,h("figcaption",0,"Drawing by "+(S.pl[S.dr]?S.pl[S.dr].n:"?")))),h("figure",0,null,f=>f.append(refPic(S.w),h("figcaption",0,"The real thing: "+S.w))))):TVC,
  drawGuesses());
  if(S.ph==="r")w.append(h("div","win","The word was \u201c"+S.w+"\u201d"+(S.by?" \u00b7 "+S.by+" got it! \ud83c\udf89":"")));
  w.append(h("div","row",null,r=>r.append(S.ph==="d"?btn("\ud83d\udc40 Reveal drawing",()=>{S.ph="r";up()},"btn big"):btn("Next drawer",drawRound))))}
 if(S.g!=="lobby"&&S.g!=="final")w.append(exitBar());return w}

/* enlarge the join QR code in a centred modal */
let qrEl=null,qrCur="",qrFrom="",jcEl=null,jcCode="",jcSvg="";
const QRI_OUT='<span class="qr-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"/></svg></span>';
const QRI_IN='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10h-6V4M4 14h6v6M14 10l7-7M10 14l-7 7"/></svg>';
function qrSet(on){if(!on){if(qrEl){qrEl.remove();qrEl=null}return}if(qrEl||!qrCur)return;qrFrom=S.g;
 const url=location.origin+location.pathname;
 qrEl=h("div","qr-ov",null,o=>{o.onclick=e=>{if(e.target===o)qrSet(false)};
  o.append(h("div","qr-card glass",null,c=>{c.setAttribute("role","dialog");c.setAttribute("aria-label","Scan to join");
   c.append(h("button","qr-x",null,b=>{b.type="button";b.title="Shrink back";b.setAttribute("aria-label","Shrink QR code");b.innerHTML=QRI_IN;b.onclick=()=>qrSet(false)}),
    h("div","qr-big",null,q=>q.innerHTML=qrCur),h("div","qr-code",null,k=>[...S.code.toUpperCase()].forEach(ch=>k.append(h("span","",ch)))),h("div","mut","Scan with your phone camera to join"))}))});
 document.body.append(qrEl)}
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&qrEl)qrSet(false)});
/* standings chart (expand / minimize) and soft reset confirmation */
let stOpen=false,stEl=null,stKey="";
const stSet=v=>{stOpen=v;stKey="";stRefresh()};
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&stOpen)stSet(false)});
const stBtn=()=>h("button","btn alt small st-btn","📊 Standings",b=>{b.type="button";b.title="Show standings as a chart";b.onclick=()=>stSet(true)});
let stTab="all";const SHOT={trivia:"shots/trivia.webp",bw:"shots/bw.webp",bingo:"shots/bingo.webp",draw:"shots/draw.webp",ff:"shots/ff.webp",emoji:"shots/emoji.webp",fun:"shots/fun.webp",poker:"shots/poker.webp",scr:"shots/scr.webp",cu:"shots/trivia.webp"};
const GC=["#7c6cff","#22c7b8","#f5b942","#ff6b81","#4dabf7","#69db7c","#ff9f43","#c4b5fd"];
function stGames(){const L=(S.hist||[]).map(g=>({n:g.n,e:g.e,s:g.s,live:false}));
 if(S.g!=="lobby"&&S.g!=="final"&&S.gs&&Object.keys(S.gs).length){const m=gmeta();L.push({n:m.n,e:m.e,s:S.gs,live:true})}
 const tot={},cnt={};L.forEach(g=>tot[g.n]=(tot[g.n]||0)+1);L.forEach((g,i)=>{cnt[g.n]=(cnt[g.n]||0)+1;g.l=g.n+(tot[g.n]>1?" #"+cnt[g.n]:"")+(g.live?" (live)":"");g.c=GC[i%GC.length]});return L}
function stRefresh(){if(!stOpen){if(stEl){stEl.remove();stEl=null}return}
 const ps=Object.entries(S.pl).map(([id,p])=>Object.assign({id},p)),G=stGames();if(stTab!=="all"&&!G[stTab])stTab="all";
 const key=[stTab,ps.map(p=>p.id+p.n+":"+p.s+":"+p.a).join("|"),JSON.stringify(G.map(g=>[g.l,g.s]))].join("#");
 if(stEl&&key===stKey)return;stKey=key;
 if(!stEl){stEl=h("div","st-ov");stEl.onclick=e=>{if(e.target===stEl)stSet(false)};document.body.append(stEl)}
 const all=stTab==="all",g=all?null:G[stTab],val=p=>all?p.s:((g.s[p.id])||0);
 ps.sort((x,y)=>val(y)-val(x));const mx=Math.max(1,...ps.map(val)),top=ps.length&&val(ps[0])>0?val(ps[0]):-1;
 const tab=(t,k)=>h("button","st-tab"+(stTab===k?" on":""),t,b=>{b.type="button";b.onclick=()=>{stTab=k;stKey="";stRefresh()}});
 stEl.replaceChildren(h("div","st-card glass",null,c=>{c.setAttribute("role","dialog");c.setAttribute("aria-label","Standings");
  c.append(h("div","st-h",null,t=>t.append(h("h2","",all?"Overall standings":g.l+" standings"),btn("↘ Minimize",()=>stSet(false),"btn alt small"))),
   h("div","st-tabs",null,t=>{t.append(tab("Overall","all"));G.forEach((x,i)=>t.append(tab((x.e?x.e+" ":"")+x.l,i)))}),
   ps.length?h("div","st-bars",null,b=>ps.forEach((p,i)=>{const v=val(p);b.append(h("div","st-r"+(v===top?" lead":""),null,r=>{
     r.append(h("span","st-n",i+1+""),av(p.a,40),h("em","",p.n),h("div","st-t",null,t=>{
      if(all){let used=0;G.forEach(x=>{const q=x.s[p.id]||0;used+=q;if(q>0)t.append(h("i","seg",null,f=>{f.style.width=q/mx*100+"%";f.style.background=x.c;f.title=x.l+": "+q}))});const rest=p.s-used;if(rest>0)t.append(h("i","seg",null,f=>{f.style.width=rest/mx*100+"%";f.style.background="#8d93ad";f.title="Other: "+rest}))}
      else t.append(h("i","",null,f=>{f.style.width=(v>0?Math.max(v/mx*100,3):0)+"%";f.style.background=g.c}))}),h("b","",v+""))}))})):h("p","mut","No players yet."),
   all&&G.length?h("div","st-leg",null,l=>G.forEach(x=>l.append(h("span","",null,k=>{k.append(h("i","",null,d=>d.style.background=x.c),x.l)})))):"",
   all&&!G.length?h("p","mut","Game-by-game bars appear here as games are played."):"",
   top<0&&ps.length?h("p","mut","No points yet. Bars grow as players score."):"")}))}
function resetCtl(){return h("span","rsc",null,w=>{let t;
 const idle=()=>{clearTimeout(t);w.replaceChildren(h("button","rs-link","↺ Reset scores",b=>{b.type="button";b.onclick=ask}))},
 ask=()=>{w.replaceChildren(h("span","rs-q","Reset all scores to 0?"),h("button","rs-y","Yes, reset",b=>{b.type="button";b.onclick=()=>{idle();resetScores()}}),h("button","rs-n","Cancel",b=>{b.type="button";b.onclick=idle}));t=setTimeout(idle,7000)};
 idle()})}
/* host, during games: a small always-visible "Join" card (QR + room code); press/click to enlarge so late joiners can scan */
function jcUpdate(on){if(!on||!S.code){if(jcEl){jcEl.remove();jcEl=null}return}
 if(jcCode!==S.code||!jcSvg){jcCode=S.code;jcSvg="";try{const q=qrcode(0,"M");q.addData(location.origin+location.pathname+"?join="+S.code.toUpperCase());q.make();jcSvg=q.createSvgTag({cellSize:4,margin:0,scalable:true})}catch(e){console.error(e)}}
 if(!jcSvg)return;qrCur=jcSvg;
 if(!jcEl){jcEl=h("button","jchip glass");jcEl.type="button";jcEl.title="Show the big QR code";jcEl.setAttribute("aria-label","Join code "+S.code.toUpperCase()+". Enlarge QR code");jcEl.onclick=()=>qrSet(true);document.body.append(jcEl)}
 if(jcEl.dataset.c!==S.code){jcEl.dataset.c=S.code;jcEl.replaceChildren(h("span","jc-q",null,q=>q.innerHTML=jcSvg),h("span","jc-t",null,t=>t.append(h("span","jc-l","Join"),h("span","jc-c",S.code.toUpperCase()),h("span","jc-h","Tap to enlarge"))))}}
let lbEl=null;
function lbUpdate(on){if(!on){if(lbEl){lbEl.remove();lbEl=null}return}
 if(!lbEl){lbEl=h("aside","lb glass");lbEl.setAttribute("aria-label","Scoreboard");document.body.append(lbEl)}
 const ps=Object.entries(S.pl).map(([id,p])=>Object.assign({id},p)).sort((x,y)=>y.s-x.s),top=ps.length&&ps[0].s>0?ps[0].s:-1;
 lbEl.style.setProperty("--n",Math.max(1,ps.length));lbEl.replaceChildren(h("h3",0,"Scores",x=>x.append(h("span","lb-key","game \u00b7 total"))),h("ol",0,null,l=>ps.forEach((p,i)=>l.append(h("li",p.s===top?"lead":"",null,r=>r.append(h("span",0,i+1),av(p.a,34),h("em",0,p.n),h("span","gpt","+"+((S.gs&&S.gs[p.id])||0)),h("b",0,p.s)))))),ps.length?h("div","lb-act",null,a=>a.append(stBtn(),resetCtl())):null)}
const seen={};
const GM0=()=>[
 {id:"trivia",n:"Family Trivia",tg:T().n+" questions for every age. Faster answers score more.",d:"~15 min",p:"2+ players",c:"var(--go)",ic:'<path d="M10 12h44a4 4 0 0 1 4 4v24a4 4 0 0 1-4 4H30l-12 10V44h-8a4 4 0 0 1-4-4V16a4 4 0 0 1 4-4z"/><path d="M26 26a6 6 0 1 1 8 5.6c-1.4.7-2 1.6-2 3.4"/><path d="M32 39v.5"/>',go:()=>pickQ("trivia")},
 {id:"bw",n:"Bollywood Trivia",tg:"Movies, stars, songs and gossip.",d:"~15 min",p:"2+ players",c:"#ff6fa8",ic:'<rect x="8" y="28" width="48" height="26" rx="4"/><path d="M8 28l5-14 38-8 4 10z"/><path d="M20 24l6-12M34 21l6-12M46 18l5-11"/>',go:()=>pickQ("bw")},
 {id:"bingo",n:"Bingo",tg:"Big balls, bigger cheers. First line shouts BINGO.",d:"~20 min",p:"1+ players",c:"var(--gn)",ic:'<circle cx="32" cy="32" r="24"/><circle cx="32" cy="32" r="11"/><text x="32" y="40" text-anchor="middle" font-size="22" font-weight="800" fill="currentColor" stroke="none">B</text>',go:bingo},
 {id:"draw",n:"Draw & Guess",tg:"Sketch the word on your phone, family guesses on the TV.",d:"~15 min",p:"2+ players",c:"#9b8cff",ic:'<path d="M12 52l4-14L44 10l10 10-28 28z"/><path d="M38 16l10 10M12 52l8-2"/>',go:drawRound},
 {id:"ff",n:"Family Face-Off",tg:"Families battle to name the top survey answers on the big board.",d:"~20 min",p:"4+ players",c:"#ff9f43",ic:'<rect x="24" y="8" width="16" height="30" rx="8"/><path d="M16 30a16 16 0 0 0 32 0M32 46v10M22 56h20"/>',go:ffStart},
 {id:"emoji",n:"Emoji Challenge",tg:"Decode emoji clues for movies, songs and famous people before the hints run out.",d:"~15 min",p:"2+ players",c:"#5ec8ff",ic:'<circle cx="32" cy="32" r="24"/><path d="M22 38a12 12 0 0 0 20 0"/><circle cx="24" cy="26" r="2.500" fill="currentColor"/><circle cx="40" cy="26" r="2.500" fill="currentColor"/>',go:emStart},
 {id:"fun",n:"Funny Answers",tg:"Everyone writes a funny answer to the same question, then votes for the best one.",d:"~12 min",p:"3+ players",c:"#b8f15b",ic:'<path d="M10 12h44a4 4 0 0 1 4 4v24a4 4 0 0 1-4 4H30l-12 10V44h-8a4 4 0 0 1-4-4V16a4 4 0 0 1 4-4z"/><path d="M22 27h.5M42 27h.5M22 32a10 10 0 0 0 20 0"/>',go:fuStart},
 {id:"scr",n:"Word Scramble",tg:"Unscramble the jumbled letters before the clock runs out. Hints appear as time passes.",d:"~10 min",p:"2+ players",c:"#35d0c0",ic:'<rect x="6" y="20" width="22" height="24" rx="4"/><rect x="36" y="20" width="22" height="24" rx="4"/><text x="17" y="38" text-anchor="middle" font-size="18" font-weight="800" fill="currentColor" stroke="none">A</text><text x="47" y="38" text-anchor="middle" font-size="18" font-weight="800" fill="currentColor" stroke="none">Z</text><path d="M28 32h8"/>',go:()=>scStart()},
 {id:"poker",n:"Poker",tg:"Texas Hold'em or Omaha with play chips. Pick who sits at the table, bluff, and rebuy if you bust.",d:"You decide",p:"2 to 8 players",c:"#ff5d5d",ic:'<rect x="14" y="5" width="36" height="54" rx="5"/><path d="M32 17c3 8 12 11 12 18a6 6 0 0 1-10 4c0 4 1 6 3 9H27c2-3 3-5 3-9a6 6 0 0 1-10-4c0-7 9-10 12-18z"/>',go:()=>pkOpen()}].concat(CU.length>=CUMIN?[{id:"cu",n:CUN,tg:"Your own questions, written by the host. "+CU.length+" in the bank.",d:"~15 min",p:"2+ players",c:"#ffb347",ic:'<path d="M32 8l6 14 15 1-11.500 10 3.500 15L32 40.500 18.500 48 22 33 10.500 23l15-1z"/>',go:()=>pickQ("cu")}]:[]);
const GM=()=>{const hd=hiddenGames(),l=byOrder(GM0(),g=>g.id).filter(g=>!hd.includes(g.id));return l.length?l:byOrder(GM0(),g=>g.id)};
function lobby(){const n=N(),gm=GM();if(!gm.some(g=>g.id===S.sel))S.sel=gm[0].id;const g0=gm.find(g=>g.id===S.sel);
 const url=location.origin+location.pathname+"?join="+S.code.toUpperCase();
 let qr="";try{const q=qrcode(0,"M");q.addData(url);q.make();qr=q.createSvgTag({cellSize:4,margin:0,scalable:true})}catch(e){console.error(e)}
 const ids=Object.keys(S.pl);
 const brand=h("div","brand",null,b=>b.append(logo("l-brand"),h("h1","hero",null,x=>{x.append(T().t,h("small",0,"Scan to join. Everyone plays on their phone."))})));
 const left=h("div","col",null,c=>{
  c.append(
   h("div","join glass",null,j=>{j.append(h("button","qr",null,q=>{q.type="button";q.title="Tap to enlarge";q.setAttribute("aria-label","Enlarge QR code");q.innerHTML=qr+QRI_OUT;qrCur=qr;q.onclick=()=>qrSet(true)}),h("div","jt",null,t=>{t.append(h("div","lbl","Room code"),h("div","code",null,k=>[...S.code.toUpperCase()].forEach(ch=>k.append(h("span",0,ch)))),h("div","url","Or go to "+location.host+" and enter the code"))}))}),
   h("div","dock glass",null,d=>{d.append(h("h3",0,null,t=>t.append(h("span",0,"Players"),h("b",0,n),n?h("div","dk-act",null,a=>a.append(stBtn(),resetCtl())):"")),h("div","pl",null,pl=>{
    if(!n)pl.append(h("div","empty",null,e=>e.append("Waiting for players",h("span","dots"))));
    ids.forEach(id=>{const p=S.pl[id],nw=!seen[id];seen[id]=1;pl.append(h("div","pc"+(nw?" new":""),null,x=>x.append(av(p.a),h("div","nm",p.n),h("div","psc"+(p.s>0?" has":""),(p.s||0)+" pts"),h("span","rdy","Ready \u2713"),h("button","pc-x","\u2715",b=>{b.type="button";b.title="Remove "+p.n;b.setAttribute("aria-label","Remove "+p.n);b.onclick=()=>removePlayer(id)}))))})}))}))});
 const right=h("div","col",null,c=>{
  c.append(h("div","bento",null,b=>{b.style.setProperty("--cols",Math.min(5,Math.max(3,Math.ceil(gm.length/2))));gm.forEach(g=>b.append(h("div","gtw",null,w=>{w.style.setProperty("--tc",g.c);
    w.append(h("button","gt"+(g.id===S.sel?" sel":""),null,t=>{t.onclick=()=>{S.sel=g.id;up()};
     t.append(h("span","ic",null,i=>i.innerHTML='<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">'+g.ic+"</svg>"),h("div","gn",g.n),h("div","bd",null,d=>d.append(h("i",0,g.p),h("i",0,g.d))),h("span","ck","\u2713"))}),
     h("div","gtback",null,p=>{p.onclick=()=>{S.sel=g.id;up()};const im=SHOT[g.id];
      if(im)p.append(h("img","gshot",null,i=>{i.src=im;i.alt="";i.loading="lazy";i.draggable=false}));
      p.append(h("b","",g.n),h("p","",g.tg),h("div","bd",null,d=>d.append(h("i",0,g.p),h("i",0,g.d))))}))})))}),
   h("div","prev glass",null,p=>p.append(h("div","pt",null,t=>t.append(h("h2",0,g0.n),h("p",0,n>=2?n+" players are ready.":n===1?"One player so far. Games are better with 2 or more.":"Waiting for the first player to scan the code."))),
    btn(n>=2?"\u25b6  Start game":"Waiting for at least 2 players",launch(g0.go),"btn cta"),n===1?btn("Start anyway",launch(g0.go),"btn alt small"):"")))});
 const b=right.querySelector(".cta");if(b)b.disabled=n<2;
 return h("div","lobv",null,v=>v.append(brand,h("div","stage",null,s=>s.append(left,right))))}

const pwall=()=>h("div","pwall",null,w=>(S.pat||[]).forEach(id=>{const p=PT.find(x=>x.id===id),won=S.wn&&S.wn[id];w.append(h("div","pw"+(won?" won":""),null,d=>d.append(h("b",0,p.n),h("span",won?"wn":"mut",won?"🏆 "+won.join(", "):"Open"))))}));
const mini=p=>h("div","mini",null,m=>{for(let i=0;i<25;i++)m.append(h("i",!p.m||p.m.includes(i)?"on":""));if(p.r)m.append(h("em",0,p.r))});
let wpT;
function winPop(pl,ids){document.querySelectorAll(".winpop").forEach(e=>e.remove());clearTimeout(wpT);
 const o=h("div","winpop",null,d=>d.append(h("div","wp-card",null,c=>{c.append(h("div","wp-av",null,a=>a.append(av(pl.a,150))),h("div","wp-name hero",pl.n),h("div","wp-sub","BINGO!"),h("div","wp-pats",null,w=>ids.forEach(id=>{const p=PT.find(x=>x.id===id);w.append(h("div","wp-p",null,q=>q.append(mini(p),h("b",0,p.n))))})))})));
 o.onclick=()=>o.remove();document.body.append(o);wpT=setTimeout(()=>o.remove(),4500)}
let talk=true,VOICE=null;
const VP=(()=>{try{return JSON.parse(localStorage.getItem("fa_voice")||"{}")||{}}catch(e){return{}}})();
if(VP.talk===false)talk=false;if(VP.muted)muted=true;if(VP.music===false)music=false;if(typeof VP.mv==="number")mvol=Math.max(0,Math.min(100,VP.mv));
const saveVP=()=>{VP.talk=talk;VP.muted=muted;VP.music=music;VP.mv=mvol;try{localStorage.setItem("fa_voice",JSON.stringify(VP))}catch(e){}};
const ACC={"en-US":"American","en-GB":"British","en-IN":"Indian","en-AU":"Australian","en-CA":"Canadian","en-IE":"Irish","en-ZA":"South African","en-NZ":"New Zealand"};
const CORE=["American","British","Indian","Australian"];
const INL={hi:"Hindi",ta:"Tamil",te:"Telugu",bn:"Bengali",mr:"Marathi",gu:"Gujarati",kn:"Kannada",ml:"Malayalam",pa:"Punjabi"};
const inLang=v=>{const m=String(v.lang).toLowerCase().match(/^([a-z]{2})[-_]in\b/);return m&&INL[m[1]]?m[1]:""};
const accOf=v=>ACC[String(v.lang).replace("_","-")]||(inLang(v)?"Indian":"Other");
const FEM=/samantha|\bava\b|allison|zoe|aria|jenny|\bana\b|libby|sonia|serena|karen|moira|susan|zira|hazel|heera|neerja|kalpana|veena|tessa|fiona|victoria|catherine|joanna|nicole|natasha|clara|emma|amy|michelle|jessa|kendra|kimberly|salli|ivy|olivia|female|lekha|shruti|isha/i;
const MAL=/daniel|\bguy\b|ryan|david|\bmark\b|george|\balex\b|fred|thomas|oliver|prabhat|ravi|hemant|rishi|james|aaron|arthur|gordon|brian|christopher|eric|roger|steffan|rocko|male|joey|matthew|liam|william/i;
const gOf=v=>FEM.test(v.name)?"Female":MAL.test(v.name)?"Male":"";
const enVoices=()=>window.speechSynthesis?speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang)||inLang(v)):[];
const vscore=v=>(/natural|neural|online/i.test(v.name)?6:0)+(/premium|enhanced|siri/i.test(v.name)?5:0)+(/google/i.test(v.name)?3:0)+(/en[-_]US/i.test(v.lang)?1:0)-(/espeak|compact/i.test(v.name)?5:0);
function pickVoice(){const vs=enVoices();if(!vs.length)return null;const nm=VP.name&&vs.find(v=>v.name===VP.name);if(nm)return nm;
 let c=vs.filter(v=>/^en/i.test(v.lang)&&(!VP.gen||VP.gen==="any"||gOf(v)===VP.gen));if(!c.length)c=vs.filter(v=>/^en/i.test(v.lang));if(!c.length)c=vs;
 return c.reduce((x,y)=>vscore(y)>vscore(x)?y:x)}
if(window.speechSynthesis){speechSynthesis.onvoiceschanged=()=>{VOICE=pickVoice()};VOICE=pickVoice()}
const LW={B:"Bee",I:"Eye",N:"En",G:"Gee",O:"Oh"};
/* caller styles: free, built on pitch and speed of whichever voice is selected */
const STY={"Normal":{r:.88,p:1},"Game-show host":{r:1.02,p:1.3,lead:["Here it comes!","Next up!","Drumroll please!","And the ball says...","Ooh, look at that!","Hold on to your cards!"],test:"Ladies and gentlemen, welcome to bingo! Bee, 7!"},"Deep announcer":{r:.8,p:.55},"Chipmunk":{r:1.08,p:1.9}};
/* recorded caller (voice/f and voice/m), for devices whose browser cannot speak: the Fire TV and Android TV apps have no speech engine.
   Files: 1..75 (letter and number), l0..l5 (game-show lead-ins, same order as above), t (test line). Styles change the playback speed. */
const noTTS=()=>!enVoices().length,CLR={"Normal":1,"Game-show host":1.06,"Deep announcer":.84,"Chipmunk":1.5},CLB={};let clSrc=null,clN=0;
const clDir=()=>VP.gen==="Male"?"m":"f";
function clip(k){const u="voice/"+clDir()+"/"+k+".mp3";return CLB[u]||(CLB[u]=fetch(u).then(r=>{if(!r.ok)throw new Error(r.status);return r.arrayBuffer()}).then(b=>new Promise((ok,no)=>{const c=ac()||chime.c;if(!c)return no(new Error("no audio"));c.decodeAudioData(b,ok,no)})).catch(e=>{delete CLB[u];throw e}))}
function clStop(){clN++;if(clSrc){try{clSrc.stop()}catch(e){}clSrc=null}}
async function clPlay(keys){clStop();const me=clN;try{const bs=await Promise.all(keys.map(clip));
  for(const b of bs){const c=ac();if(!c||me!==clN)return;await new Promise(done=>{const s=c.createBufferSource(),g=c.createGain();s.buffer=b;s.playbackRate.value=CLR[VP.sty]||1;g.gain.value=1;s.connect(g);g.connect(c.destination);s.onended=done;clSrc=s;s.start()})}}catch(e){console.warn("caller clip",e)}}
/* fetch the clips quietly when bingo starts, a few at a time, so each call plays at once */
let clW="";function clWarm(){if(!host||!talk||muted||!noTTS()||clW===clDir())return;clW=clDir();const d=clW,q=[...Array(75)].map((_,i)=>i+1);if((STY[VP.sty]||{}).lead)q.unshift("l0","l1","l2","l3","l4","l5");
 const nx=()=>{if(!q.length||d!==clDir())return;clip(q.shift()).catch(()=>{}).then(nx)};nx();nx()}
const hush=()=>{clStop();if(window.speechSynthesis)speechSynthesis.cancel()};
const testLine=()=>(STY[VP.sty]||STY.Normal).test||"Bee. 7. Welcome to bingo.";
function speak(txt){if(!window.speechSynthesis)return;try{speechSynthesis.cancel();if(!VOICE)VOICE=pickVoice();const u=new SpeechSynthesisUtterance(txt);if(VOICE){u.voice=VOICE;u.lang=VOICE.lang}const ST=STY[VP.sty]||STY.Normal;u.rate=ST.r;u.pitch=ST.p;u.volume=1;speechSynthesis.speak(u)}catch(e){}}
function say(n){if(!talk||muted)return;const L="BINGO"[(n-1)/15|0],ST=STY[VP.sty]||STY.Normal;
 if(noTTS())return clPlay(ST.lead?["l"+(Math.random()*ST.lead.length|0),n]:[n]);
 if(ST.lead)return speak(ST.lead[Math.random()*ST.lead.length|0]+" "+LW[L]+"! "+n+"!"+(n>9?" That's "+String(n).split("").join(", ")+"!":""));
 speak(LW[L]+". "+n+"."+(n>9?" "+String(n).split("").join(", ")+".":""))}
function mkMute(){if(document.querySelector(".mute"))return;
 const b=h("button","mute");b.setAttribute("aria-label","Sound and voice settings");let panel=null;
 const sync=()=>{b.textContent=muted?"🔇":"🔊"};sync();
 const close=()=>{if(panel){panel.remove();panel=null;document.removeEventListener("click",outside,true)}};
 function outside(e){if(panel&&!panel.contains(e.target)&&e.target!==b)close()}
 const sw=(ic,label,desc,on,fn)=>h("div","sr",null,r=>{r.append(h("span","si",ic),h("div","sxt",null,t=>t.append(h("b",0,label),h("small",0,desc))),h("button","swt"+(on?" on":""),null,x=>{x.setAttribute("role","switch");x.setAttribute("aria-checked",on?"true":"false");x.setAttribute("aria-label",label);x.append(h("i"));x.onclick=fn}))});
 const chips=(list,cur,fn,off)=>h("div","vcs",null,c=>list.forEach(x=>{const dis=off&&off.includes(x);c.append(h("button","vc"+(cur===x?" on":""),(x==="any"?"Any":x)+(dis?" (n/a)":""),e=>{e.disabled=!!dis;e.onclick=()=>fn(x)}))}));
 const seg=(list,cur,fn)=>h("div","seg",null,c=>list.forEach(x=>c.append(h("button",cur===x?"on":"",x==="any"?"Any":x,e=>{e.onclick=()=>fn(x)}))));
 const test=()=>noTTS()?clPlay([7,"t"]):speak(testLine());
 const apply=()=>{VOICE=pickVoice();saveVP();draw();clWarm();if(!muted)test()};
 function draw(){const vs=enVoices();
  let list=vs.filter(v=>VP.gen==="any"||!VP.gen||gOf(v)===VP.gen);if(!list.length)list=vs;
  const vol=h("span","mvv",mvol+"%");
  panel.replaceChildren(
   h("div","vh",null,x=>x.append(h("h3",0,"Sound & voice"),h("button","vx","✕",c=>{c.setAttribute("aria-label","Close");c.onclick=close}))),
   h("section","vs",null,s=>s.append(h("div","vt","Sound"),sw(muted?"🔇":"🔊","Sound effects","Chimes, cheers and applause",!muted,()=>{muted=!muted;if(muted)hush();saveVP();sync();lmSync();draw()}))),
   h("section","vs"+(muted?" dim":""),null,s=>s.append(h("div","vt","Music"),
    sw("🎵","Lounge music","Soft background music while players join",music,()=>{music=!music;saveVP();lmSync();draw()}),
    h("div","vol"+(music?"":" dim"),null,v=>v.append(h("span","vi","🔈"),h("input","mvr",null,i=>{i.type="range";i.min=0;i.max=100;i.step=1;i.value=mvol;i.disabled=!music;i.setAttribute("aria-label","Music volume");i.oninput=()=>{mvol=+i.value;vol.textContent=mvol+"%";mvApply()};i.onchange=()=>saveVP()}),h("span","vi","🔊"),vol)))),
   h("section","vs"+(muted?" dim":""),null,s=>{s.append(h("div","vt","Bingo number caller"),sw("🎙️","Read numbers aloud","The TV calls each ball out loud",talk,()=>{talk=!talk;if(!talk)hush();saveVP();draw()}));
    s.append(h("div","vopt"+(talk?"":" dim"),null,o=>{o.append(h("div","vl","Voice type"),seg(vs.length?["any","Female","Male"]:["Female","Male"],vs.length?VP.gen||"any":VP.gen==="Male"?"Male":"Female",g=>{VP.gen=g;VP.name="";apply()}),h("div","vl","Caller style"),chips(Object.keys(STY),VP.sty||"Normal",k=>{VP.sty=k;apply()}),vs.length?h("div","vl","Voice"):"",
     vs.length?h("select","vsel",null,s2=>{const grp={};list.forEach(v=>(grp[accOf(v)]=grp[accOf(v)]||[]).push(v));
      const ord=[...CORE.filter(k=>grp[k]),...Object.keys(grp).filter(k=>!CORE.includes(k)&&k!=="Other").sort(),...(grp.Other?["Other"]:[])];
      ord.forEach(k=>{const og=h("optgroup",0,null,g=>{g.label=k==="Other"?"Other regions":k+(k==="Indian"?" (India)":"")});grp[k].forEach(v=>{const op=h("option",0,v.name.replace(/^(Microsoft|Google)\s+/,"")+(inLang(v)?" ("+INL[inLang(v)]+")":"")+(gOf(v)?" · "+gOf(v):""));op.value=v.name;if(VOICE&&v.name===VOICE.name)op.selected=true;og.append(op)});s2.append(og)});
      s2.onchange=()=>{VP.name=s2.value;apply()}}):"",
     btn("▶ Test voice",test,"btn alt small"))}))}),
   h("p","mut vnote",vs.length?"Voices come from this device’s browser. Edge or Chrome have the most natural ones.":"This device has no built-in voices, so the caller uses recorded ones."))}
 b.onclick=()=>{if(panel)return close();panel=h("div","vpanel glass");draw();document.body.append(panel);document.addEventListener("click",outside,true)};
 document.body.append(b)}
function bingoPick(){const n=S.pat.length;
 return h("div","bpick",null,w=>w.append(h("h2",0,"🎱 Choose the winning patterns"),h("p","mut","Tap to select. The game starts when you press Start."),
  h("div","pkg",null,g=>PT.forEach(p=>g.append(h("button","pk"+(S.pat.includes(p.id)?" sel":""),null,b=>{b.onclick=()=>togglePat(p.id);
   b.append(mini(p),h("div","pn",p.n),h("span","ck","✓"))})))),
 h("div","ncm",null,c=>{c.append(h("div","ncl","Number calling"),h("div","seg",null,g=>[["manual","Manual"],["auto","Auto"]].forEach(([m,t])=>g.append(h("button","segb"+(S.cm===m?" on":""),t,b=>{b.type="button";b.setAttribute("aria-pressed",S.cm===m?"true":"false");b.onclick=()=>setCm(m)})))));
   if(S.cm==="auto")c.append(h("div","ncl","Call a number every"),h("div","seg",null,g=>[3,5,7,9].forEach(n=>g.append(h("button","segb"+(S.ci===n?" on":""),n+"s",b=>{b.type="button";b.setAttribute("aria-pressed",S.ci===n?"true":"false");b.onclick=()=>setCi(n)})))))}),
  h("div","row",null,r=>r.append(btn(n?"▶  Start game ("+n+" pattern"+(n>1?"s":"")+")":"Pick at least one pattern",startBingo,"btn big cta",0)))));}
/* phone Bingo header: the latest ball big and gold, with the previous five like the TV shows them */
function bcHead(){const L=S.last,pop=L&&bPop!==L,ltr=n=>"BINGO"[(n-1)/15|0];bPop=L||0;
 return h("div","pbh",null,w=>{w.setAttribute("aria-label",L?"Last called "+ltr(L)+" "+L:"Waiting for the first number");
  w.append(h("div","pbc",null,c=>c.append(h("div","pball"+(L?"":" idle")+(pop?" pop":""),null,b=>{b.setAttribute("aria-live","polite");b.append(h("small",0,L?ltr(L):"🎱"),h("b",0,L||"Ready?"))}),h("small","mut","Last called"))),
   h("div","pbc",null,c=>c.append(h("div","prec",null,r=>(S.called||[]).slice(-6,-1).reverse().forEach(n=>r.append(h("div","pb",null,x=>x.append(h("small",0,ltr(n)),h("b",0,n)))))),h("small","mut",S.called&&S.called.length>1?"Previous":"\u00a0"))))})}
function bingoPlay(){return h("div","bplay",null,w=>w.append(h("div","bhead",null,t=>{t.append(h("div","ball"+(S.last?"":" idle"),null,b=>{b.append(h("small",0,S.last?"BINGO"[(S.last-1)/15|0]:"🎱"),h("b",0,S.last||"Ready?"))}),h("div","rec",null,r=>S.called.slice(-6,-1).reverse().forEach(n=>r.append(h("div","bn on bnl",null,x=>x.append(h("small",0,"BINGO"[(n-1)/15|0]),h("b",0,n)))))),pwall())}),
  h("div",S.done?"win":"mut",S.msg||"Called "+S.called.length+" of 75"),
  h("div","bb",null,g=>{for(let r=0;r<5;r++){g.append(h("div","bl","BINGO"[r]));for(let c=1;c<=15;c++){const n=r*15+c;g.append(h("div","bn"+(S.called.includes(n)?" on":"")+(n===S.last?" cur":""),n))}}}),
  h("div","row",null,r=>{if(S.done)r.append(btn("New game",launch(bingo),"btn alt"));else if(S.cm==="auto"){if(!S.ap)r.append(h("div","abar",null,b=>b.append(h("i",0,null,i=>i.style.animationDuration=(S.ci||5)+"s"))));r.append(btn(S.ap?"\u25b6  Resume auto":"\u23f8  Pause auto",togAp,"btn"+(S.ap?" cta":" alt")),btn("Draw now",drawNum,"btn alt"),btn("Switch to manual",()=>setCm("manual"),"btn alt small bmode"))}else r.append(btn("Draw a number",drawNum),btn("Auto calling",()=>setCm("auto"),"btn alt small bmode"))})))}
function mk(){const c=Array(25).fill(0);for(let k=0;k<5;k++)Array.from({length:15},(_,i)=>k*15+i+1).sort(()=>Math.random()-.5).slice(0,5).forEach((n,r)=>c[r*5+k]=n);c[12]=0;return c}
/* Draw & Guess: every guess in a wrapping grid (newest first) that scrolls on its own, plus who is typing right now */
function tyChips(){const now=Date.now();return Object.keys(TY).filter(i=>S.pl[i]&&now-TY[i]<2800&&!(S.ph==="d"&&S.dr===i)).map(i=>h("div","gsc gty",null,c=>c.append(h("b",0,S.pl[i].n),h("span","tydots",null,s=>s.append(h("i"),h("i"),h("i"))))))}
function tyInline(){const e=document.querySelector(".gsb .gtyr");if(e)e.replaceChildren(...tyChips())}
function drawGuesses(){const L=(S.gl||[]).slice().reverse();return h("div","gsb",null,b=>{b.setAttribute("aria-label","Guesses");b.append(h("div","gsb-h",null,x=>x.append("Guesses",h("small",0,L.length?" \u00b7 "+L.length:""))),h("div","gsg",null,g=>{g.append(h("div","gtyr",null,r=>tyChips().forEach(c=>r.append(c))));L.forEach(x=>g.append(h("div","gsc",null,c=>c.append(h("b",0,x.n),h("span",0,x.t)))));if(!L.length&&!tyChips().length)g.append(h("div","mut","No guesses yet\u2026"))}))})}
/* "who is typing" on the TV: phones ping while their player types; only the host (TV) shows it, nothing is broadcast */
const TY={},TY_GAMES=["ff","emoji","fun","draw","scr"];let tyEl=null,tyI=0,tyLast=0;
function tyMark(id){if(!host||!TY_GAMES.includes(S.g))return;if(S.g==="draw"&&S.ph==="d"&&S.dr===id)return;TY[id]=Date.now();tyDraw();if(!tyI)tyI=setInterval(tyDraw,600)}
function tyClr(id){if(TY[id]){delete TY[id];tyDraw()}}
function tyDraw(){const now=Date.now();Object.keys(TY).forEach(i=>{if(now-TY[i]>=2800||!S.pl[i])delete TY[i]});const ids=TY_GAMES.includes(S.g)?Object.keys(TY):[];
 if(S.g==="draw"){if(tyEl){tyEl.remove();tyEl=null}tyInline();if(!ids.length){clearInterval(tyI);tyI=0}return}
 if(!ids.length){if(tyEl){tyEl.remove();tyEl=null}clearInterval(tyI);tyI=0;return}
 if(!tyEl){tyEl=h("div","tytv");tyEl.setAttribute("aria-live","polite");document.body.append(tyEl)}
 tyEl.replaceChildren(...ids.slice(0,3).map(i=>h("div","typ",null,d=>d.append(av(S.pl[i].a,36),h("b",0,S.pl[i].n),h("small","tytx","\u270d\ufe0f typing"),h("span","tydots",null,s=>s.append(h("i"),h("i"),h("i")))))),...(ids.length>3?[h("div","typ more","+"+(ids.length-3)+" more")]:[]))}
const tyPing=e=>{if(!e.target.value.trim())return;const n=Date.now();if(n-tyLast<1200)return;tyLast=n;R.emit("a",{k:"ty",id:myId,n:myName}).catch(()=>{})};
const GI=h("input","in");GI.placeholder="Type your guess";GI.maxLength=30;
[FI,EI,FUI,GI].forEach(i=>i.addEventListener("input",tyPing));
let myGuess="",myGuessRd=-1,giRd=-1;
const sendG=()=>{const t=GI.value.trim();if(!t||myGuessRd===S.rd)return;myGuess=t;myGuessRd=S.rd;R.emit("a",{k:"gs",id:myId,n:myName,t}).catch(()=>{});GI.value="";lastSig="";render()};
GI.onkeydown=e=>{if(e.key==="Enter")sendG()};
/* phone lobby: who has joined so far; newcomers pop in until the host starts a game */
let lbSeen=null;
function lbJoined(){const ids=Object.keys(S.pl),first=lbSeen===null,fresh=id=>!first&&!lbSeen.has(id);
 const box=h("div","lbj",null,b=>{b.setAttribute("aria-live","polite");b.append(h("div","lbjt",ids.length+(ids.length===1?" player":" players")+" joined"),h("div","lbjl",null,l=>ids.forEach(id=>{const p=S.pl[id];l.append(h("div","lbjp"+(id===myId?" me":"")+(fresh(id)?" new":""),null,c=>c.append(av(p.a,30),h("span",0,(p.n||"Player")+(id===myId?" (you)":"")))))})))});
 lbSeen=new Set(ids);return box}
/* phone: the "..." menu, the waiting screen for a player who sat out, and the leave-arcade warning */
function phLeaveAsk(){askBox({icon:av(myAv,72),title:"Leave the arcade?",text:"You will be removed from the player list and your score goes with you. To play again you would need to rejoin with the room code.",no:"Stay in",yes:"Yes, leave",onYes:()=>{if(phLeave)phLeave()}})}
function phMenu(){const old=document.querySelector(".rm-ov");if(old)old.remove();
 const prev=document.activeElement,close=()=>{ov.remove();document.removeEventListener("keydown",key,true);try{prev&&prev.focus&&prev.focus()}catch(e){}};
 const key=e=>{if(e.key==="Escape"){e.preventDefault();e.stopPropagation();close()}};
 const inGame=S.g!=="lobby"&&S.g!=="final"&&!(S.wt&&S.wt[myId]);
 const ov=h("div","rm-ov pm-ov",null,o=>{o.onclick=e=>{if(e.target===o)close()};
  o.append(h("div","rm-card glass pm-card",null,c=>{c.setAttribute("role","dialog");c.setAttribute("aria-label","Exit options");
   c.append(h("div","pm-h",myName||"Exit options"));
   if(inGame){const m=gmeta();c.append(h("button","pm-i",null,b=>{b.type="button";b.append(h("b",0,"\u23f8 Sit out "+m.n),h("small",0,"Wait on the side and join back in any time"));b.onclick=()=>{close();R.emit("a",{k:"sit",id:myId,n:myName}).catch(()=>{})}}))}
   c.append(h("button","pm-i pm-d",null,b=>{b.type="button";b.append(h("b",0,"\ud83d\udeaa Leave the arcade"),h("small",0,"Removes you from the player list"));b.onclick=()=>{close();phLeaveAsk()}}),
    h("button","btn alt rm-no pm-x","Close",x=>{x.type="button";x.onclick=close}))}))});
 document.body.appendChild(ov);document.addEventListener("keydown",key,true)}
function waitView(){const m=gmeta(),n=Object.keys(S.pl).length,ids=Object.keys(S.pl),poker=S.g==="poker";
 return h("div","wtv",null,v=>{v.append(h("div","wt-ic","\u23f8"),h("h2","hero","You\u2019re sitting out"),
  h("div","wt-g",null,g=>g.append(h("div","wt-gn",m.e+" "+m.n+" is in progress"),h("div","mut",n+(n===1?" player is":" players are")+" playing"),
   h("div","wt-av",null,a=>ids.slice(0,12).forEach(id=>a.append(av(S.pl[id].a,30)))))),
  poker?h("p","mut","Poker has fixed seats, so you will be back in when the next game starts."):btn("Join back in",()=>R.emit("a",{k:"back",id:myId,n:myName}).catch(()=>{}),"btn big"),
  h("p","mut","Your score is kept. You rejoin automatically when the host goes back to the menu."),
  h("button","wt-lv","Leave the arcade",x=>{x.type="button";x.onclick=phLeaveAsk}))})}
function phone(){const w=h("div","ph"),wtm=S.wt&&S.wt[myId],me=S.pl[myId]||wtm;if(me&&!joined){joined=true;try{navigator.vibrate&&navigator.vibrate([70,40,70])}catch(e){}}
 w.append(h("div","phbar",null,bar=>{bar.append(logo("l-ph"));
  if(S.g!=="lobby"&&S.g!=="final"){const m=gmeta();bar.append(h("div","gtag",null,g=>g.append(h("span",0,m.e+" "+m.n),h("small",0,m.t))))}else bar.append(h("div","gtag"));
  bar.append(h("div","pmini",null,e=>e.append(av(myAv,30),h("b",0,(me?me.s:0)+" pts"),S.gs&&S.gs[myId]!=null?h("small","pgs","+"+S.gs[myId]):"")),h("button","phmore",null,x=>{x.type="button";x.setAttribute("aria-label","Exit options");x.title="Exit options";x.innerHTML='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg>';x.onclick=phMenu}))}));
 if(wtm){w.append(waitView());return w}
 if(S.g==="lobby")w.append(h("div","me",null,e=>e.append(av(myAv))),h("h2","hero",T().e+" You\u2019re in!"),h("p","mut","Watch the TV. The host will pick a game."),lbJoined());
 else if(S.g==="trivia"){w.append(h("h3",0,S.qt));
  S.op.forEach((t,i)=>{const b=btn("ABCD"[i]+"   "+t,()=>{mine={q:S.q,c:i};R.emit("a",{k:"ans",id:myId,n:myName,q:S.q,c:i}).catch(()=>{});lastSig="";render()},"opt"+(mine.q===S.q&&mine.c===i?" sel":"")+(S.ph==="r"?(i===S.cr?" ok":" dim"):""));b.disabled=mine.q===S.q||S.ph==="r";w.append(b)});
  if(mine.q===S.q&&S.ph==="q"){const an=S.an||[],wt=Object.keys(S.pl).filter(id=>!an.includes(id)).map(id=>S.pl[id].n);w.append(h("p","mut","Locked in \u2713 "+(wt.length?"Waiting for "+wt.join(", "):"Everyone is in. Waiting for the reveal\u2026")))}
  if(S.ph==="r")w.append(h("p","win",mine.q!==S.q?"\u23f1 No answer this time":mine.c===S.cr?"\u2705 Correct!":"\u274c Not this time"))}
 else if(S.g==="qpick")w.append(h("h3",0,"The host is choosing how many questions…"),h("p","mut","Get ready!"))
  else if(S.g==="final"){const R=rankd(S.fin||[]),mi=R.find(x=>x.id===myId);
  w.append(h("h2","hero","🏆 Game over!"),h("p","win",mi?"You finished #"+mi.r+" of "+R.length+" with "+mi.s+" pts":"Thanks for playing!"),(()=>{const G=rankd(S.fgs||[]),gi=G.find(x=>x.id===myId);return gi?h("p","mut","This game: +"+gi.s+" pts"+(gi.s>0?" (#"+gi.r+" of "+G.length+")":"")):""})(),h("div","frest",null,l=>R.slice(0,3).forEach(x=>l.append(h("div","fr",null,r=>r.append(h("span",0,x.r),av(x.a,30),h("em",0,x.n),h("b",0,x.s)))))),h("p","mut","Watch the TV for the final standings."))}
 else if(S.g==="poker")w.append(pkPhone());
 else if(S.g==="ff")w.append(ffPhone());
 else if(S.g==="emoji")w.append(emPhone());
 else if(S.g==="fun")w.append(fuPhone());
 else if(S.g==="scr")w.append(scPhone());
 else if(S.g==="bingo"){
  if(S.ph!=="play")w.append(h("h3",0,"The host is choosing the winning patterns"),h("p","mut","Get ready, your card is coming!"));
  else{if(!card||cardBg!==S.bg){card=mk();cardBg=S.bg;bmarks=new Set();bFlash=new Set()}
   if(brSeen===null)brSeen=S.br?S.br.seq:0;
   else if(S.br&&S.br.seq!==brSeen){brSeen=S.br.seq;if(S.br.id===myId){
    if(S.br.ok){bFlash=new Set(S.br.cells);bnote="";setTimeout(()=>{bFlash=new Set();lastSig="";render()},2400)}
    else{bnote="Not a BINGO yet. Mark every called number in a pattern first.";bBad=true;setTimeout(()=>{bBad=false;lastSig="";render()},1000)}}}
   w.append(bcHead(),
   h("div","card5",null,g=>{[..."BINGO"].forEach(l=>g.append(h("b",0,l)));card.forEach((n,i)=>g.append(h("button","cell"+(i===12?" on star":bmarks.has(i)?" on":"")+(bFlash.has(i)?" winf":""),i===12?"★":n,c=>{c.type="button";c.disabled=i===12||S.done||bmarks.has(i);c.setAttribute("aria-pressed",i===12||bmarks.has(i)?"true":"false");c.onclick=()=>{if(bmarks.has(i))return;if(S.called.includes(n))bmarks.add(i);else{bnote="Number "+n+" hasn\u2019t been called yet";lastSig="";render();const el=document.querySelectorAll(".card5 button.cell")[i];if(el){el.classList.add("nope");setTimeout(()=>el.classList.remove("nope"),1000)}if(navigator.vibrate)try{navigator.vibrate(120)}catch(e){}return}bnote="";lastSig="";render()}})))}),
   bnote?h("p","bad",bnote):h("p","mut","Tap a number on your card when it is called."),S.done?h("div","win","🎉 Game over!"):btn("BINGO!",()=>R.emit("a",{k:"bg",id:myId,n:myName,card,mk:[...bmarks]}).catch(()=>{}),"btn big"+(bBad?" nope":"")),pwall());
   if(S.msg)w.append(h("p","mut",S.msg))}} else{if(giRd!==S.rd){GI.value="";giRd=S.rd}if(S.dr===myId){if(rdSeen!==S.rd){wipe(PC,PS);rdSeen=S.rd;pend=[]}
   w.append(h("h3",0,S.ph==="d"?"Draw: "+S.w:"Round over: \u201c"+S.w+"\u201d"));
   if(S.ph==="d")w.append(drawTools());
   w.append(PC);if(S.ph==="d")w.append(h("p","mut","Keep drawing! The host will reveal when it\u2019s time."));else w.append(h("div","refpic",null,d=>d.append(refPic(S.w))))}
  else if(S.ph==="d")w.append(h("h3",0,(S.pl[S.dr]?S.pl[S.dr].n:"Someone")+" is drawing"),(myGuessRd===S.rd||(S.gd||[]).includes(myId))?h("p","mut","You guessed \u201c"+(myGuessRd===S.rd?myGuess:"")+"\u201d \u2713 One guess per round. Waiting for the others\u2026"):h("p","mut","One guess per round, so make it count. Watch the TV and type your guess."),...((myGuessRd===S.rd||(S.gd||[]).includes(myId))?[]:[GI,btn("Guess",sendG,"btn big")]));
  else w.append(h("h3",0,"The word was \u201c"+S.w+"\u201d"),h("p","mut",S.by?S.by+" got it! \ud83c\udf89":S.fd?(S.pl[S.dr]?S.pl[S.dr].n:"The drawer")+" finished drawing":"Time\u2019s up!"),refPic(S.w))}
 return w}

/* phone drawing */
let cc="#ff4fd8",wheelOpen=false;
const hsv2hex=(hh,ss,vv)=>{const f=n=>{const k=(n+hh/60)%6;return vv-vv*ss*Math.max(0,Math.min(k,4-k,1))};return "#"+[f(5),f(3),f(1)].map(x=>Math.round(x*255).toString(16).padStart(2,"0")).join("")};
const hex2hsv=c=>{const r=parseInt(c.slice(1,3),16)/255,g=parseInt(c.slice(3,5),16)/255,b=parseInt(c.slice(5,7),16)/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn;let hh=0;if(d){hh=mx===r?((g-b)/d)%6:mx===g?(b-r)/d+2:(r-g)/d+4;hh=(hh*60+360)%360}return{h:hh,s:mx?d/mx:0,v:mx}};
function colourWheel(onPick){const S0=hex2hsv(cc);let hh=S0.h,ss=S0.s,vv=Math.max(.35,S0.v);const N=168,cv=h("canvas","cwheel"),g=cv.getContext("2d"),sl=h("input","cval");cv.width=cv.height=N;cv.setAttribute("aria-label","Colour wheel");
 sl.type="range";sl.min=20;sl.max=100;sl.value=Math.round(vv*100);sl.setAttribute("aria-label","Brightness");
 const sw=h("span","cprev");
 const paintW=()=>{const im=g.createImageData(N,N),R0=N/2;for(let y=0;y<N;y++)for(let x=0;x<N;x++){const dx=x-R0+.5,dy=y-R0+.5,r=Math.hypot(dx,dy),o=(y*N+x)*4;if(r>R0){im.data[o+3]=0;continue}const a=(Math.atan2(dy,dx)*180/Math.PI+360)%360,c=hsv2hex(a,Math.min(1,r/(R0-1)),vv);im.data[o]=parseInt(c.slice(1,3),16);im.data[o+1]=parseInt(c.slice(3,5),16);im.data[o+2]=parseInt(c.slice(5,7),16);im.data[o+3]=255}g.putImageData(im,0,0);
  const px=R0+Math.cos(hh*Math.PI/180)*ss*(R0-1),py=R0+Math.sin(hh*Math.PI/180)*ss*(R0-1);g.lineWidth=3;g.strokeStyle="#fff";g.beginPath();g.arc(px,py,8,0,7);g.stroke();g.lineWidth=1.5;g.strokeStyle="#000";g.beginPath();g.arc(px,py,10,0,7);g.stroke()};
 const apply=()=>{cc=hsv2hex(hh,ss,vv);sw.style.background=cc;paintW();onPick(cc)};
 const at=e=>{const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*N-N/2,y=(e.clientY-r.top)/r.height*N-N/2,d=Math.hypot(x,y);hh=(Math.atan2(y,x)*180/Math.PI+360)%360;ss=Math.min(1,d/(N/2-1));apply()};
 let down=false;cv.onpointerdown=e=>{down=true;try{cv.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault();at(e)};cv.onpointermove=e=>{if(down)at(e)};cv.onpointerup=cv.onpointercancel=()=>{down=false};
 sl.oninput=()=>{vv=sl.value/100;apply()};sw.style.background=cc;paintW();
 return h("div","cpop",null,p=>p.append(cv,h("div","crow",null,r=>r.append(h("span","clab","Dark"),sl,h("span","clab","Light"),sw))))}
function drawTools(){return h("div","dtools",null,t=>{const sw=[],er=h("button","dt"+(col===ERASE?" on":""),"🧽 Eraser"),wb=h("button","sw swheel"+(wheelOpen?" open":""),null,b=>{b.type="button";b.setAttribute("aria-label","More colours: colour wheel")}),pop=h("div","cwrap"),isCustom=()=>col!==ERASE&&!COL.includes(col),mark=()=>{sw.forEach((b,i)=>b.classList.toggle("on",col===COL[i]));er.classList.toggle("on",col===ERASE);wb.classList.toggle("on",isCustom());wb.style.setProperty("--cc",cc)},
  showPop=()=>{pop.replaceChildren();if(wheelOpen)pop.append(colourWheel(c=>{flush();col=c;mark()}))};
 COL.forEach((c,i)=>{const b=h("button","sw"+(col===c?" on":""),null,e=>{e.style.background=c;e.setAttribute("aria-label","Colour "+(i+1));e.onclick=()=>{flush();col=c;mark()}});sw.push(b)});
 wb.onclick=()=>{wheelOpen=!wheelOpen;wb.classList.toggle("open",wheelOpen);if(wheelOpen){flush();col=cc}mark();showPop()};
 er.onclick=()=>{flush();col=ERASE;mark()};
 mark();showPop();
 t.append(h("div","row",null,r=>{sw.forEach(b=>r.append(b));r.append(wb)}),pop,h("div","row",null,r=>r.append(er,btn("🗑 Clear all",()=>{pend=[];wipe(PC,PS);R.emit("a",{k:"c",id:myId}).catch(()=>{})},"btn alt small dt"))))})}
let pend=[],first=false,startF=false,col=COL[0],pen=false;
const canDraw=()=>!host&&S.g==="draw"&&S.dr===myId&&S.ph==="d";
function pt(e){const r=PC.getBoundingClientRect();return[Math.round((e.clientX-r.left)/r.width*1e3)/1e3,Math.round((e.clientY-r.top)/r.height*1e3)/1e3]}
function flush(){if(!pend.length||!R)return;R.emit("a",{k:"d",id:myId,n:startF?1:0,c:col,p:pend}).catch(()=>{});pend=[];startF=false}
PC.onpointerdown=e=>{if(!canDraw())return;pen=true;first=true;PC.setPointerCapture(e.pointerId);mv(e)};
PC.onpointermove=e=>{if(pen)mv(e)};
PC.onpointerup=PC.onpointercancel=()=>{pen=false;flush()};
function mv(e){const p=pt(e);paint(PC,PS,[p],first,col);pend.push(p);if(first){startF=true;first=false}}
setInterval(flush,120);
/* ---------- admin overrides (managed from the Settings page, stored on this device) ---------- */
const ADM={get(){try{return JSON.parse(localStorage.getItem("fa_admin")||"{}")||{}}catch(e){return{}}},set(o){try{localStorage.setItem("fa_admin",JSON.stringify(o));return true}catch(e){return false}}};
const BASE={};
function applyAdmin(){const A=ADM.get(),ks=Object.keys(TH),g=(f,k)=>(A[f]&&A[f][k])||[];
 if(!BASE.q){BASE.q={};BASE.w={};ks.forEach(k=>{BASE.q[k]=TH[k].q;BASE.w[k]=TH[k].w});BASE.q.bw=QB.slice();BASE.q.cu=[];BASE.bki=JSON.parse(JSON.stringify(BKI));BASE.bkv=BKV.slice();BASE.yt={...YTM}}
 ks.forEach(k=>{const q=BASE.q[k].filter(x=>!g("qd",k).includes(x[0])).concat(g("qa",k));TH[k].q=q.length?q:BASE.q[k];
  const wd=g("wd",k).map(x=>x.toLowerCase()),w=BASE.w[k].filter(x=>!wd.includes(x.toLowerCase())).concat(g("wa",k));TH[k].w=w.length?w:BASE.w[k]});
 const bq=BASE.q.bw.filter(x=>!g("qd","bw").includes(x[0])).concat(g("qa","bw"));QB.length=0;QB.push(...(bq.length?bq:BASE.q.bw));
 CU.length=0;CU.push(...g("qa","cu"));CUN=(A.cn||"").trim()||"Custom Trivia";
 const ci=GAMES.findIndex(x=>x[2]==="cu");if(ci>=0)GAMES.splice(ci,1);if(CU.length>=CUMIN)GAMES.push(["\u2728",CUN,"cu"]);
 Object.keys(BASE.bki).forEach(k=>{const l=BASE.bki[k].filter(x=>!g("bd",k).includes(x)).concat(g("ba",k));BKI[k]=l.length?l:BASE.bki[k]});
 const v=BASE.bkv.filter(x=>!(A.vd||[]).includes(x)).concat(A.va||[]);BKV.length=0;BKV.push(...(v.length?v:BASE.bkv));
 ks.forEach(k=>{if(A.yt&&A.yt[k])YTM[k]=A.yt[k];else if(BASE.yt[k])YTM[k]=BASE.yt[k];else delete YTM[k]});
 if(typeof curTh!=="undefined"&&TH[curTh]){/* a trivia game in progress keeps its own question list */if(!(host&&S&&(S.g==="trivia"||S.g==="qpick")))Q=TH[curTh].q;W=TH[curTh].w}}
function openAdmin(){if(window.faAdmin)return window.faAdmin();const s=document.createElement("script");s.src="admin.js?t="+Date.now();s.onload=()=>window.faAdmin&&window.faAdmin();s.onerror=()=>alert("Couldn’t load the settings page.");document.head.append(s)}
applyAdmin();
landing();
bkRefresh();
