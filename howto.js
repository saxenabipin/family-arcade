/* How to play: a step-by-step guide that opens over any screen, so a running TV session is never interrupted.
   Called from the home screen and the host lobby: openHowTo("host" | "play" | "games"). */
(()=>{
const HOST=location.host||"this site";
const TR=[
{id:"host",tab:"📺 Host the party",lead:"You are the party planner, the DJ and the game-show host. Eight steps from a dark TV to a crowned champion.",steps:[
 ["📺","Wake up the big screen","Open "+HOST+" in the browser on your TV, or cast it from a laptop. Turn the volume up: the lounge music is half the fun.","A laptop on an HDMI cable works well if the TV's own browser is slow."],
 ["🎉","Open the party","Tap Start the party. A room code and a QR code appear on the screen. That is the door to your party.","Tap the QR code to make it bigger, so the back row can scan it too."],
 ["🎨","Set the mood","Pick a theme from Select Theme in the top corner: Christmas, New Year, Diwali, Holi or General. The backdrop, music and questions change to match.","Christmas Eve? Christmas is waiting for you."],
 ["👨‍👩‍👧‍👦","Welcome everyone in","Ask everyone to scan the code with their phone camera. Each name pops onto the screen with a Ready tick. Most games need two players; Family Face-Off wants four.","Up to 20 people fit in one room. Tap the ✕ on a player card to remove someone."],
 ["🎮","Choose a game","Tap a game tile to pick it. Hover over a tile to flip it and read how that game works. Not sure where to begin? Emoji Challenge is a great warm-up.","Want a different line-up? Settings on the home screen lets you reorder or hide games."],
 ["▶️","Press start","Hit Start game. Trivia and Bollywood Trivia ask how many questions you want first, so a quick round or a long night is your call.","Keep this TV tab open. Refreshing it takes you back to the home screen."],
 ["🎤","Be the host with the most","The TV shows the questions, drawings and boards, and everyone answers on their phone. Use the exit bar to finish a game early.","Leave a game before it finishes and its points roll back, so a change of plan never costs anyone."],
 ["🏆","Crown the champion","Tap Standings at any time to see who leads, overall and game by game. Reset scores gives everyone a fresh start for round two.","Cheer loudly for last place too. It is a family party."]
]},
{id:"play",tab:"📱 Join & play",lead:"Your phone is your controller. Six steps to get in and start winning.",steps:[
 ["📷","Find the door","Point your phone camera at the QR code on the TV and tap the link that appears. Or open "+HOST+", tap Joining a game? and type the 4-letter room code. A laptop works the same way.","No code on the screen yet? The host needs to tap Start the party first."],
 ["✨","Make yourself known","Type a nickname and pick an avatar, or tap Use my photo for a headshot. The app removes the photo background on your own phone, and the photo is only used for this game.","Short and funny nicknames get the biggest cheers."],
 ["🚪","Walk in","Tap Join the game. Your name lands on the TV with a Ready tick. Now wait for the host to pick a game.","Most phones give a little buzz when you are in."],
 ["🎯","Play from your phone","Your phone turns into the controller: pick answers, draw with your finger, vote for the funniest answer, tap numbers on your bingo card. The big screen shows all the action.","Keep one eye on the TV. The best moments happen there."],
 ["⚡","Think fast","In trivia, quicker answers score more. In other games, a good guess early beats a perfect guess late.","In Draw & Guess and Emoji Challenge, small typos still count."],
 ["🔄","Lost your place?","If your phone falls asleep or the page reloads, open the page again and it takes you back in. You can also tap Rejoin on the home screen. You keep your name and your score.","Join from the same phone and browser for the smoothest rejoin."]
]},
{id:"games",tab:"🎮 The games",lead:"Seven ways to play. Mix, match and keep the scores climbing all night.",games:[
 ["🧠","Family Trivia","2+ players · ~15 min","Multiple-choice questions for every age. Faster answers score more."],
 ["🎬","Bollywood Trivia","2+ players · ~15 min","Movies, stars, songs and gossip. A big favourite with the family."],
 ["🎱","Bingo","1+ players · ~20 min","Numbers are called on the TV. Tap them on your phone card, and shout when a pattern is complete."],
 ["🎨","Draw & Guess","2+ players · ~15 min","One player gets a secret word and draws it on their phone. Everyone else guesses. A near miss gets a nudge."],
 ["🎤","Family Face-Off","4+ players · ~20 min","Name the top survey answers on the big board. Answers are matched by meaning, so a close word can still win."],
 ["🤔","Emoji Challenge","2+ players · ~15 min","Decode a string of emojis that stands for a movie, song or person. Hints come at 10 and 20 seconds, and the second hint shows the first letters. If nobody has it by 30 seconds, nobody is cut off: keep guessing as long as you like, and the host reveals the answer when everyone gives up. The first to solve it earns a bonus."],
 ["😂","Funny Answers","3+ players · ~12 min","Everyone secretly answers the same silly question. The answers appear anonymously and everyone votes for their favourite. Every vote is worth 100 points."],
 ["🔤","Word Scramble (off until the host turns it on in Settings)","2+ players · ~10 min","The same jumbled letters appear on every phone. Type the word you can make from them. A clue appears after 15 seconds and the first letter after 30, so the sooner you solve it, the more points you score. The first player to solve it gets a bonus."],
 ["♠️","Poker (off until the host turns it on in Settings)","2 to 8 players · you decide when to stop","Texas Hold\u2019em or Omaha with play chips only, no real money. The host picks who sits at the table and ends the game whenever the group is ready, so there is no fixed number of hands. Everyone buys in for 50 chips and sees their private cards on their own phone. Out of chips? Rebuy for another 50, and the game counts each player\u2019s rebuys. The host can fold for a player who is stuck. Players who finish ahead score 10 points for every chip of profit."]
],plan:"Suggested running order: warm up with Emoji Challenge, get serious with Trivia, loosen up with Funny Answers, then finish with Bingo for a big finale."}
];
let ov=null,ret=null,ti=0,si=0;
const fin=()=>TR[ti].steps?TR[ti].steps.length:0;
function close(){if(!ov)return;document.removeEventListener("keydown",key,true);ov.remove();ov=null;if(ret&&document.contains(ret)){try{ret.focus({preventScroll:true})}catch(e){}}ret=null}
function go(d){const n=fin();if(d>0){if(si<n-1)si++;else if(ti<TR.length-1){ti++;si=0}else{close();return}}else{if(si>0)si--;else if(ti>0){ti--;si=Math.max(0,fin()-1)}}draw()}
function key(e){if(!ov)return;if(e.key==="Escape"){e.preventDefault();close();return}
 const a=document.activeElement;if(a&&(a.tagName==="INPUT"||a.tagName==="TEXTAREA"))return;
 if(e.key==="ArrowRight"){e.preventDefault();go(1)}else if(e.key==="ArrowLeft"){e.preventDefault();go(-1)}}
function nav(tr){const n=fin(),last=ti===TR.length-1&&(!n||si===n-1),endOfTrack=!!n&&si===n-1&&ti<TR.length-1;
 return h("div","ht-nav",null,x=>{
  const bk=h("button","btn alt","← Back",b=>{b.type="button";b.onclick=()=>go(-1);if(ti===0&&si===0)b.style.visibility="hidden"});
  const nx=h("button","btn",last?"Got it ✓":endOfTrack?"Next: "+TR[ti+1].tab+" →":"Next →",b=>{b.type="button";b.onclick=()=>go(1)});
  x.append(bk,h("div","ht-dots",null,d=>{for(let i=0;i<n;i++)d.append(h("i",i===si?"on":"",null,e=>{e.onclick=()=>{si=i;draw()}}))}),nx)})}
function stepView(tr){const s=tr.steps[si];
 return h("div","ht-step",null,d=>d.append(h("div","ht-big",s[0]),h("div","ht-txt",null,t=>{t.append(h("div","ht-n","Step "+(si+1)+" of "+tr.steps.length),h("h3","ht-t",s[1]),h("p","ht-b",s[2]));if(s[3])t.append(h("div","ht-tip","💡 "+s[3]))})))}
function gamesView(tr){
 return h("div","ht-gw",null,w=>{
  w.append(h("div","ht-games",null,g=>tr.games.forEach(([e,n,m,t])=>g.append(h("div","ht-g",null,c=>c.append(h("div","ht-gh",null,r=>r.append(h("span","ht-ge",e),h("b",0,n))),h("div","ht-gm",m),h("p",0,t)))))),h("div","ht-tip",tr.plan))})}
function draw(){if(!ov)return;const tr=TR[ti],c=ov.firstChild;
 c.replaceChildren(
  h("div","st-h",null,x=>x.append(h("h2",0,"📖 How to play"),h("button","btn alt small","✕",b=>{b.type="button";b.setAttribute("aria-label","Close how to play");b.onclick=close}))),
  h("div","ht-tabs",null,t=>TR.forEach((r,i)=>t.append(h("button","ht-tab"+(i===ti?" on":""),r.tab,b=>{b.type="button";b.onclick=()=>{ti=i;si=0;draw()}})))),
  h("p","ht-sub",tr.lead),
  tr.steps?stepView(tr):gamesView(tr),
  nav(tr));
 c.focus({preventScroll:true});c.scrollTop=0}
window.openHowTo=function(tab){close();ret=document.activeElement;const i=TR.findIndex(r=>r.id===tab);ti=i<0?0:i;si=0;
 ov=h("div","st-ov ht-ov",null,o=>{o.setAttribute("role","dialog");o.setAttribute("aria-modal","true");o.setAttribute("aria-label","How to play");o.onclick=e=>{if(e.target===o)close()};
  o.append(h("div","st-card glass ht-card",null,c=>c.tabIndex=-1))});
 document.body.append(ov);document.addEventListener("keydown",key,true);draw()};
})();
