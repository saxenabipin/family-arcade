/* Family Face-Off survey boards. Survey-style ESTIMATES written for fun, not real polling.
   Format: B("question","Answer/alias:points|Answer:points|...")  (best answer first, points sum to about 100)
   Every theme needs 10+ boards (see THEMES.md, checked by scripts/check-themes.js). */
const B=(q,s)=>({q,a:s.split("|").map(x=>{const i=x.lastIndexOf(":"),al=x.slice(0,i).split("/");return{t:al[0],p:+x.slice(i+1),al:al.slice(1)}})});
const FF={
general:[
B("Name something people forget to pack for a vacation","Phone charger/Charger:30|Toothbrush:22|Passport:16|Medicine/Medication/Meds:12|Sunscreen:10|Socks/Underwear:6"),
B("Name a reason kids give for not wanting to go to bed","Not tired:30|Scared of the dark/Scared/Afraid:20|Want to watch TV:18|Thirsty/Hungry:14|Need the bathroom:10|One more story:6"),
B("Name something you do on your phone when you're bored","Scroll social media/Instagram/Facebook:34|Play games:22|Watch videos/YouTube:18|Text a friend/Message:12|Check email:8|Take selfies/Photos:4"),
B("Name a popular family game","Monopoly:30|Ludo:20|Scrabble:16|Uno:14|Chess:10|Carrom:8"),
B("Name something that always gets lost in the house","Remote control/Remote:28|Keys:26|Phone:18|Glasses:12|Socks:10|Wallet:4"),
B("Name a food people eat for breakfast","Eggs:28|Cereal:20|Toast/Bread:18|Pancakes:12|Oatmeal/Oats/Porridge:10|Fruit:8"),
B("Name something grandparents say all the time","Back in my day:30|Have you eaten/Eat something:24|Wear a sweater/Put on a jacket:16|When are you getting married:14|Call me more:10|Turn that down:4"),
B("Name a job kids say they want when they grow up","Doctor:28|YouTuber/Influencer:20|Teacher:16|Astronaut:12|Police officer/Cop:10|Pilot:8"),
B("Name something you do while waiting in a long line","Look at your phone:46|Complain/Sigh:18|Talk to someone:14|Tap your foot:8|People watch:8|Daydream:4"),
B("Name a reason a family road trip gets delayed","Traffic:30|Bathroom break:24|Someone forgot something:18|Packing/Getting ready:14|Kids fighting/Arguing:8|Wrong turn/Getting lost:4"),
B("Name something that makes a house noisy","TV/Television:28|Kids:26|Music/Speakers:16|Dog/Barking:12|Vacuum:10|Neighbors:4"),
B("Name something you can't leave the house without","Phone:44|Keys:26|Wallet:18|Water bottle:6|Glasses:4")
],
christmas:[
B("Name something you hang on a Christmas tree","Ornaments/Baubles:36|Lights:28|Tinsel:14|Candy canes:10|Star:8|Angel:4"),
B("Name one of Santa's reindeer","Rudolph:30|Dasher:12|Prancer:11|Dancer:10|Comet:9|Vixen:9|Cupid:8|Blitzen:6"),
B("Name a Christmas song","Jingle Bells:30|Silent Night:22|Rudolph the Red-Nosed Reindeer/Rudolph:16|White Christmas:12|Deck the Halls:8|Last Christmas:8"),
B("Name something people do on Christmas Eve","Open a present/Open gifts:28|Go to church/Midnight mass:22|Family dinner/Eat dinner:18|Wrap presents:14|Watch a movie:10|Leave cookies for Santa:6"),
B("Name a Christmas movie","Home Alone:34|Elf:22|The Grinch/Grinch:14|The Polar Express/Polar Express:12|It's a Wonderful Life:8|Love Actually:6"),
B("Name the hardest thing to wrap","Bicycle/Bike:32|Ball:18|Bottle/Wine:14|Television/TV:12|Guitar:10|Stuffed animal/Teddy:8"),
B("Name something you find in a Christmas stocking","Candy:30|Socks:18|Small toys/Toys:16|Chocolate:14|Fruit/Orange:10|Coal:8"),
B("Name something a snowman has","Carrot nose/Nose/Carrot:34|Scarf:22|Hat:18|Buttons:12|Stick arms/Arms/Sticks:8|Coal eyes/Eyes:6"),
B("Name something kids ask Santa for","Video game console/Xbox/PlayStation:24|Bicycle/Bike:18|Doll:16|Phone:14|Lego:12|Puppy/Dog:10"),
B("Name a food or drink people have at Christmas","Turkey:24|Cookies:20|Eggnog:16|Hot chocolate/Cocoa:14|Cake/Fruitcake:12|Ham:8|Pie:6"),
B("Name something Santa has","Sleigh:24|Beard:22|Red suit/Suit:18|Sack/Bag:14|Reindeer:12|Belt:6|Boots:4")
],
newyear:[
B("Name a popular New Year's resolution","Lose weight/Exercise/Get fit:34|Save money:20|Eat healthier/Diet:16|Quit smoking:10|Read more:8|Learn something new:6|Travel more:4"),
B("Name something you see at a New Year's party","Balloons:24|Champagne/Drinks:22|Confetti:18|Fireworks:14|Party hats:12|Streamers:8"),
B("Name something people do at midnight on New Year's Eve","Countdown/Count down:28|Hug/Kiss someone:24|Cheer/Shout:16|Toast/Drink:14|Watch fireworks:12|Sing Auld Lang Syne:6"),
B("Name something people give up for the new year","Sweets/Sugar:26|Smoking:22|Junk food/Fast food:16|Social media:14|Alcohol/Drinking:12|Coffee:6"),
B("Name a city famous for its New Year's Eve celebration","New York/Times Square:46|Sydney:22|London:12|Dubai:8|Paris:6|Las Vegas:4"),
B("Name something people wear to a New Year's party","Sparkly outfit/Sequins/Sparkly dress:26|Party hat:22|Suit/Tuxedo:18|Glitter:12|New Year glasses/Glasses:10|Black dress:8"),
B("Name a drink people have to celebrate","Champagne:44|Wine:20|Sparkling juice/Cider:14|Beer:10|Cocktails:8|Soda:4"),
B("Name something people do on January 1st","Sleep in/Sleep:30|Watch TV:18|Clean up:16|Make resolutions:14|Eat leftovers:12|Visit family:8"),
B("Name something that makes noise at midnight","Fireworks:32|Party horns/Horn:24|Cheering:18|Clapping:12|Music:8|Poppers:4"),
B("Name a New Year tradition","Fireworks:24|Countdown:22|Kiss at midnight/Kiss:18|Resolutions:16|Auld Lang Syne:10|Ball drop:6")
],
diwali:[
B("Name something people light on Diwali","Diyas/Lamps/Diya:42|Candles:18|Firecrackers/Crackers:14|Sparklers:12|Fireworks:8|Lanterns:6"),
B("Name a Diwali sweet","Gulab jamun:26|Laddu/Ladoo:20|Kaju katli/Kaju barfi:14|Jalebi:12|Barfi:10|Rasgulla:6|Soan papdi:4|Peda:4"),
B("Name something people do to get ready for Diwali","Clean the house/Clean:32|Decorate:20|Make rangoli/Rangoli:18|Put up lights/Lights:14|Buy sweets:8|Paint:8"),
B("Name a god or goddess worshipped on Diwali","Lakshmi:56|Ganesh/Ganesha:28|Rama/Ram:8|Kali:4"),
B("Name something people buy for Diwali","Sweets:26|New clothes/Clothes:24|Gold/Jewellery/Jewelry:14|Crackers/Firecrackers:12|Gifts:10|Diyas:8|Utensils:4"),
B("Name a colour used in rangoli","Red:26|Yellow:20|Orange:16|Pink:14|Green:12|Blue:10"),
B("Name something people do on the day of Diwali","Puja/Pray:34|Light diyas:20|Eat sweets:16|Burst crackers/Fireworks:14|Meet family/Visit relatives:10|Exchange gifts:6"),
B("Name a savory snack people eat at Diwali","Samosa:30|Chakli:20|Namkeen/Mixture:16|Sev:12|Kachori:12|Murukku:8"),
B("Name a reason Diwali is celebrated","Rama returning to Ayodhya/Rama's return/Return of Rama:44|Good wins over evil/Victory of good over evil:30|Worship of Lakshmi:14|Harvest/New Year:6|Victory over Narakasura:4"),
B("Name something you see all over town during Diwali","Lights/Fairy lights:34|Fireworks:24|Diyas:16|Decorations:12|Crowds:8|Rangoli:4")
],
holi:[
B("Name a colour of Holi powder","Pink:26|Red:22|Yellow:18|Green:14|Blue:12|Orange:6"),
B("Name something people throw at Holi","Colour powder/Gulal/Colours/Colors:38|Water balloons:24|Water:18|Foam:10|Flowers:6|Mud:4"),
B("Name something people wear for Holi","White clothes/White t-shirt/White:40|Old clothes:22|Sunglasses:14|Kurta:12|Cap/Hat:6|Bandana/Scarf:4"),
B("Name a Holi food or drink","Thandai:28|Gujiya:26|Bhang:14|Dahi bhalla:10|Malpua:8|Papdi chaat/Chaat:8"),
B("Name something you put on your skin before Holi to protect it","Oil/Coconut oil:44|Moisturizer/Cream:22|Sunscreen:16|Vaseline:10|Lotion:6"),
B("Name a place on your body that gets coloured at Holi","Face:36|Hair:24|Clothes:16|Hands/Arms:12|Neck:6|Feet:4"),
B("Name something people do at a Holi party","Dance:32|Throw colour/Play with colours:24|Eat sweets/Eat:14|Sing:10|Splash water/Spray water:10|Take photos/Selfies:8"),
B("Name a Bollywood Holi song","Balam Pichkari/Balam:30|Rang Barse:26|Holi Khele Raghuveera/Raghuveera:14|Let's Play Holi/Do Me a Favour Let's Play Holi:12|Badtameez Dil:8|Go Pagal:6"),
B("Name a character in the story of Holi","Holika:30|Prahlad/Prahlada:28|Hiranyakashipu/Hiranyakashyap:18|Vishnu:14|Krishna:6"),
B("Name something that gets ruined at Holi","Clothes:36|Phone:24|Hair:14|Shoes:12|Camera:8|Glasses:4")
]
};

/* ---------- Meaning matching (free, offline) ----------
   A guess matches an answer when it MEANS the same: synonym groups, plural/-ing stems,
   filler words ignored, extra per-answer phrases in PAL. Used by ffMatch() in app.js. */
const FSTOP=new Set("the a an of and in on to with my your our some any their his her its it is are was were be been am i you we they he she me us them do did does done doing for at as by from this that these those just really very so too also about around up out have has had having get gets got getting take takes took taking put puts putting make makes made making go goes going went want wants wanted like would could should can will maybe probably usually always people someone something thing things one lots lot kind sort type".split(" "));
const fStem=w=>{w=w.toLowerCase().replace(/[^a-z0-9]/g,"");if(w.length>4){if(/ies$/.test(w))return w.slice(0,-3)+"y";if(/(sses|ches|shes|xes)$/.test(w))return w.slice(0,-2);if(/ing$/.test(w)&&w.length>5)return w.slice(0,-3);if(/ed$/.test(w)&&w.length>5)return w.slice(0,-2);}if(w.length>3&&/s$/.test(w)&&!/(ss|us|is)$/.test(w))return w.slice(0,-1);return w};
const fTok=s=>s.toLowerCase().replace(/&/g," and ").replace(/['’]/g,"").split(/[^a-z0-9]+/).filter(Boolean);
const FSYN=`phone,mobile,cell,cellphone,smartphone,iphone,android
charger,charging,cable,adapter,adaptor
tv,television,telly,tele
kid,child,children,toddler,baby
medicine,medication,meds,pill,tablet,drug
bathroom,toilet,restroom,washroom,loo,potty,pee,wc
scared,afraid,frightened,fear,terrified,spooked,monster,nightmare
tired,sleepy,exhausted,drowsy
thirsty,hungry,thirst,hunger,snack,drink
story,book,tale,bedtime story
game,gaming,videogame,console,minecraft,roblox
video,youtube,reel,tiktok,netflix,movie
social,instagram,insta,facebook,fb,twitter,snapchat,socialmedia,media
text,message,msg,sms,whatsapp,dm,call
email,mail,inbox,gmail
selfie,photo,picture,pic,photograph
remote,controller,clicker
key,keychain
glass,spectacle,spec,eyeglass,eyewear
wallet,purse,billfold
underwear,underpants,undies,knickers,boxer,brief
egg,omelette,omelet,scrambled,boiled
cereal,cornflake,muesli,granola
toast,bread,sandwich,butter
pancake,hotcake,crepe,waffle
oatmeal,oat,porridge,oats
fruit,banana,apple,mango
eat,eaten,ate,food,meal,hungry
sweater,jacket,coat,jumper,cardigan,sweatshirt,hoodie,warm,cold
married,marry,marriage,wedding,wed,spouse,husband,wife,bride,groom
doctor,dr,physician,doc,surgeon
youtuber,influencer,vlogger,streamer,tiktoker,blogger,creator
teacher,professor,tutor,educator,instructor
astronaut,spaceman,cosmonaut,space
police,cop,policeman,policewoman,constable,officer
pilot,aviator,airline
complain,moan,whine,grumble,gripe,sigh,groan,impatient
talk,chat,speak,converse,gossip,conversation
tap,foot,feet,fidget
daydream,dream,zone,think,wonder
traffic,jam,congestion,roadwork,construction
forgot,forget,forgotten,left,missing,missed
pack,ready,prepare,preparing,late,delay
fight,argue,quarrel,squabble,bicker,argument,brawl
lost,wrong,navigation,gps,map,direction
music,speaker,song,stereo,radio,loud
dog,bark,puppy,pet,pup
vacuum,hoover,cleaner
neighbor,neighbour
bottle,flask,hydration,water bottle
ornament,bauble,decoration,ball
light,led,fairy,lamp
tinsel,garland
candy,sweet,lollipop,treat,sugar,candy cane
star,topper
angel,fairy
present,gift,prezzie,unwrap
church,mass,midnight mass,service,pray,prayer,carol
dinner,feast,supper
movie,film,cinema
bicycle,bike,cycle
guitar,instrument,ukulele
stuffed,teddy,plush,bear
chocolate,choc,cocoa
orange,tangerine,satsuma,clementine
coal,charcoal
carrot,nose
stick,arm,twig,branch
eye,pebble
hat,cap,beanie
console,xbox,playstation,ps5,ps4,nintendo,switch
doll,barbie,dollhouse
puppy,kitten
lego,block,building
cookie,biscuit
eggnog,egg nog
cake,fruitcake,pudding,yule
ham,gammon
sleigh,sled,sledge
beard,whisker
suit,costume,outfit,tuxedo,tux,blazer
sack,bag
weight,exercise,fit,fitness,gym,workout,slim,lose weight,get fit
save,saving,savings,money,budget
healthy,healthier,diet,nutrition
smoke,smoking,cigarette,tobacco,vape
read,reading
learn,study,skill,course,class
travel,trip,vacation,holiday,journey
balloon,balloons
champagne,bubbly,prosecco,wine,alcohol,booze,beer
confetti,streamer
countdown,count,ten
hug,kiss,embrace
cheer,shout,scream,yell,celebrate
toast,clink,cheers
junk,fast food,junkfood,fastfood,burger
coffee,caffeine
newyork,nyc,times square,manhattan,new york
sydney,australia
sparkly,sequin,glitter,shiny,glittery,sparkle,sparkling
dress,gown,black
cider,juice
cocktail,mocktail
soda,cola,pop,coke,pepsi,soft drink
sleep,nap,rest,lie,hangover,bed
leftover,leftovers
clap,applause,clapping
popper,party popper,pop,horn,whistle,noisemaker
diya,lamp,deepak,deep,tealight,oil lamp,diyas
firecracker,cracker,patakha,patakhe,pataka,bomb
sparkler,phuljhadi
lantern,akash kandil
laddu,ladoo,laddoo,ladu
jalebi,jilebi,imarti
barfi,burfi,burfee
rasgulla,rasagulla,rosogolla,roshogolla
soan,sohan
peda,pedha
clean,tidy,dust,sweep,mop,scrub,wash,spring clean
decorate,decor,adorn
rangoli,kolam,alpana
paint,whitewash,renovate,repaint
lakshmi,laxmi,goddess
ganesh,ganesha,ganpati,vinayaka,elephant
rama,ram,raam,shri ram,sri ram
cloth,clothes,saree,sari,lehenga,kurta,garment,apparel
gold,jewel,jewelry,jewellery,jewelery,silver
utensil,vessel,steel,kitchenware
puja,pooja,worship,aarti,arti
chakli,chakri
namkeen,mixture,chivda,chiwda,bhujia
murukku,muruku
ayodhya,exile,return,returned,coming home
evil,victory,darkness,win
crowd,market,shopper
colour,color,powder,gulal,abir,rang
mud,dirt,clay
flower,petal,marigold
white,tshirt,tee
old,worn
sunglass,shade,goggle
bandana,scarf,headband
gujiya,gujia,ghujia,karanji
bhang,bhaang
dahi,bhalla,vada,vade
malpua,malpuwa
oil,coconut,mustard,almond
moisturizer,moisturiser,cream,lotion
face,cheek,forehead
hair,head,scalp
hand,arm
dance,dancing,dhol,bhangra,groove
splash,spray,pichkari,squirt,soak,drench
holika,holi
hiranyakashipu,hiranyakashyap,hiranyakashyapu,hiranyakshipu
vishnu,narasimha,narsimha,narayana
shoe,sneaker,footwear,sandal,chappal`.split("\n");
const fOne=new Map(),fPhr=[];
FSYN.forEach(l=>{const m=l.split(",").map(x=>x.trim()).filter(Boolean),root=fStem(m[0].split(" ")[0]);m.forEach((x,i)=>{const t=fTok(x).map(fStem);if(t.length>1)fPhr.push([t,root]);else if(t.length&&!fOne.has(t[0]))fOne.set(t[0],root)})});
fPhr.sort((a,b)=>b[0].length-a[0].length);
function ffCanon(s){let t=fTok(s).map(fStem).filter(Boolean);const neg=t.includes("not")||t.includes("no")||t.includes("dont")||t.includes("cant");
 for(const[p,r]of fPhr){for(let i=0;i+p.length<=t.length;i++)if(p.every((x,j)=>t[i+j]===x)){t.splice(i,p.length,r)}}
 t=t.filter(x=>!FSTOP.has(x)&&x!=="not"&&x!=="no"&&x!=="dont"&&x!=="cant").map(x=>fOne.get(x)||x);
 return{t:[...new Set(t)],neg}}
/* 0 = no match; higher = closer in meaning */
function ffSim(guess,variant){const g=ffCanon(guess),v=ffCanon(variant);if(!g.t.length||!v.t.length||g.neg!==v.neg)return 0;
 const gs=new Set(g.t),vs=new Set(v.t),gv=g.t.every(x=>vs.has(x)),vg=v.t.every(x=>gs.has(x));
 if(gv&&vg)return 3;if(gv)return 2.5;if(vg)return 2;return 0}
/* extra phrases for answers whose wording varies a lot (key = answer text, lowercase) */
const PAL={"back in my day":["when i was young","in my time","in my younger days","when i was a kid","in our time"],
"call me more":["call more often","phone me more","why dont you call","you never call","keep in touch","call me"],
"turn that down":["too loud","lower the volume","reduce the volume","volume down","keep it down","quiet down","be quiet"],
"when are you getting married":["when is the wedding","find a partner","when will you marry","settle down","any girlfriend","any boyfriend"],
"have you eaten":["did you eat","did you eat yet","are you hungry","eat something","you look thin","eat more","have some food"],
"wear a sweater":["its cold","wear a jacket","put on a sweater","dress warmly","take a jacket","wear warm clothes"],
"look at your phone":["use phone","scroll phone","check phone","play on phone","use your mobile","browse phone"],
"someone forgot something":["forgot something","went back home","had to go back","forgot luggage","left something behind"],
"packing":["getting ready","late packing","not ready","pack the car","loading the car"],
"kids fighting":["siblings arguing","arguing","children fighting","kids arguing","backseat fighting","kids crying"],
"wrong turn":["got lost","lost the way","missed the exit","wrong road","gps error"],
"not tired":["not sleepy","not sleepy yet","not tired yet","dont feel sleepy","i am awake","cant sleep"],
"want to watch tv":["want more tv","watch cartoons","one more show","want to play","still want to play"],
"scared of the dark":["afraid of the dark","fear of the dark","monsters","bad dreams","scared of monsters"],
"one more story":["read me a story","one more book","tell me a story","story please","another story"],
"lose weight":["get in shape","go to the gym","work out","exercise more","be healthier","get fit","fitness","burn fat"],
"save money":["spend less","save more","stop spending","budget better","be financially stable"],
"quit smoking":["stop smoking","give up smoking","no cigarettes","stop vaping"],
"learn something new":["learn a skill","learn a language","take a course","new hobby","study more"],
"kiss at midnight":["kiss someone","kiss your partner","new years kiss","midnight kiss"],
"ball drop":["times square ball","ball dropping","watch the ball drop"],
"auld lang syne":["sing a song","sing auld lang syne","sing the new year song"],
"watch fireworks":["see fireworks","fireworks show","look at fireworks"],
"rama returning to ayodhya":["lord rama coming home","ram came back","return of lord ram","ram returned home","rams homecoming","ram came home from exile"],
"good wins over evil":["good vs evil","light over darkness","victory of light","triumph of good","light wins over dark","good over bad"],
"worship of lakshmi":["lakshmi puja","goddess lakshmi","laxmi pooja","wealth goddess","worship goddess"],
"victory over narakasura":["krishna killed narakasura","narakasura vadh","krishna defeated demon","killing of narakasura"],
"clean the house":["cleaning","spring cleaning","tidy up","clean home","clean up the house","dusting"],
"burst crackers":["light crackers","fire crackers","set off crackers","play with crackers","burn crackers"],
"meet family":["visit relatives","family gathering","see relatives","family time","meet friends","get together"],
"exchange gifts":["give gifts","give presents","gift exchange","swap gifts","share gifts"],
"throw colour":["play with colours","play with colors","throw powder","color fight","smear colour","apply colour","play holi"],
"splash water":["water guns","water fight","pichkari","spray water","pour water","water gun"],
"old clothes":["clothes you dont mind ruining","cheap clothes","clothes to ruin","dirty clothes","spare clothes"],
"open a present":["open gifts","open presents","unwrap gifts","unwrap presents","exchange gifts","give gifts"],
"go to church":["midnight mass","attend mass","church service","carol service","pray","sing carols"],
"leave cookies for santa":["cookies and milk","milk and cookies","put out cookies","leave milk and cookies","feed the reindeer","leave carrots for reindeer"],
"video game console":["xbox","playstation","ps5","nintendo switch","game console","gaming console","video games"],
"small toys":["toy","little toys","toy cars","small gifts","trinkets"],
"party hats":["hat","party hat","paper hats","funny hats"],
"sleep in":["sleep late","lie in","stay in bed","rest","nap","recover","hangover","sleep"],
"make resolutions":["new years resolutions","set goals","write resolutions","plan the year","set new goals"],
"visit family":["see family","family visit","family lunch","family gathering"],
"countdown":["count down","count to ten","count down from ten","count backwards","10 9 8"],
"sparkly outfit":["sparkly dress","sequin dress","glitter outfit","shiny clothes","glam outfit","fancy outfit","party dress"],
"bicycle":["bike","cycle","big toy","oddly shaped gift"],
"red suit":["red coat","red outfit","santa suit","red clothes","red costume"],
"carrot nose":["carrot","orange nose","nose"],
"coal eyes":["eyes","button eyes","stone eyes","charcoal eyes"],
"stick arms":["arms","twig arms","branch arms","sticks","hands"]};
Object.keys(FF).forEach(k=>FF[k].forEach(b=>b.a.forEach(a=>{const x=PAL[a.t.toLowerCase()];if(x)a.al.push(...x)})));
