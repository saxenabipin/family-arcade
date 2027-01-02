/* Family Arcade: TV mode.
   Switches on for the smart TV apps (they open the site with ?tv=1) and for TV browsers. The normal website is unchanged.
   ?tv=1 turns it on and remembers it on this device, ?tv=0 turns it off again.
   What it adds: the normal start page with "Start the party" highlighted, remote-control (arrow keys, OK, Back) navigation,
   a Back key that closes popups, steps back to the menu, and only exits on a second press, and a keep-awake request. */
(function(){
var UA=navigator.userAgent,q=new URLSearchParams(location.search),tv=q.get("tv"),saved=null;
try{saved=localStorage.getItem("faTv")}catch(e){}
if(tv==="0"){try{localStorage.removeItem("faTv")}catch(e){}}
if(tv==="1"){try{localStorage.setItem("faTv","1")}catch(e){}}
var on=tv==="1"||(tv!=="0"&&(saved==="1"||/Web0S|WebOS|Tizen|SMART-TV|SmartTV|HbbTV|AFT[A-Z]|CrKey|BRAVIA/i.test(UA)));
if(!on)return;
var root=document.documentElement;root.classList.add("tv");
var lk=document.createElement("link");lk.rel="stylesheet";lk.href="tv.css?v=tv3";document.head.appendChild(lk);if(window.faCss)faCss(lk);
var KEY={13:"ok",37:"left",38:"up",39:"right",40:"down",27:"back",461:"back",10009:"back",8:"bksp"};
var SEL='button,a[href],input,select,textarea,[tabindex]:not([tabindex="-1"])';

/* ---------- which controls can be reached ---------- */
var OV=".tv-splash,.ht-ov,.st-ov,.qr-ov,.winpop,.adm,.vpanel";
/* a game tile is measured by its wrapper, because its description covers the button while it is highlighted */
function box(el){return el.classList.contains("gt")&&el.parentNode?el.parentNode:el}
function visible(el){if(el.disabled||el.hidden)return false;var bx=box(el),r=bx.getBoundingClientRect();if(r.width<4||r.height<4)return false;
 var cs=getComputedStyle(el);if(cs.visibility==="hidden"||cs.display==="none"||cs.pointerEvents==="none"&&el.tagName!=="INPUT")return false;
 var x=r.left+r.width/2,y=r.top+r.height/2;
 /* below or above the fold: still reachable (moving there scrolls), unless a popup is open and this is not part of it */
 if(x<0||y<0||x>=innerWidth||y>=innerHeight){var ov=document.querySelectorAll(OV),o=ov[ov.length-1];return !o||o.contains(el)}
 /* skip controls that a popup or another layer is covering */
 var t=document.elementFromPoint(x,y);
 return !!t&&(t===bx||bx.contains(t)||t.contains(bx))}
function cands(){return Array.prototype.filter.call(document.querySelectorAll(SEL),visible)}
function center(r){return{x:r.left+r.width/2,y:r.top+r.height/2}}
function move(dir){var list=cands(),vp=document.querySelector(".vpanel");if(vp)list=list.filter(function(e){return vp.contains(e)});var cur=document.activeElement;if(!cur||cur===document.body||!document.contains(cur)||!visible(cur)||(vp&&!vp.contains(cur)))cur=null;
 if(!cur){var f=pick(list);if(f)f.focus();return}
 var cr=box(cur).getBoundingClientRect(),c=center(cr),best=null,bs=1e12;
 list.forEach(function(el){if(el===cur)return;var r=box(el).getBoundingClientRect(),p=center(r),dx=p.x-c.x,dy=p.y-c.y,a,b,ok;
  if(dir==="right"){ok=r.left>=cr.right-cr.width*.5&&dx>2;a=dx;b=Math.abs(dy)}
  else if(dir==="left"){ok=r.right<=cr.left+cr.width*.5&&dx<-2;a=-dx;b=Math.abs(dy)}
  else if(dir==="down"){ok=r.top>=cr.bottom-cr.height*.5&&dy>2;a=dy;b=Math.abs(dx)}
  else{ok=r.bottom<=cr.top+cr.height*.5&&dy<-2;a=-dy;b=Math.abs(dx)}
  if(!ok)return;var s=a+b*2.2;if(s<bs){bs=s;best=el}});
 if(best){best.focus();var q=box(best).getBoundingClientRect();if(q.top<0||q.bottom>innerHeight)best.scrollIntoView({block:"center"})}}
/* what to highlight first: the main action, otherwise the first button (never a text box, that would pop up the TV keyboard) */
function pick(list){var i,el;for(i=0;i<list.length;i++){el=list[i];if(el.classList.contains("cta"))return el}
 for(i=0;i<list.length;i++){el=list[i];if(el.classList.contains("sq")&&el.classList.contains("btn"))return el}
 for(i=0;i<list.length;i++){el=list[i];if(el.classList.contains("gt")&&el.classList.contains("sel"))return el}
 for(i=0;i<list.length;i++){el=list[i];if(el.tagName==="BUTTON")return el}return list[0]||null}

/* ---------- Back key ---------- */
var lastBack=0,tt;
function toast(msg){var t=document.querySelector(".tvtoast");if(!t){t=document.createElement("div");t.className="tvtoast";document.body.appendChild(t)}t.textContent=msg;clearTimeout(tt);tt=setTimeout(function(){if(t.parentNode)t.parentNode.removeChild(t)},2200)}
function exitApp(){try{if(window.FAHost&&FAHost.exit){FAHost.exit();return}}catch(e){}
 try{if(window.tizen&&tizen.application){tizen.application.getCurrentApplication().exit();return}}catch(e){}
 try{window.close()}catch(e){}}
/* returns true when the app handled Back itself, false when the platform should exit (the Android app calls this) */
function back(){
 try{if(typeof qrEl!=="undefined"&&qrEl){qrSet(false);return true}}catch(e){}
 try{if(typeof stOpen!=="undefined"&&stOpen){stSet(false);return true}}catch(e){}
 var rm=document.querySelector(".rm-ov .rm-no");if(rm){rm.click();return true}
 var vp=document.querySelector(".vpanel .vx");if(vp){vp.click();return true}
 if(document.querySelector(".ht-ov,.adm,.st-ov")){var ev=new KeyboardEvent("keydown",{key:"Escape",bubbles:true});ev.tvSynthetic=1;document.dispatchEvent(ev);return true}
 try{if(typeof host!=="undefined"&&host&&typeof S!=="undefined"&&S.g&&S.g!=="lobby"){var xb=Array.prototype.filter.call(document.querySelectorAll(".xbar button,.xbar .xb"),function(b){return /Back to menu/i.test(b.textContent)})[0];
  if(xb){xb.click();return true}}}catch(e){}
 var n=Date.now();if(n-lastBack<2500){return false}
 lastBack=n;toast("Press Back again to exit");return true}
window.faBack=back;

document.addEventListener("keydown",function(e){
 if(e.tvSynthetic)return;
 var k=KEY[e.keyCode];if(!k)return;
 var a=document.activeElement,typing=a&&(a.tagName==="INPUT"||a.tagName==="TEXTAREA"||a.tagName==="SELECT");
 if(k==="bksp"){if(typing)return;k="back"}
 if(k==="back"){e.preventDefault();if(!back())exitApp();return}
 if(k==="ok"){if(!a||a===document.body){var p0=pick(cands());if(p0){e.preventDefault();p0.focus();p0.click()}return}
  if(a&&a!==document.body&&!/^(BUTTON|INPUT|TEXTAREA|SELECT|A)$/.test(a.tagName)){e.preventDefault();a.click()}return}
 if(typing&&(k==="left"||k==="right")&&a.tagName!=="SELECT")return;
 e.preventDefault();move(k)},true);

/* ---------- start screen: one press of OK starts hosting (it also lets sound play) ---------- */
function splash(){var d=document.createElement("div");d.className="tv-splash";
 d.innerHTML='<img src="logo.webp" alt=""><h1>Family Arcade</h1><p>Host the games on this TV. Everyone joins from their phone.</p>';
 var b=document.createElement("button");b.className="btn big cta";b.textContent="\u25b6  Press OK to start";
 b.onclick=function(){if(d.parentNode)d.parentNode.removeChild(d);try{startHost()}catch(e){}};
 var s=document.createElement("p");s.className="mut tv-sub";s.textContent="Press Back on the remote to exit";
 d.appendChild(b);d.appendChild(s);document.body.appendChild(d);b.focus()}

/* ---------- keep a highlighted control on screen whenever the page redraws ---------- */
var mt;
function settle(){var a=document.activeElement,gone=!a||a===document.body||!document.contains(a);
 var ap=document.getElementById("app");
 if(ap&&/Can\u2019t connect/.test(ap.textContent)&&!ap.querySelector(".tvretry")){var rb=document.createElement("button");rb.className="btn big cta tvretry";rb.textContent="\u21bb  Try again";rb.onclick=function(){location.reload()};ap.appendChild(rb);rb.focus();return}
 if(!gone){last=label(a);return}
 var ov=document.querySelectorAll(OV),o=ov[ov.length-1],l=cands();if(o)l=l.filter(function(e){return o.contains(e)});
 /* inside a popup that redraws itself after each choice, stay on the control that was just used */
 var f=o&&last?l.filter(function(e){return label(e)===last})[0]:null;f=f||pick(l);if(f)f.focus()}
var last="";function label(e){return e.getAttribute("aria-label")||e.textContent}
document.addEventListener("focusin",function(e){if(e.target&&e.target.getAttribute)last=label(e.target)})
function watch(){new MutationObserver(function(){clearTimeout(mt);mt=setTimeout(settle,140)}).observe(document.body,{childList:true,subtree:true})}

/* ---------- keep the screen awake ---------- */
try{if(window.tizen&&tizen.power)tizen.power.request("SCREEN","SCREEN_NORMAL")}catch(e){}
try{if(navigator.wakeLock)navigator.wakeLock.request("screen").catch(function(){})}catch(e){}
try{if(window.tizen&&tizen.tvinputdevice)["MediaPlayPause"].forEach(function(n){try{tizen.tvinputdevice.registerKey(n)}catch(e){}})}catch(e){}

function boot(){watch();setTimeout(settle,250);setTimeout(settle,1500)}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot();
})();
