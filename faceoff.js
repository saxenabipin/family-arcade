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
