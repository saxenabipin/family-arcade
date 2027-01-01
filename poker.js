/* Family Arcade: Poker (Texas Hold'em and Omaha). Play chips only, no real money.
   Public table state lives in S.pk (broadcast to everyone). Hole cards stay in PKH on the TV
   and are sent to each phone privately with the "pv" event. */
const PKBUY=50; /* 50 chips per buy-in. Play chips only, no money values are shown anywhere */
const PKRN=["2","3","4","5","6","7","8","9","10","J","Q","K","A"];
const PKRW=["Two","Three","Four","Five","Six","Seven","Eight","Nine","Ten","Jack","Queen","King","Ace"];
const PKRP=["Twos","Threes","Fours","Fives","Sixes","Sevens","Eights","Nines","Tens","Jacks","Queens","Kings","Aces"];
const pkRank=c=>c%13,pkSuit=c=>(c/13)|0;
const pkSign=n=>(n>0?"+":n<0?"−":"")+Math.abs(n);

/* ---------- engine: hand evaluation ---------- */
function pkEv5(c){const r=c.map(pkRank).sort((a,b)=>b-a),fl=c.every(x=>pkSuit(x)===pkSuit(c[0]));
 let sh=-1;if(new Set(r).size===5){if(r[0]-r[4]===4)sh=r[0];else if(r[0]===12&&r[1]===3)sh=3}
 const n={};r.forEach(x=>n[x]=(n[x]||0)+1);const g=Object.keys(n).map(Number).sort((a,b)=>n[b]-n[a]||b-a),sg=g.map(x=>n[x]).join("");
 let cat,k;
 if(sh>=0&&fl){cat=8;k=[sh]}else if(sg==="41"){cat=7;k=g}else if(sg==="32"){cat=6;k=g}else if(fl){cat=5;k=r}else if(sh>=0){cat=4;k=[sh]}
 else if(sg==="311"){cat=3;k=g}else if(sg==="221"){cat=2;k=g}else if(sg==="2111"){cat=1;k=g}else{cat=0;k=r}
 let s=cat;for(let i=0;i<5;i++)s=s*16+(k[i]||0);return s}
function pkComb(a,k,f,st=0,cur=[]){if(cur.length===k){f(cur.slice());return}for(let i=st;i<=a.length-(k-cur.length);i++){cur.push(a[i]);pkComb(a,k,f,i+1,cur);cur.pop()}}
/* best five-card hand: Hold'em uses any five of seven, Omaha must use exactly two hole cards and three board cards */
function pkBest(hole,board,omaha){let best=-1,bc=null;const t=c=>{const s=pkEv5(c);if(s>best){best=s;bc=c}};
 if(omaha){if(board.length<3||hole.length<2)return null;pkComb(hole,2,a=>pkComb(board,3,b=>t(a.concat(b))))}
 else{const a=hole.concat(board);if(a.length<5)return null;pkComb(a,5,t)}
 return{s:best,c:bc}}
function pkName(s){const k=[];let x=s;for(let i=0;i<5;i++){k.unshift(x%16);x=(x-x%16)/16}const R=i=>PKRW[k[i]],P=i=>PKRP[k[i]];
 return[R(0)+" High","Pair of "+P(0),"Two Pair, "+P(0)+" and "+P(1),"Three of a Kind, "+P(0),"Straight, "+R(0)+" high","Flush, "+R(0)+" high","Full House, "+P(0)+" over "+P(1),"Four of a Kind, "+P(0),k[0]===12?"Royal Flush":"Straight Flush, "+R(0)+" high"][x]}
function pkPre(h){if(h.length!==2)return"";const a=pkRank(h[0]),b=pkRank(h[1]),hi=Math.max(a,b),lo=Math.min(a,b);
 if(a===b)return"Pocket "+PKRP[a];return PKRW[hi]+"-"+PKRW[lo]+(pkSuit(h[0])===pkSuit(h[1])?" suited":"")}
const pkRnd=()=>crypto.getRandomValues(new Uint32Array(1))[0]/4294967296;
function pkDeck(){const d=Array.from({length:52},(_,i)=>i);for(let i=51;i>0;i--){const j=Math.floor(pkRnd()*(i+1));[d[i],d[j]]=[d[j],d[i]]}return d}
/* main pot and side pots from what each player put in; folded players leave their chips behind but cannot win them */
function pkPots(P,ids){const lv=[...new Set(ids.map(i=>P[i].tot).filter(x=>x>0))].sort((a,b)=>a-b),pots=[];let prev=0;
 lv.forEach(L=>{let amt=0;ids.forEach(i=>amt+=Math.max(0,Math.min(P[i].tot,L)-prev));const el=ids.filter(i=>!P[i].f&&P[i].tot>=L);
  if(!el.length&&pots.length)pots[pots.length-1].amt+=amt;else pots.push({amt,el});prev=L});return pots}

/* ---------- host game logic ---------- */
let PKH={hole:{},deck:[]},pkT=null,pkIv=null,pkCdI=null,PKSYNC=false,PKQ=null;
const pkClr=()=>{clearTimeout(pkT);pkT=null;PKQ=null;clearInterval(pkIv);pkIv=null;clearInterval(pkCdI);pkCdI=null};
const pkWait=(f,ms,tag)=>{if(PKSYNC){if(tag==="next")PKQ=f;else f();return}clearTimeout(pkT);pkT=setTimeout(()=>{if(S.g==="poker")f()},ms)};
const pkUp=()=>{const K=S.pk;K.k++;K.pot=K.seats.reduce((a,i)=>a+(K.P[i].tot||0),0);up()};
const pkCan=id=>{const p=S.pk.P[id];return!!p&&p.in&&!p.f&&!p.ai&&!p.gone};
const pkAlive=()=>S.pk.seats.filter(i=>S.pk.P[i].in&&!S.pk.P[i].f);
const pkNm=id=>S.pl[id]?S.pl[id].n:(S.pk.P[id]&&S.pk.P[id].n)||"Player";
function pkOpen(){S.g="poker";const ids=Object.keys(S.pl);S.pk={k:0,ph:"setup",v:"holdem",N:0,sel:ids.length<=8?ids.slice():[],seats:[],P:{},hn:0,b:[],pot:0};up()}
function pkSend(){if(!S.pk||S.g!=="poker"||!R)return;S.pk.seats.forEach(id=>{const h=PKH.hole[id];if(h&&S.pk.P[id]&&S.pk.P[id].in)R.emit("pv",{to:id,hn:S.pk.hn,h}).catch(()=>{})})}
function pkStart(){const K=S.pk,ids=K.sel.filter(i=>S.pl[i]);if(ids.length<2||ids.length>8)return;
 const sh=ids.slice();for(let i=sh.length-1;i>0;i--){const j=Math.floor(pkRnd()*(i+1));[sh[i],sh[j]]=[sh[j],sh[i]]}
 K.seats=sh;K.P={};sh.forEach(id=>K.P[id]={n:S.pl[id].n,c:PKBUY,rb:0,bet:0,tot:0,f:false,ai:false,ac:false,in:false,gone:false,act:"",w:0,sh:null});
 K.btn=Math.floor(pkRnd()*sh.length);K.hn=0;K.lg="";snap();pkClr();pkIv=setInterval(pkSend,2000);pkDeal()}
function pkDeal(){clearTimeout(pkT);const K=S.pk;if(!K||S.g!=="poker")return;const P=K.P;
 const live=K.seats.filter(i=>!P[i].gone),el=live.filter(i=>P[i].c>0);
 if(live.length<2){finish();return}
 if(el.length<2){K.ph="wait";K.tn="";K.nx=0;pkUp();return}
 K.hn++;K.ph="play";K.st="pre";K.b=[];K.res=null;K.tn="";K.nx=0;K.pz=0;K.cur=0;
 K.seats.forEach(i=>Object.assign(P[i],{bet:0,tot:0,f:false,ai:false,ac:false,in:!P[i].gone&&P[i].c>0,act:"",w:0,sh:null}));
 const n=K.seats.length,nxIn=i=>{let j=i;do{j=(j+1)%n}while(!P[K.seats[j]].in);return j};
 K.btn=nxIn(K.btn);const inn=K.seats.filter(i=>P[i].in);
 const bl=[1,2];K.bl=bl;
 let sb,bb;if(inn.length===2){bb=K.seats[K.btn];sb=inn.find(x=>x!==bb)}else{const a=nxIn(K.btn);sb=K.seats[a];bb=K.seats[nxIn(a)]}
 const post=(id,a)=>{const p=P[id],x=Math.min(a,p.c);p.c-=x;p.bet+=x;p.tot+=x;if(p.c===0)p.ai=true};
 post(sb,bl[0]);post(bb,bl[1]);P[sb].act="Small blind "+P[sb].bet;P[bb].act="Big blind "+P[bb].bet;K.sb=sb;K.bb=bb;
 K.cur=Math.max(P[sb].bet,P[bb].bet);K.mr=bl[1];
 const d=pkDeck(),per=K.v==="omaha"?4:2;PKH.hole={};inn.forEach(i=>PKH.hole[i]=[]);for(let r=0;r<per;r++)inn.forEach(i=>PKH.hole[i].push(d.pop()));PKH.deck=d;
 K.lg="Hand "+K.hn+": blinds "+bl[0]+"/"+bl[1];pkSnd("shuffle");pkSend();pkAfter(K.seats.indexOf(bb))}
/* who acts next after seat index `from`: someone who still owes chips, or has not yet had a turn (only while 2+ players can still bet) */
function pkNextAct(from){const K=S.pk,P=K.P,n=K.seats.length,can=K.seats.filter(pkCan).length;
 for(let j=1;j<=n;j++){const id=K.seats[(from+j)%n],p=P[id];if(pkCan(id)&&(p.bet<K.cur||(!p.ac&&can>=2)))return id}return""}
function pkAfter(from){const K=S.pk,al=pkAlive();
 if(al.length===1){pkCollect();pkWin1(al[0]);return}
 const nx=pkNextAct(from);if(nx){K.tn=nx;pkUp();return}
 pkStreetEnd()}
function pkCollect(){const K=S.pk;K.seats.forEach(i=>{const p=K.P[i];p.bet=0;p.ac=false;if(!p.f&&!p.ai)p.act=""});K.cur=0;K.mr=K.bl[1]}
function pkStreetEnd(){const K=S.pk;pkCollect();K.tn="";
 if(K.st==="river"){pkUp();pkWait(pkShow,1100);return}
 pkUp();pkWait(pkStreet,900)}
function pkReveal(){const K=S.pk;pkAlive().forEach(i=>{if(!K.P[i].sh)K.P[i].sh=PKH.hole[i].slice()})}
function pkStreet(){const K=S.pk,d=PKH.deck;d.pop();const nx={pre:"flop",flop:"turn",turn:"river"}[K.st],cnt=K.st==="pre"?3:1;for(let i=0;i<cnt;i++)K.b.push(d.pop());K.st=nx;pkSnd("deal");
 const can=K.seats.filter(pkCan);
 if(can.length>=2){K.seats.forEach(i=>{if(K.P[i].act&&!K.P[i].f&&!K.P[i].ai)K.P[i].act=""});K.tn=pkNextAct(K.btn);pkUp()}
 else{pkReveal();pkUp();pkWait(pkStreetEnd,1500)}}
function pkPay(p,x){p.c-=x;p.bet+=x;p.tot+=x;if(p.c===0)p.ai=true}
function pkAct(id,k,amt){const K=S.pk;if(!K||K.ph!=="play"||K.tn!==id)return;const p=K.P[id],need=Math.max(0,K.cur-p.bet);let lab;
 if(k==="r"&&p.bet+p.c<=K.cur)k="c";
 if(k==="f"){p.f=true;lab="Fold";pkSnd("fold")}
 else if(k==="c"){const x=Math.min(need,p.c);pkPay(p,x);lab=need===0?"Check":p.ai?"All-in "+p.bet:"Call "+x;pkSnd(need===0?"check":p.ai?"allin":"chip",x)}
 else if(k==="r"){const max=p.bet+p.c,min=Math.min(K.cur+K.mr,max);let to=Math.floor(+amt)||0;if(to>=max)to=max;else if(to<min)to=min;
  const bet0=K.cur===0,add=to-p.bet;pkPay(p,add);const inc=to-K.cur;if(inc>=K.mr){K.mr=inc;K.seats.forEach(i=>{if(i!==id)K.P[i].ac=false})}K.cur=to;
  lab=p.ai?"All-in "+to:(bet0?"Bet ":"Raise to ")+to;pkSnd(p.ai?"allin":"chip",add)}
 else return;
 p.ac=true;p.act=lab;K.lg=pkNm(id)+": "+lab;pkAfter(K.seats.indexOf(id))}
function pkWin1(id){const K=S.pk,P=K.P,amt=K.pot=K.seats.reduce((a,i)=>a+P[i].tot,0);P[id].c+=amt;P[id].w=amt;
 K.res={w:[{id,amt,h:""}],msg:pkNm(id)+" wins "+amt+" chips. Everyone else folded.",hl:[],show:[]};pkEnd()}
function pkShow(){const K=S.pk,P=K.P,om=K.v==="omaha";K.st="show";K.tn="";pkReveal();
 const ids=K.seats.filter(i=>P[i].in),ev={};pkAlive().forEach(i=>ev[i]=pkBest(PKH.hole[i],K.b,om));
 const won={},hand={},hl=new Set();
 pkPots(P,ids).forEach(po=>{if(!po.amt)return;const el=po.el.length?po.el:pkAlive();let m=-1;el.forEach(i=>m=Math.max(m,ev[i].s));const w=el.filter(i=>ev[i].s===m),sh=Math.floor(po.amt/w.length);let rem=po.amt-sh*w.length;
  const ord=K.seats.map((_,j)=>K.seats[(K.btn+1+j)%K.seats.length]).filter(i=>w.includes(i));
  ord.forEach(i=>{const x=sh+(rem-->0?1:0);won[i]=(won[i]||0)+x;hand[i]=pkName(ev[i].s);ev[i].c.forEach(c=>hl.add(c))})});
 Object.keys(won).forEach(i=>{P[i].c+=won[i];P[i].w=won[i]});
 const ws=Object.keys(won).map(id=>({id,amt:won[id],h:hand[id]}));
 K.res={w:ws,msg:ws.map(x=>pkNm(x.id)+" wins "+x.amt+" with "+x.h).join(" · "),hl:[...hl],show:pkAlive().map(i=>({id:i,h:pkName(ev[i].s)}))};pkEnd()}
function pkEnd(){const K=S.pk;K.ph="between";K.tn="";K.seats.forEach(i=>{K.P[i].bet=0});K.cur=0;K.lg=K.res.msg;pkSnd("win");
 const ms=10000;K.pz=0;K.nx=Date.now()+ms;if(host&&typeof applause==="function"){applause();setTimeout(applause,2400)}pkUp();pkWait(()=>pkDeal(),ms,"next")}
function pkPause(){const K=S.pk;if(!K||K.ph!=="between"||K.pz)return;clearTimeout(pkT);pkT=null;PKQ=null;K.pz=1;K.nx=0;pkUp()}
function pkNow(){const K=S.pk;if(!K||K.ph!=="between")return;pkClr();pkIv=setInterval(pkSend,2000);pkDeal()}
function pkHostFold(){const K=S.pk;if(K&&K.ph==="play"&&K.tn){K.lg="Host folded for "+pkNm(K.tn);pkAct(K.tn,"f")}}
function pkRebuy(id){const K=S.pk,p=K&&K.P[id];if(!p||p.gone||p.c>0||(K.ph==="play"&&p.in))return;p.c+=PKBUY;p.rb++;p.act="Rebuy";K.lg=pkNm(id)+" rebuys "+PKBUY+" chips (rebuy #"+p.rb+")";pkSnd("chip");if(K.ph==="wait")pkDeal();else pkUp()}
function pkOnA(id,d){const K=S.pk;if(!K||!K.P[id]||K.ph==="setup")return;
 if(d.a==="rb")pkRebuy(id);else if(d.a==="f"||d.a==="c"||d.a==="r")pkAct(id,d.a,d.x)}
function pkDrop(id){const K=S.pk;if(!K)return;K.sel=(K.sel||[]).filter(x=>x!==id);const p=K.P&&K.P[id];if(!p||p.gone)return;
 const wasTurn=K.ph==="play"&&K.tn===id,live=K.ph==="play"&&p.in&&!p.f;p.gone=true;
 if(K.ph==="setup"||!K.seats.includes(id))return;
 if(wasTurn){pkAct(id,"f");return}
 if(live){p.f=true;p.act="Left";const al=pkAlive();if(al.length===1){pkCollect();pkWin1(al[0]);return}if(!K.tn||!pkCan(K.tn)){pkAfter(K.seats.indexOf(id));return}}
 if(!live)p.in=false;if(K.seats.filter(i=>!K.P[i].gone).length<2&&K.ph!=="play"){finish();return}pkUp()}
/* final points: profit in chips x 10 (nothing for a loss). A hand cut short by finishing early gives back what was bet in it. */
function pkScore(){const K=S.pk;if(!K||!K.seats.length)return;
 if(K.ph==="play")K.seats.forEach(i=>{const p=K.P[i];if(p.in){p.c+=p.tot;p.tot=0;p.bet=0}});
 const rows=K.seats.filter(id=>!K.P[id].gone).map(id=>{const p=K.P[id],net=p.c-PKBUY*(1+p.rb);return{id,n:p.n,net,p}}).sort((a,b)=>b.net-a.net);
 rows.forEach(r=>{if(S.pl[r.id])S.pl[r.id].s=(S.pl[r.id].s||0)+Math.max(0,r.net)*10});
 K.fin=rows.map(r=>({n:r.n,a:(S.pl[r.id]||{}).a||0,net:r.net,rb:r.p.rb,c:r.p.c}))}
const pkTable2=rows=>h("div","pkres"+(rows.length<=4?" pkfew":""),null,w=>{w.append(h("div","pkres-t","Poker results"));
 const t=h("table","pkrt");t.append(h("thead",0,null,th=>th.append(h("tr",0,null,r=>["#","Player","Rebuys","Invested","Final chips","Win / Loss","Points"].forEach((x,i)=>r.append(h("th",i>1?"pkrn":"",x)))))));
 const tb=h("tbody");rows.forEach((r,i)=>{const inv=PKBUY*(1+r.rb),cls=r.net>0?"pkup":r.net<0?"pkdn":"pkzz";
  tb.append(h("tr",cls,null,tr=>tr.append(h("td","",String(i+1)),h("td","",null,d=>d.append(h("div","pkrtn",null,x=>x.append(av(r.a,rows.length<=4?56:42),h("span",0,r.n))))),h("td","pkrn",String(r.rb)),h("td","pkrn",inv+" chips"),h("td","pkrn",r.c+" chips"),
   h("td","pkrn pkwl",pkSign(r.net)+" chips"),h("td","pkrn",String(Math.max(0,r.net)*10)))))});
 t.append(tb);w.append(t)});
const pkFin=()=>{const K=S.pk;if(!K||!K.fin)return null;const col=["#f5b942","#5ec8ff","#ff6fa8","#9b8cff","#22c7b8","#ff9f43","#b8f15b","#ff5d5d"];
 return K.fin.map((r,i)=>({n:r.n,s:pkSign(r.net)+" chips"+(r.rb?" · "+r.rb+" rebuy"+(r.rb>1?"s":""):""),c:col[i%col.length]}))};

/* ---------- sounds (TV only, honours the speaker mute) ---------- */
/* ---------- sounds: all synthesized in the browser (no audio files, nothing to download or license) ----------
   Real card and chip noises are short broadband clicks that ring through a few resonances, so each sound below
   is a burst of noise pushed through band-pass filters, with random pitch and timing so no two clacks match. */
const pkNb=new WeakMap();
function pkNoise(c){let b=pkNb.get(c);if(!b){const sr=c.sampleRate;b=c.createBuffer(1,sr,sr);const a=b.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1;pkNb.set(c,b)}return b}
/* one resonant click: noise burst -> band-pass filters -> exponential decay */
function pkRing(c,out,t,fs,q,dec,vol){const src=c.createBufferSource();src.buffer=pkNoise(c);const g=c.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol,t+.0008);g.gain.exponentialRampToValueAtTime(.0001,t+dec);
 fs.forEach(f=>{const bp=c.createBiquadFilter();bp.type="bandpass";bp.frequency.value=f;bp.Q.value=q;const m=c.createGain();m.gain.value=1/fs.length*1.8;src.connect(bp);bp.connect(m);m.connect(g)});
 g.connect(out);src.start(t,Math.random()*.5,dec+.02)}
/* a soft filtered-noise swish, used for card slides and the riffle */
function pkSwish(c,out,t,dur,f0,f1,vol,q){const src=c.createBufferSource();src.buffer=pkNoise(c);const bp=c.createBiquadFilter();bp.type="bandpass";bp.Q.value=q||1.1;bp.frequency.setValueAtTime(f0,t);bp.frequency.exponentialRampToValueAtTime(f1,t+dur);
 const g=c.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol,t+dur*.25);g.gain.exponentialRampToValueAtTime(.0001,t+dur);src.connect(bp);bp.connect(g);g.connect(out);src.start(t,Math.random()*.5,dur+.02)}
/* one ceramic poker chip landing on the chips below it */
function pkClack(c,out,t,v){const r=()=>.94+Math.random()*.12;pkRing(c,out,t,[2900*r(),4300*r(),6200*r()],9,.05,.9*v);pkRing(c,out,t,[1400*r(),1900*r()],6,.035,.5*v);
 const o=c.createOscillator(),g=c.createGain();o.type="sine";o.frequency.setValueAtTime(620*r(),t);o.frequency.exponentialRampToValueAtTime(330,t+.04);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.22*v,t+.002);g.gain.exponentialRampToValueAtTime(.0001,t+.05);o.connect(g);g.connect(out);o.start(t);o.stop(t+.06)}
/* chips pushed into the pot: a short run of clacks, longer for bigger bets, plus a slide for all-in */
function pkChipsSnd(c,out,t,amt,allin){const n=allin?9:Math.max(2,Math.min(6,2+Math.floor(Math.sqrt(Math.max(0,amt||0))/2.2)));let x=t;
 for(let i=0;i<n;i++){pkClack(c,out,x,(.55+Math.random()*.45)*(1-i*.04));x+=.028+Math.random()*.045}
 if(allin)pkSwish(c,out,t,.35,3500,1200,.25,.8)}
/* riffle shuffle: two halves of the deck interleaving, faster and faster, then a bridge and a tap on the felt */
function pkShuffleSnd(c,out,t){let x=t,gap=.042;const n=30;
 pkSwish(c,out,t-.01,.08,2000,5000,.18);
 for(let i=0;i<n;i++){pkRing(c,out,x,[2600+Math.random()*1800,5200+Math.random()*1500],4,.012+Math.random()*.008,.34+Math.random()*.22);x+=gap;gap=Math.max(.011,gap*.94)}
 x+=.07;pkSwish(c,out,x,.22,1600,5200,.3,.9);
 for(let i=0;i<9;i++){pkRing(c,out,x+.03+i*.016,[3000+Math.random()*1500,5600],4,.012,.26)}
 x+=.3;pkRing(c,out,x,[900,1500,2400],5,.05,.55);pkRing(c,out,x+.012,[500,800],3,.07,.35);return x+.1-t}
function pkSnd(k,amt){if(!host)return;const c=ac();if(!c)return;pkSndOn(c,c.destination,c.currentTime,k,amt)}
function pkSndOn(c,out,t,k,amt){
 const m=c.createGain();m.gain.value=2;m.connect(out);out=m;
 if(k==="shuffle")pkShuffleSnd(c,out,t+.02);
 else if(k==="deal"){pkSwish(c,out,t,.12,5200,2200,.32,1.2);pkRing(c,out,t+.1,[2400,4800],5,.02,.3)}
 else if(k==="chip")pkChipsSnd(c,out,t,amt,false);
 else if(k==="allin")pkChipsSnd(c,out,t,amt,true);
 else if(k==="check"){pkRing(c,out,t,[700,1300],5,.05,.5);pkRing(c,out,t+.12,[700,1300],5,.05,.4)}
 else if(k==="fold")pkSwish(c,out,t,.22,4200,1500,.3,.9)
 else if(k==="win"){[523,659,784,1047].forEach((f,i)=>tone(c,f,t+i*.1,.35,"triangle",.1));pkChipsSnd(c,out,t+.05,24,false)}}

/* ---------- graphics: cards, chips (all drawn with SVG and CSS, no image files) ---------- */
const PKCOL=["#17171c","#c8102e","#c8102e","#17171c"];
let pkDefsOk=false;
function pkDefs(){if(pkDefsOk||document.getElementById("pkdefs"))return;pkDefsOk=true;
 const INK="#1d1713",SK="#f4d3b0",SKD="#d9a77c",GD="#efbd2c",GDD="#a87a12",BL="#24509c",RD="#c8232c",ER="#f8f4ea",GR="#e6e1d4";
 const hat=(x,y,w,n)=>{let o="";for(let i=0;i<n;i++)o+='<path d="M'+(x+i*w/n)+' '+y+'l'+(w/n*.6)+' '+(w*.9)+'" />';return o};
 const eye=(x,y,fl)=>'<path d="M'+(x-5)+' '+y+'q5-4 10 0q-5 3-10 0Z" fill="#fff" stroke="'+INK+'" stroke-width="1.2"/><circle cx="'+(x+(fl||0))+'" cy="'+y+'" r="1.9" fill="#2b1b10"/><path d="M'+(x-6)+' '+(y-4)+'q6-4 12 0" stroke="'+INK+'" stroke-width="1.6" fill="none" stroke-linecap="round"/>';
 const nose='<path d="M81 56q-3 8 1.5 11q-3 1.5-6-.5" stroke="'+SKD+'" stroke-width="2" fill="none" stroke-linecap="round"/>';
 const gem=(x,y,c)=>'<circle cx="'+x+'" cy="'+y+'" r="2.6" fill="'+c+'" stroke="'+INK+'" stroke-width="1"/>';
 const ermine=(x,y)=>'<path d="M'+x+' '+y+'v5M'+(x-2)+' '+(y+2)+'h4" stroke="'+INK+'" stroke-width="1.4"/>';
 const half=(t,M,A)=>{const st=' stroke="'+INK+'" stroke-width="2.4" stroke-linejoin="round"';
  const hatch=(d)=>'<path d="'+d+'" stroke="'+INK+'" stroke-width=".9" opacity=".45" fill="none"/>';
  const body='<path d="M16 130V114C16 102 34 92 56 88H104C126 92 144 102 144 114V130Z" fill="'+M+'"'+st+'/>'
   +'<path d="M80 96V130" stroke="'+GD+'" stroke-width="6"/><path d="M80 96V130" stroke="'+INK+'" stroke-width=".8" stroke-dasharray="2 4"/>'
   +'<path d="M26 124L42 100M38 130L54 104M134 124L118 100M122 130L106 104" stroke="'+A+'" stroke-width="5" opacity=".9"/>'
   +hatch("M22 126Q32 110 46 104M138 126Q128 110 114 104M32 130Q48 114 62 108");
  if(t===2){ // King
   return '<path d="M126 128L130 52" stroke="'+INK+'" stroke-width="7" stroke-linecap="round"/><path d="M126 128L130 52" stroke="#cfd6df" stroke-width="3.6" stroke-linecap="round"/><path d="M120 80H140" stroke="'+GDD+'" stroke-width="6" stroke-linecap="round"/><circle cx="130" cy="48" r="4.5" fill="'+GD+'"'+st+'/>'
   +body
   +'<path d="M26 102C48 90 112 90 134 102L128 118C104 106 56 106 32 118Z" fill="'+ER+'"'+st+'/>'+ermine(48,104)+ermine(66,101)+ermine(94,101)+ermine(112,104)+ermine(40,110)+ermine(120,110)
   +'<path d="M54 56C50 84 60 114 80 120C100 114 110 84 106 56C98 76 62 76 54 56Z" fill="'+GR+'"'+st+'/>'
   +'<path d="M58 80Q64 98 76 108M66 84Q72 100 80 112M102 80Q96 98 84 108M94 84Q88 100 80 112" stroke="'+INK+'" stroke-width="1" opacity=".5" fill="none"/>'
   +'<ellipse cx="80" cy="56" rx="20" ry="23" fill="'+SK+'"'+st+'/>'
   +'<path d="M62 50C62 44 66 40 70 40M98 50C98 44 94 40 90 40" stroke="'+GR+'" stroke-width="6" stroke-linecap="round"/>'
   +eye(71,54,1)+eye(89,54,-1)+nose
   +'<path d="M62 66Q71 60 80 66Q89 60 98 66Q90 74 80 69Q70 74 62 66Z" fill="'+GR+'" stroke="'+INK+'" stroke-width="1.6"/>'
   +'<path d="M74 72q6 3 12 0" stroke="'+INK+'" stroke-width="1.6" fill="none"/>'
   +'<path d="M56 44L55 24L67 34L80 18L93 34L105 24L104 44Z" fill="'+GD+'"'+st+'/><path d="M56 44H104V52H56Z" fill="'+M+'"'+st+'/>'
   +gem(64,48,"#fff")+gem(80,48,GD)+gem(96,48,"#fff")+gem(80,31,RD)+'<path d="M80 18V8M75 12H85" stroke="'+INK+'" stroke-width="4.2" stroke-linecap="round"/><path d="M80 18V8M75 12H85" stroke="'+GD+'" stroke-width="2" stroke-linecap="round"/>'
   +'<circle cx="124" cy="110" r="7" fill="'+SK+'"'+st+'/>';}
  if(t===1){ // Queen
   return '<path d="M52 48C38 76 42 108 58 124L102 124C118 108 122 76 108 48Z" fill="#b9732a"'+st+'/>'
   +'<path d="M50 70C46 90 52 106 60 114M110 70C114 90 108 106 100 114" stroke="#7a4410" stroke-width="1.2" opacity=".7" fill="none"/>'
   +body
   +'<path d="M54 92L80 118L106 92C96 88 64 88 54 92Z" fill="'+SK+'"'+st+'/>'
   +'<path d="M50 90C64 112 96 112 110 90" stroke="'+GD+'" stroke-width="6" fill="none"/><path d="M52 94C66 116 94 116 108 94" stroke="'+INK+'" stroke-width="1" fill="none"/>'
   +[62,69,76,84,91,98].map((x,i)=>'<circle cx="'+x+'" cy="'+(103+[0,4,6,6,4,0][i])+'" r="2.8" fill="#fff" stroke="'+INK+'" stroke-width=".9"/>').join("")
   +'<ellipse cx="80" cy="60" rx="19" ry="23" fill="'+SK+'"'+st+'/>'
   +'<path d="M61 56C60 38 100 38 99 56C92 46 68 46 61 56Z" fill="#b9732a"'+st+'/>'
   +eye(72,58,1)+eye(88,58,-1)+nose
   +'<path d="M72 72q8 5 16 0q-8-3-16 0Z" fill="#c0343c" stroke="'+INK+'" stroke-width="1.3"/>'
   +'<circle cx="67" cy="68" r="3.4" fill="#e89a8c" opacity=".6"/><circle cx="93" cy="68" r="3.4" fill="#e89a8c" opacity=".6"/>'
   +'<path d="M58 44L58 28L68 36L80 20L92 36L102 28L102 44Z" fill="'+GD+'"'+st+'/><path d="M58 44H102V50H58Z" fill="'+A+'"'+st+'/>'+gem(80,34,RD)+gem(66,47,"#fff")+gem(94,47,"#fff")+gem(80,47,BL)
   +'<path d="M124 128L120 98" stroke="#3a7a2a" stroke-width="4" stroke-linecap="round"/><path d="M122 112q-12-2-14 6q10 4 14-6ZM122 106q12-4 16 4q-12 4-16-4Z" fill="#4a9a3a"'+' stroke="'+INK+'" stroke-width="1.2"/>'
   +'<circle cx="119" cy="94" r="10" fill="'+RD+'"'+st+'/><path d="M113 94q6-7 12 0q-6 7-12 0ZM119 88q-3 6 0 12" stroke="#7d1018" stroke-width="1.6" fill="none"/>'
   +'<circle cx="112" cy="124" r="6" fill="'+SK+'"'+st+'/>';}
  // Jack
  return '<path d="M118 128L124 46" stroke="'+INK+'" stroke-width="6" stroke-linecap="round"/><path d="M118 128L124 46" stroke="#8a5a2b" stroke-width="3" stroke-linecap="round"/><path d="M124 46L136 56L124 66L112 56Z" fill="#cfd6df"'+st+'/><path d="M124 46V30L130 40Z" fill="#cfd6df"'+st+'/>'
   +'<path d="M54 46C42 70 46 96 58 106L102 106C114 96 118 70 106 46Z" fill="#8a4a1a"'+st+'/>'
   +body
   +'<path d="M56 96L80 124L104 96C94 90 66 90 56 96Z" fill="'+ER+'"'+st+'/>'+'<path d="M70 96L80 108L90 96" stroke="'+GD+'" stroke-width="4" fill="none"/>'
   +'<ellipse cx="80" cy="62" rx="18" ry="22" fill="'+SK+'"'+st+'/>'
   +'<path d="M62 54C64 42 96 42 98 54C92 48 68 48 62 54Z" fill="#8a4a1a"'+st+'/>'
   +eye(72,60,1)+eye(88,60,-1)+nose
   +'<path d="M74 73q6 3 12 0" stroke="'+INK+'" stroke-width="1.8" fill="none" stroke-linecap="round"/>'
   +'<path d="M54 52C50 22 108 14 112 40C104 30 70 28 54 52Z" fill="'+M+'"'+st+'/><path d="M54 52Q82 40 110 46L112 52Q82 46 56 58Z" fill="'+ER+'"'+st+'/>'
   +'<path d="M100 28C132 4 156 30 132 56C144 34 126 24 104 36Z" fill="'+A+'"'+st+'/><path d="M106 32C124 20 138 28 136 40" stroke="'+INK+'" stroke-width=".9" fill="none"/>'+gem(84,38,GD)
   +'<circle cx="122" cy="110" r="6.5" fill="'+SK+'"'+st+'/>'};
 const fig=(t,k)=>{const M=k?RD:BL,A=k?BL:RD;return '<symbol id="pkf'+t+k+'" viewBox="0 0 160 260"><rect x="3" y="3" width="154" height="254" rx="6" fill="url(#pkcr)" stroke="'+INK+'" stroke-width="2.4"/><rect x="9" y="9" width="142" height="242" rx="3" fill="none" stroke="'+GDD+'" stroke-width="1.6"/><g clip-path="url(#pkclip)"><g transform="translate(0 4)">'+half(t,M,A)+'</g><g transform="rotate(180 80 130) translate(0 4)">'+half(t,M,A)+'</g></g><path d="M3 130H157" stroke="'+INK+'" stroke-width="1.6"/></symbol>'};
 const d=document.createElement("div");d.id="pkdefs";d.setAttribute("aria-hidden","true");d.style.cssText="position:absolute;width:0;height:0;overflow:hidden";
 d.innerHTML='<svg width="0" height="0"><defs>'
 +'<linearGradient id="pkcr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fffdf6"/><stop offset="1" stop-color="#f1e4bd"/></linearGradient>'
 +'<pattern id="pkpat" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="22" height="22" fill="#a8202f"/><path d="M0 0H22M0 0V22" stroke="#f3e3c3" stroke-opacity=".5" stroke-width="2"/><circle cx="11" cy="11" r="2.4" fill="#f3e3c3" fill-opacity=".75"/></pattern>'
 +'<symbol id="pks0" viewBox="0 0 100 100"><path d="M50 3C60 24 94 40 94 64C94 78 84 86 72 86C64 86 58 82 54 76C55 88 58 94 66 98H34C42 94 45 88 46 76C42 82 36 86 28 86C16 86 6 78 6 64C6 40 40 24 50 3Z"/></symbol>'
 +'<symbol id="pks1" viewBox="0 0 100 100"><path d="M50 95C14 62 3 44 3 28C3 14 14 4 28 4C38 4 46 10 50 20C54 10 62 4 72 4C86 4 97 14 97 28C97 44 86 62 50 95Z"/></symbol>'
 +'<symbol id="pks2" viewBox="0 0 100 100"><path d="M50 2C58 26 76 42 95 50C76 58 58 74 50 98C42 74 24 58 5 50C24 42 42 26 50 2Z"/></symbol>'
 +'<symbol id="pks3" viewBox="0 0 100 100"><circle cx="50" cy="27" r="23"/><circle cx="25" cy="62" r="23"/><circle cx="75" cy="62" r="23"/><path d="M50 50C50 76 46 90 35 98H65C54 90 50 76 50 50Z"/><circle cx="50" cy="56" r="14"/></symbol>'
 +'<symbol id="pkback" viewBox="0 0 250 350"><rect width="250" height="350" rx="18" fill="#fbf7ee"/><rect x="12" y="12" width="226" height="326" rx="10" fill="url(#pkpat)"/><rect x="24" y="24" width="202" height="302" rx="5" fill="none" stroke="#f3e3c3" stroke-width="3"/><g transform="translate(125 175)"><circle r="50" fill="#7d1523" stroke="#f3e3c3" stroke-width="4"/><circle r="40" fill="none" stroke="#f3e3c3" stroke-width="1.5" stroke-dasharray="3 5"/><use href="#pks0" x="-26" y="-28" width="52" height="52" fill="#f3e3c3"/></g></symbol>'
 +'<clipPath id="pkclip"><rect x="11" y="11" width="138" height="238" rx="3"/></clipPath>'+[0,1,2].map(t=>fig(t,0)+fig(t,1)).join("")+'</defs></svg>';document.body.append(d)}
const PKBACK='<svg viewBox="0 0 250 350" aria-hidden="true"><use href="#pkback" width="250" height="350"/></svg>';
const PKPIPS={2:[[1,78],[1,272,1]],3:[[1,78],[1,175],[1,272,1]],4:[[0,78],[2,78],[0,272,1],[2,272,1]],5:[[0,78],[2,78],[1,175],[0,272,1],[2,272,1]],
 6:[[0,78],[2,78],[0,175],[2,175],[0,272,1],[2,272,1]],7:[[0,78],[2,78],[1,126],[0,175],[2,175],[0,272,1],[2,272,1]],
 8:[[0,78],[2,78],[1,126],[0,175],[2,175],[1,224,1],[0,272,1],[2,272,1]],9:[[0,78],[2,78],[0,142],[2,142],[1,175],[0,208,1],[2,208,1],[0,272,1],[2,272,1]],
 10:[[0,78],[2,78],[1,110],[0,142],[2,142],[0,208,1],[2,208,1],[1,240,1],[0,272,1],[2,272,1]]};
function pkFace(c){const r=pkRank(c),s=pkSuit(c),col=PKCOL[s],t=PKRN[r],XS=[88,125,162];
 const ix=(x,y,rot)=>'<g transform="translate('+x+' '+y+') rotate('+rot+')"><text x="0" y="0" text-anchor="middle" font-size="'+(t==="10"?58:68)+'" font-weight="700" fill="'+col+'" font-family="Georgia,\'Times New Roman\',serif">'+t+'</text><use href="#pks'+s+'" x="-17" y="10" width="34" height="34" fill="'+col+'"/></g>';
 let o='<svg viewBox="0 0 250 350" aria-hidden="true">'+ix(36,64,0)+ix(214,286,180);
 const pip=(x,y,z,f)=>'<use href="#pks'+s+'" x="'+(x-z/2)+'" y="'+(y-z/2)+'" width="'+z+'" height="'+z+'" fill="'+col+'"'+(f?' transform="rotate(180 '+x+' '+y+')"':"")+'/>';
 if(r===12)o+=pip(125,175,118);
 else if(r>=9)o+='<use href="#pkf'+(r-9)+(s===1||s===2?1:0)+'" x="53" y="58" width="144" height="234"/>';
 else PKPIPS[r+2].forEach(q=>{o+=pip(XS[q[0]],q[1],52,q[2])});
 return o+"</svg>"}
const pkCardEl=(c,cls)=>h("div","pkc"+(c==null?" bk":"")+(cls?" "+cls:""),null,e=>{e.innerHTML=c==null?PKBACK:pkFace(c)});
const PKD=[[100,"#26262d","#a9a9b5"],[25,"#1f9d55","#d8f5e3"],[10,"#2c6fd8","#e0ecff"],[5,"#d1343a","#ffe3e5"],[1,"#f3f0e6","#b9b29d"]];
function pkChips(a,cls){const st=[];let r=Math.max(0,a|0);PKD.forEach(([v,c,e])=>{const n=Math.floor(r/v);r-=n*v;if(n>0)st.push([v,c,e,Math.min(n,9)])});
 return h("div","pkcs "+(cls||""),null,w=>st.slice(0,4).forEach(([v,c,e,n])=>w.append(h("div","pkstk",null,s=>{s.style.setProperty("--c",c);s.style.setProperty("--e",e);s.style.setProperty("--t",v===1?"#444":"#fff");s.style.setProperty("--n",n);
  for(let j=0;j<n;j++)s.append(h("i","pkch"+(j===n-1?" top":""),j===n-1?String(v):"",x=>x.style.setProperty("--j",j)))}))))}

/* ---------- TV: setup screen ---------- */
const pkPos=(i,n,rx,ry)=>{const a=Math.PI/2+i*2*Math.PI/n;return[50+rx*Math.cos(a),50+ry*Math.sin(a)]};
const pkToward=(x,y,f)=>[x+(50-x)*f,y+(50-y)*f];
function pkJoin(){const url=location.origin+location.pathname+"?join="+S.code.toUpperCase();let qr="";try{const q=qrcode(0,"M");q.addData(url);q.make();qr=q.createSvgTag({cellSize:4,margin:0,scalable:true})}catch(e){console.error(e)}
 return h("div","pkjoin",null,j=>j.append(h("button","qr",null,q=>{q.type="button";q.title="Tap to enlarge";q.setAttribute("aria-label","Enlarge QR code");q.innerHTML=qr+QRI_OUT;qrCur=qr;q.onclick=()=>qrSet(true)}),
  h("div","pkjt",null,t=>t.append(h("div","pkjl","Want to join? Scan here too"),h("div","pkjc",null,k=>[...S.code.toUpperCase()].forEach(ch=>k.append(h("span",0,ch)))),h("div","mut pksm","Or go to "+location.host+" and enter the room code")))))}
function pkSetup(){const K=S.pk,ids=Object.keys(S.pl);if(!K.kn)K.kn=ids.slice();ids.filter(i=>!K.kn.includes(i)).forEach(i=>{K.kn.push(i);if(K.sel.length<8&&!K.sel.includes(i))K.sel.push(i)});const sel=K.sel.filter(i=>S.pl[i]),n=sel.length,ok=n>=2&&n<=8;
 const msg=ids.length<2?"Poker needs at least 2 players. Ask more people to join with the room code.":n<2?"Pick at least 2 players.":n>8?"Poker seats 8 players at most. Untick "+(n-8)+" player"+(n-8>1?"s":"")+".":"";
 const fan=cs=>h("div","pkfan pkfan"+cs.length,null,f=>cs.forEach((c,i)=>{const e=h("div","pkmc");e.innerHTML=pkFace(c);const m=(cs.length-1)/2,o=i-m;e.style.setProperty("--r",(o*(cs.length>2?9:12))+"deg");e.style.setProperty("--x",(o*faK*(cs.length>2?21:25))+"px");e.style.setProperty("--y",(Math.abs(o)*faK*(cs.length>2?2:3))+"px");f.append(e)}));
 const opt=(v,t,d)=>h("button","pkopt"+(K.v===v?" pksel":""),null,b=>{b.type="button";b.append(fan(v==="omaha"?[12,24,36,48]:[12,24]),h("div","pkot",null,x=>x.append(h("b",0,t),h("span",0,d))));b.onclick=()=>{K.v=v;up()}});
 return h("div","pkset",null,w=>w.append(
  h("div","pkset-h",null,x=>x.append(h("div","pkset-t hero","♠️ Poker"),h("p","mut","Play chips only. No real money. Everyone buys in for "+PKBUY+" chips. Run out of chips and you can rebuy for another "+PKBUY+". The game keeps count of everyone’s rebuys."))),
  h("div","pkset-g",null,g=>g.append(
   h("section","glass pkset-c",null,c=>c.append(h("h3",0,"1. Game"),h("div","pkopts",null,o=>o.append(opt("holdem","Texas Hold’em","2 private cards. Make the best five from 7."),opt("omaha","Omaha","4 private cards. Use exactly 2 of them plus 3 on the table."))))),
   h("section","glass pkset-c",null,c=>c.append(h("h3",0,"2. How long?"),h("p","mut pksm","No set number of hands. Play as long as you like, and the host ends the game from the table when the group is ready."),h("p","mut pksm","Blinds stay at 1 and 2 chips for every hand."),pkJoin())),
   h("section","glass pkset-c wide",null,c=>c.append(h("h3",0,"3. Who is playing? ("+n+" picked, 2 to 8)"),
    h("div","pkpp",null,p=>ids.forEach(id=>{const pl=S.pl[id],on=K.sel.includes(id);p.append(h("button","pkpick"+(on?" on":""),null,b=>{b.type="button";b.append(av(pl.a,40),h("span","pkpnm",pl.n),h("span","pkck",on?"✓":""));b.onclick=()=>{K.sel=on?K.sel.filter(x=>x!==id):K.sel.concat(id);up()}}))})),
    h("div","row",null,r=>r.append(btn("Pick everyone",()=>{K.sel=ids.slice(0,8);up()},"btn alt small"),btn("Clear",()=>{K.sel=[];up()},"btn alt small"))),
    msg?h("p","pkerr",msg):h("p","mut pksm","Players who are not picked can watch the table on the TV."))))),
  h("div","row",null,r=>{const b=btn("▶  Deal the first hand",pkStart,"btn big cta");b.disabled=!ok;r.append(b)})))}

/* ---------- TV: table ---------- */
const pkSeenA=new Set();
const pkNew=k=>{if(pkSeenA.has(k))return"";pkSeenA.add(k);return"new "};
function pkSeat(K,id,i,n){const p=K.P[id],pl=S.pl[id]||{n:p.n,a:0},[x,y]=pkPos(i,n,46,45),per=K.v==="omaha"?4:2,turn=K.tn===id&&K.ph==="play",res=K.res,win=res&&res.w.some(w=>w.id===id),hl=res&&res.hl&&res.hl.length?new Set(res.hl):null,out=!p.in&&p.c===0&&!p.gone,wn=win&&res.w.find(w=>w.id===id);
 return h("div","pks"+(turn?" turn":"")+(p.f?" fold":"")+(win?" pkwon":"")+(out||p.gone?" out":"")+(K.ph==="between"&&p.in&&!p.f&&!win&&res&&res.show&&res.show.length?" lose":""),null,s=>{s.style.left=x+"%";s.style.top=y+"%";
  if(p.in&&!p.f&&PKH.hole&&(PKH.hole[id]||p.sh)){s.append(h("div","pkh n"+per,null,hc=>{const cs=p.sh||Array(per).fill(null);cs.forEach((c,j)=>hc.append(pkCardEl(c,pkNew(K.hn+"h"+id+j)+(c!=null&&hl&&!hl.has(c)?"dim":""))))}))}
  s.append(h("div","pkpl",null,pl2=>{pl2.append(av(pl.a,44),h("div","pkni",null,d=>{d.append(h("b","pknm",pl.n),h("span","pkcc",null,c=>c.append(h("b",0,p.c),h("small",0," chips"))))}));
   const tg=[];if(K.ph!=="wait"&&K.sb===id)tg.push("SB");if(K.ph!=="wait"&&K.bb===id)tg.push("BB");
   if(tg.length)pl2.append(h("span","pktag",tg.join(" ")));
   if(p.rb)pl2.append(h("span","pkrb","↻"+p.rb))}));
  const st=p.gone?"Left":out?"Needs a rebuy":p.f?"Folded":p.ai&&p.in?"ALL-IN":p.act&&K.ph==="play"?p.act:"";
  if(st&&!win)s.append(h("div","pkact"+(p.ai&&p.in&&!p.f?" ai":"")+(p.f?" fd":""),st));
  if(turn)s.append(h("div","pkturn-tag","\u25b6 "+(pl.n.length>12?"TURN":pl.n+"\u2019s turn")));
  if(wn)s.append(h("div","pkwin","+"+wn.amt))})}
function pkCenter(K,potC,hl){const res=K.res;
 return h("div","pkctr",null,c=>{
  c.append(h("div","pkpot"+(potC?"":" pkmt"),null,p2=>p2.append(pkChips(potC),h("div","pkpt",null,l=>l.append(h("b",0,"Pot "+potC))))));
  c.append(h("div","pkbd",null,b=>{for(let i=0;i<5;i++){const c0=K.b[i];b.append(c0==null?h("div","pkc slot"):pkCardEl(c0,pkNew(K.hn+"b"+i)+(hl&&!hl.has(c0)?"dim":"")))}}));
  if(res)c.append(h("div","pkres",null,r=>{r.append(h("b",0,"\ud83c\udfc6 "+res.w.map(x=>pkNm(x.id)).join(" & ")));res.w.forEach(x=>r.append(h("span",0,pkNm(x.id)+" wins "+x.amt+" chips"+(x.h?" \u00b7 "+x.h:""))))}));
  else c.append(h("div","pkmsg",K.lg||""))})}
function pkTable(K){const n=K.seats.length,col=Object.values(K.P).reduce((a,p)=>a+(p.bet||0),0),potC=Math.max(0,K.pot-col),res=K.res,hl=res&&res.hl&&res.hl.length?new Set(res.hl):null;
 const felt=h("div","pkfelt",null,f=>f.append(h("div","pkmark",null,m=>m.append(h("span",0,"FAMILY ARCADE"),h("small",0,K.v==="omaha"?"OMAHA":"TEXAS HOLD\u2019EM"))),pkCenter(K,potC,hl)));
 const t=h("div","pkt",null,t0=>t0.append(h("div","pkpad",null,p=>p.append(felt))));
 K.seats.forEach((id,i)=>{t.append(pkSeat(K,id,i,n));const p=K.P[id],[x,y]=pkPos(i,n,46,45);
  if(p.bet>0){const[bx,by]=pkToward(x,y,.36);t.append(h("div","pkbet",null,b=>{b.style.left=bx+"%";b.style.top=by+"%";b.append(pkChips(p.bet),h("b",0,p.bet))}))}
  if(K.btn===i&&K.ph!=="wait"&&p.in){const[dx,dy]=pkToward(x,y,.2);t.append(h("div","pkd","D",d=>{d.style.left=(dx+(x<50?6:-6))+"%";d.style.top=(dy+(Math.abs(x-50)<20?(y<50?7:-7):0))+"%"}))}});
 return h("div","pkw",null,w=>w.append(t))}
const pkSecs=K=>Math.max(0,Math.ceil((K.nx-Date.now())/1000));
function pkWinPop(K){const res=K.res;if(!res||K.ph!=="between"||K.pz||!(K.nx>Date.now()))return null;const hl=new Set(res.hl||[]),dm=cd=>hl.size&&!hl.has(cd)?"dim":"";
 return h("div","pkwp",null,o=>o.append(h("div","pkwp-in",null,w=>{
  w.append(h("div","pkwp-t","\ud83c\udfc6 "+(res.w.length>1?"Winners":"Winner")),h("div","pkwp-row",null,r=>res.w.forEach(x=>{const p=K.P[x.id],pl=S.pl[x.id]||{n:p.n,a:0},cs=p.sh&&p.sh.length?p.sh:null;
   r.append(h("div","pkwp-w",null,c=>{c.append(av(pl.a,96),h("div","pkwp-n",pl.n),h("div","pkwp-a","+"+x.amt+" chips"),h("div","pkwp-h",x.h||"Everyone else folded"));
    if(cs)c.append(h("div","pkwp-c",null,hc=>cs.forEach(cd=>hc.append(pkCardEl(cd,dm(cd))))))}))})));
  if(res.show&&res.show.length&&K.b&&K.b.length)w.append(h("div","pkwp-b",null,b=>K.b.forEach(cd=>b.append(pkCardEl(cd,dm(cd))))));
  w.append(h("div","pkwp-ctl",null,k=>k.append(h("span","mut",null,s=>s.append("Next hand in ",h("b","pkcd",pkSecs(K)+"s"))),btn("\u23ed Skip & deal next hand",pkNow,"btn big"),btn("\u23f8 Pause",pkPause,"btn alt"))))})))}
function pkStrip(K){return h("div","pkstrip",null,s=>K.seats.forEach(id=>{const p=K.P[id],pl=S.pl[id]||{n:p.n,a:0},net=p.c-PKBUY*(1+p.rb)+((K.ph==="play"&&p.in)?p.tot:0);
 s.append(h("div","pksc"+(p.gone?" out":""),null,d=>d.append(av(pl.a,30),h("b",0,pl.n),h("span","c",p.c+" chips"),h("span","rb",p.rb?"↻ "+p.rb+(p.rb>1?" rebuys":" rebuy"):"no rebuys"),h("span","pknet "+(net>0?"up":net<0?"dn":""),pkSign(net)+" chips"))))}))}
function pkCtl(K){return h("div","pkctl",null,c=>{
 if(K.ph==="play"&&K.tn){const nm=pkNm(K.tn);c.append(h("span","mut",nm+" is thinking…"),btn("⏭ Fold for "+nm+" (host)",pkHostFold,"btn alt small"))}
 else if(K.ph==="between"){const end=btn("🏁 End game",finish,"btn alt small");if(K.pz)c.append(h("span","mut","⏸ Paused. Rebuys still work."),btn("▶ Resume and deal next hand",pkNow,"btn small"),end);
  else c.append(h("span","mut",null,s=>{s.append("Next hand in ",h("b","pkcd",Math.max(0,Math.ceil((K.nx-Date.now())/1000))+"s"))}),btn("⏸ Pause",pkPause,"btn alt small"),btn("▶ Deal next hand now",pkNow,"btn small"),end)}
 else if(K.ph==="wait"){c.append(h("span","mut","Waiting for rebuys. At least 2 players need chips to deal."),btn("🏁 End game and show results",finish,"btn alt small"))}
 else c.append(h("span","mut"," "))})}
function pkTV(){const K=S.pk;pkDefs();if(!K||K.ph==="setup")return pkSetup();
 clearInterval(pkCdI);pkCdI=null;if(K.ph==="between"&&host)pkCdI=setInterval(()=>{const es=document.querySelectorAll(".pkcd");if(!es.length||!S.pk||S.pk.ph!=="between"){clearInterval(pkCdI);pkCdI=null;return}es.forEach(e=>e.textContent=pkSecs(S.pk)+"s");if(S.pk.nx<=Date.now()){const q=document.querySelector(".pkwp");q&&q.remove()}},500);
 return h("div","pkv",null,v=>v.append(h("div","pkhud",null,x=>x.append(h("span",0,K.v==="omaha"?"Omaha":"Texas Hold’em"),h("span",0,"Blinds "+K.bl[0]+"/"+K.bl[1]),h("span",0,"Buy-in "+PKBUY+" chips"))),pkTable(K),pkStrip(K),pkCtl(K),...[pkWinPop(K)].filter(Boolean)))}

/* ---------- phone ---------- */
/* haptics: Android/Chrome use the Vibration API; iPhone Safari has none, so tick a hidden iOS switch control instead (gives a haptic tap on iOS 17.4+) */
let pkHapEl;
function pkHap(p){try{if(navigator.vibrate&&navigator.vibrate(p))return}catch(e){}
 try{if(!pkHapEl){const l=document.createElement("label");l.setAttribute("aria-hidden","true");l.style.cssText="position:fixed;left:-99px;top:0;width:1px;height:1px;opacity:.01;overflow:hidden;pointer-events:none";const i=document.createElement("input");i.type="checkbox";i.setAttribute("switch","");i.tabIndex=-1;l.append(i);document.body.append(l);pkHapEl=l}
  const n=Array.isArray(p)?Math.ceil(p.length/2):1;let k=0;const f=()=>{pkHapEl.click();if(++k<n)setTimeout(f,110)};f()}catch(e){}}
let PKME=null,pkRz=0,pkRk=-1,pkRzOpen=false,pkHide=false,pkSentK=-1,pkWasTurn=false;
function pkPv(d){if(!d||!Array.isArray(d.h)||d.h.length>4||!d.h.every(c=>Number.isInteger(c)&&c>=0&&c<52))return;const j=d.hn+":"+d.h.join();if(PKME&&PKME.j===j)return;PKME={hn:d.hn,h:d.h,j};lastSig="";render()}
const pkSend2=(a,x)=>{const K=S.pk;pkSentK=K.k;pkHap(25);R.emit("a",{k:"pk",id:myId,n:myName,a,x}).catch(()=>{});lastSig="";render()};
function pkPhone(){const K=S.pk;pkDefs();const w=h("div","pkph");
 if(!K||K.ph==="setup"){const on=K&&K.sel.includes(myId);w.append(h("h3",0,"♠️ The host is setting up Poker"),h("p",on?"win":"mut",on?"You’re in the game. Get ready!":"You’re not picked yet. You can watch the table on the TV."),h("p","mut pksm","Play chips only. "+PKBUY+" chips per buy-in."));return w}
 const me=K.P[myId],per=K.v==="omaha"?4:2,res=K.res;
 w.append(h("div","pkphh",null,x=>x.append(h("span",0,"Hand "+K.hn),h("span",0,"Blinds "+K.bl[0]+"/"+K.bl[1]),h("span",0,K.v==="omaha"?"Omaha":"Hold’em"))));
 const col=Object.values(K.P).reduce((a,p)=>a+(p.bet||0),0);
 w.append(h("div","pkphb",null,b=>{b.append(h("div","pkbd sm",null,d=>{for(let i=0;i<5;i++){const c=K.b[i];d.append(c==null?h("div","pkc slot"):pkCardEl(c))}}),h("div","pkphpot",null,p=>p.append(pkChips(Math.max(0,K.pot-col)),h("b",0,"Pot "+K.pot))))}));
 w.append(h("div","pkopp",null,o=>K.seats.forEach(id=>{if(id===myId)return;const p=K.P[id],pl=S.pl[id]||{n:p.n,a:0};o.append(h("div","pko"+(K.tn===id?" turn":"")+(p.f||!p.in?" fold":""),null,d=>d.append(av(pl.a,26),h("b",0,pl.n),h("span",0,p.c+(p.ai&&p.in&&!p.f?" ALL-IN":p.f?" fold":p.bet?" · bet "+p.bet:"")))))}) ));
 if(!me){w.append(h("p","mut","You’re watching this game. Ask the host to include you next time."));if(res)w.append(pkPhRes(K));return w}
 const mine=PKME&&PKME.hn===K.hn&&me.in?PKME.h:null,my=K.ph==="play"||K.ph==="between";
 if(me.in&&my){w.append(h("div","pkmy n"+per+(me.f?" fold":""),null,m=>{m.onclick=()=>{pkHide=!pkHide;lastSig="";render()};(mine||Array(per).fill(null)).forEach(c=>m.append(pkCardEl(pkHide?null:c)))}),
  h("div","pkhint",null,x=>{if(!mine){x.textContent="Dealing…";return}if(pkHide){x.textContent="Cards hidden. Tap to show.";return}
   if(me.f){x.textContent="You folded";return}
   const b=K.b.length>=3?pkBest(mine,K.b,K.v==="omaha"):null;x.textContent=b?pkName(b.s):(K.v==="omaha"?"Tap your cards to hide them":pkPre(mine))}))}
 else if(!me.in&&me.c>0)w.append(h("p","mut","Sitting out this hand."));
 const net=me.c-PKBUY*(1+me.rb)+(K.ph==="play"&&me.in?me.tot:0);
 w.append(h("div","pkme",null,m=>m.append(pkChips(me.c,"sm"),h("div","pkmi",null,d=>d.append(h("b",0,me.c+" chips"),h("small",0,(me.rb?me.rb+(me.rb>1?" rebuys":" rebuy"):"no rebuys")+" · "+(net>0?"up ":net<0?"down ":"even ")+(net?Math.abs(net):"")))))));
 const myTurn=K.ph==="play"&&K.tn===myId;if(myTurn&&!pkWasTurn){pkHap([200,80,200,80,320])}pkWasTurn=myTurn;
 if(myTurn){const need=Math.max(0,K.cur-me.bet),sent=pkSentK===K.k;if(pkRk!==K.k){pkRk=K.k;pkRzOpen=false;pkRz=0}
  w.append(h("div","pkglow"));w.append(h("div","pkdock",null,dk=>{dk.append(h("div","pkturn","\ud83d\udc49 Your turn"+(need?" \u00b7 "+need+" to call":"")));
   if(pkRzOpen&&me.c>need){dk.append(pkRaise(K,me,sent),btn("Back",()=>{pkRzOpen=false;lastSig="";render()},"btn alt small"))}
   else dk.append(h("div","pkact2"+(me.c>need?" three":""),null,a=>{
    const f=btn("Fold",()=>pkSend2("f"),"btn pkb fold"),c=btn(need===0?"Check":need>=me.c?"All-in "+me.c:"Call "+need,()=>pkSend2("c"),"btn pkb call");f.disabled=c.disabled=sent;a.append(f,c);
    if(me.c>need){const r=btn(K.cur===0?"Bet":"Raise",()=>{pkRzOpen=true;lastSig="";render()},"btn pkb raise");r.disabled=sent;a.append(r)}}))}))}
 else if(K.ph==="play"&&me.in&&!me.f)w.append(h("p","mut pkwt",K.tn?"Waiting for "+pkNm(K.tn)+"…":"Dealing…"));
 if(me.c===0&&!(K.ph==="play"&&me.in))w.append(h("div","pkrbx",null,x=>x.append(h("b",0,"You’re out of chips"),btn("Rebuy "+PKBUY+" chips",()=>pkSend2("rb"),"btn pkb call"),h("small","mut","Rebuy #"+(me.rb+1)+". It joins you from the next hand."))));
 if(res)w.append(pkPhRes(K));
 return w}
function pkPhRes(K){const res=K.res;return h("div","pkphres",null,r=>{r.append(h("b",0,"🏆 "+res.msg));if(res.show&&res.show.length>1)res.show.forEach(x=>{const p=K.P[x.id];r.append(h("div","pkshw",null,d=>d.append(h("span",0,pkNm(x.id)),h("span","cs",null,c=>(p.sh||[]).forEach(cd=>c.append(pkCardEl(cd)))),h("small",0,x.h))))})})}
function pkRaise(K,me,sent){const max=me.bet+me.c,min=Math.min(K.cur+K.mr,max),need=Math.max(0,K.cur-me.bet);
 if(!pkRz)pkRz=min;pkRz=Math.max(min,Math.min(max,pkRz));
 const lab=(z)=>z>=max?"All-in "+max:(K.cur===0?"Bet ":"Raise to ")+z;let go,sl,val;
 const set=v=>{pkRz=Math.max(min,Math.min(max,Math.round(v)));if(go)go.textContent=lab(pkRz);if(sl)sl.value=pkRz;if(val)val.textContent=pkRz};
 const potR=f=>K.cur+(K.pot+need)*f;
 return h("div","pkrz",null,x=>{
  x.append(h("div","pkrzt",null,t=>{t.append(h("span",0,"Raise"),val=h("b",0,String(pkRz)))}));
  sl=h("input","pksl",null,i=>{i.type="range";i.min=min;i.max=max;i.step=1;i.value=pkRz;i.oninput=()=>set(+i.value)});x.append(sl);
  x.append(h("div","pkq",null,q=>{[["Min",()=>min],["½ pot",()=>potR(.5)],["Pot",()=>potR(1)],["All-in",()=>max]].forEach(([t,f])=>q.append(h("button","pkqb",t,b=>{b.type="button";b.onclick=()=>set(f())})))}));
  go=btn(lab(pkRz),()=>pkSend2("r",pkRz),"btn pkb raise");go.disabled=sent;x.append(go)})}
