import{i as e,l as t,o as n,t as r}from"./index-Bi1sqH1b.js";import{a as i,i as a,n as o,r as s,t as c}from"./ImageDisplay-iAs_0W1w.js";import{t as l}from"./ProjectLinks-y4wryNRI.js";var u=t(n(),1),ee=e(),d=r();function f(e){let t=(0,ee.c)(11),{value:n,amount:r,selected:i,onToggle:a}=e,o;t[0]!==a||t[1]!==n?(o=()=>a(n),t[0]=a,t[1]=n,t[2]=o):o=t[2];let s=`rounded-full border px-3 py-1 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aquamarine ${i?`border-aquamarine bg-aquamarine/20 text-slate-900`:`border-slate-500/50 bg-white/50 text-slate-800 hover:bg-white/80`}`,c;t[3]===r?c=t[4]:(c=(0,d.jsx)(`span`,{className:`rounded-xl border border-blue-500 p-0.5 opacity-70`,children:r}),t[3]=r,t[4]=c);let l;return t[5]!==i||t[6]!==o||t[7]!==s||t[8]!==c||t[9]!==n?(l=(0,d.jsxs)(`button`,{type:`button`,"aria-pressed":i,onClick:o,className:s,children:[n,` `,c]}),t[5]=i,t[6]=o,t[7]=s,t[8]=c,t[9]=n,t[10]=l):l=t[10],l}function p(e){let t=(0,ee.c)(20),{markdownText:n,card:r}=e,i=n[r.name]??``,o;if(t[0]!==r.name){let e;t[2]===Symbol.for(`react.memo_cache_sentinel`)?(e=/[^A-Za-z0-9_]/g,t[2]=e):e=t[2],o=r.name.replace(e,`_`),t[0]=r.name,t[1]=o}else o=t[1];let l=o,u;if(t[3]!==r.name){let e;t[5]===Symbol.for(`react.memo_cache_sentinel`)?(e=/_/g,t[5]=e):e=t[5],u=r.name.replace(e,` `),t[3]=r.name,t[4]=u}else u=t[4];let f;t[6]!==i||t[7]!==u?(f=(0,d.jsx)(`div`,{className:`w-full max-w-200 ml-20`,children:(0,d.jsx)(s,{name:u,description:i})}),t[6]=i,t[7]=u,t[8]=f):f=t[8];let p=`images/MyHeroSnap-cropped/CustomCard-${l}.png`,m=`${r.cost} Cost, ${r.power} Power. ${r.effect}`,h;t[9]!==p||t[10]!==m?(h=(0,d.jsx)(c,{imageLocation:p,altText:m,coverImage:!0,className:`max-h-200`}),t[9]=p,t[10]=m,t[11]=h):h=t[11];let g;t[12]===r.connectedCard?g=t[13]:(g=r.connectedCard&&(0,d.jsx)(c,{imageLocation:`images/MyHeroSnap-cropped/CustomCard-${r.connectedCard}.png`,altText:`${r.connectedCard.replace(/_/g,` `)} connected card`,coverImage:!0,className:`max-h-200`}),t[12]=r.connectedCard,t[13]=g);let _;t[14]!==h||t[15]!==g?(_=(0,d.jsxs)(`div`,{className:`w-full max-w-250 items-center flex flex-row`,children:[h,g]}),t[14]=h,t[15]=g,t[16]=_):_=t[16];let v;return t[17]!==f||t[18]!==_?(v=(0,d.jsx)(a,{className:`bg-sky-300 text-text-light flex justify-center`,children:(0,d.jsxs)(`div`,{className:`mx-auto flex w-full max-w-8xl flex-row items-center justify-center gap-8 md:flex-row`,children:[f,_]})}),t[17]=f,t[18]=_,t[19]=v):v=t[19],v}var m=JSON.parse(`[{"name":"Deku","cost":"0","power":"0","effect":"The first this card gains \\npermanent Power, double it.","connectedCard":"","ability":""},{"name":"Nezu","cost":"1","power":"1","effect":"Ongoing: Your hand size is 10. \\nHas +1 Power for each card in your hand above 7","connectedCard":"","ability":"Ongoing"},{"name":"Present_Mic","cost":"1","power":"1","effect":"When a card with an Activate ability \\nis played here, activate it \\n(without using up it's Activate abilities)","connectedCard":"","ability":"Activate"},{"name":"Dynamight","cost":"1","power":"1","effect":"End of Turn: If there is a card with more \\npower at this location, gain 2 Power","connectedCard":"","ability":"End of Turn"},{"name":"Mei_Hatsume","cost":"1","power":"2","effect":"The first time you play a card of a unique Energy \\ncost, give it +1 Power","connectedCard":"","ability":""},{"name":"Pixie-Bob","cost":"1","power":"2","effect":"On Reveal: Add a Rock here. \\nOngoing: You can move a Rock each turn","connectedCard":"","ability":"On Reveal, Ongoing"},{"name":"Cellophane","cost":"1","power":"3","effect":"When this moves, move the weakest\\nenemy along with it (if possible).","connectedCard":"","ability":"Move"},{"name":"Eri","cost":"2","power":"-1","effect":"Activate: Revert all the changes that has \\nhappened on this location this turn\\n(Can't be used on the last turn)","connectedCard":"","ability":"Activate"},{"name":"Curious","cost":"2","power":"1","effect":"When your opponent plays \\na card here, give it -2 Power.","connectedCard":"","ability":""},{"name":"Himiko_Toga","cost":"2","power":"1","effect":"On Reveal: Transform into a copy of \\nthe last card that got its Power reduced","connectedCard":"","ability":"On Reveal"},{"name":"Uravity","cost":"2","power":"1","effect":"End of Turn: Return the first card played at this turn \\nat this location for both players to their hand","connectedCard":"","ability":"End of Turn"},{"name":"Chargebolt","cost":"2","power":"2","effect":"The first this card gains permanent Power, \\nalso get that much extra Energy next turn","connectedCard":"","ability":""},{"name":"Edgeshot","cost":"2","power":"2","effect":"When this moves draw a card","connectedCard":"","ability":"Move"},{"name":"Earphone_Jack","cost":"2","power":"3","effect":"Ongoing: Has Power equal to the most \\nexpensive card in your opponents hand","connectedCard":"","ability":"Ongoing"},{"name":"Eraserhead","cost":"2","power":"3","effect":"Activate: Remove the text of all \\ncards played here this turn.","connectedCard":"","ability":"Activate"},{"name":"Mt_Lady","cost":"2","power":"3","effect":"Ongoing: If your deck is empty +6 Power","connectedCard":"","ability":"Ongoing"},{"name":"Best_Jeanist","cost":"2","power":"3","effect":"Activate: Cards cannot move this turn. \\nCards that try to move lose 2 Power","connectedCard":"","ability":"Activate"},{"name":"One_For_All","cost":"2","power":"-","effect":"On Reveal: Give a card here +2 Power for each time \\nOne For All has been played and \\nWhen Destroyed: Return One For All to hand","connectedCard":"","ability":"Destroy"},{"name":"Hawks","cost":"3","power":"2","effect":"On Reveal: Add 1 Power Feathers to all locations. ","connectedCard":"Fierce_Feather","ability":"Move, On Reveal"},{"name":"Tsukuyomi","cost":"3","power":"2","effect":"On Reveal: Add Dark Shadow\\nwith twice my Power here. \\nWhen one of us Moves, we both Move","connectedCard":"","ability":"Move, On Reveal"},{"name":"Oboro_Shirakumo","cost":"3","power":"2","effect":"Movable once.\\nWhen this is destroyed, replace it with Kurogiri","connectedCard":"Kurogiri","ability":"Destroy, Move"},{"name":"All_For_One","cost":"3","power":"2","effect":"End of Turn: If the lowest power card here \\nis weaker than All For One, merge it into \\nthis and move to a new location.","connectedCard":"","ability":"End of Turn"},{"name":"La_Brava","cost":"3","power":"2","effect":"When you play a card with reduced cost, \\ngive it power equal to its cost reduction","connectedCard":"","ability":""},{"name":"Twice","cost":"3","power":"3","effect":"Whenever you Discard a \\ncard, create a copy of this.","connectedCard":"","ability":"Discard"},{"name":"Mr._Compress","cost":"3","power":"4","effect":"On Reveal: Unreveal the last card played.\\nIt's revealed again at the end of the game.","connectedCard":"","ability":"On Reveal"},{"name":"Froppy","cost":"3","power":"5","effect":"When you return another card to your hand this\\ncard follows and reduces both cards cost by 2","connectedCard":"","ability":""},{"name":"Creati","cost":"3","power":"5","effect":"Start of turn: Add a card with cost \\nequal to your Max Energy to your hand","connectedCard":"","ability":""},{"name":"Mirko","cost":"3","power":"7","effect":"End of Turn: Move this to where\\nthe strongest enemy card is","connectedCard":"","ability":"End of Turn"},{"name":"Lemillion","cost":"4","power":"2","effect":"Movable. When this enters a location, return\\nthe weakest enemy card there to their hand.","connectedCard":"","ability":"Move"},{"name":"Suneater","cost":"4","power":"2","effect":"Ongoing: Has +3 Power for each\\nkeyword among your other cards","connectedCard":"","ability":"Ongoing"},{"name":"Dabi","cost":"4","power":"3","effect":"Activate: Gain Power equal to thrice\\nyour unspent energy this turn. ","connectedCard":"","ability":"Activate"},{"name":"Lady_Nagant","cost":"4","power":"6","effect":"On Reveal: If there is exactly one\\nenemy card here, destroy it.","connectedCard":"","ability":"Destroy, On Reveal"},{"name":"Overhaul","cost":"4","power":"7","effect":"On Reveal: Destroy the last played \\nCard here, then resummon it.","connectedCard":"","ability":"Destroy, On Reveal"},{"name":"Nejire-Chan","cost":"4","power":"7","effect":"Ongoing: 4 Cost cards cost 2 less.","connectedCard":"","ability":"Ongoing"},{"name":"Gigantomachia","cost":"4","power":"13","effect":"Can only be played if have a\\ncard that cost 6 or more here","connectedCard":"","ability":""},{"name":"Plus_Ultra!","cost":"4","power":"-","effect":"On Reveal: Double the Power of all your cards here","connectedCard":"","ability":"On Reveal"},{"name":"Redestro","cost":"5","power":"2","effect":"Ongoing: Has +2 Power for \\neach Created Card in play","connectedCard":"","ability":"Ongoing"},{"name":"Shoto","cost":"5","power":"5","effect":"On Reveal: If you have the same Power \\nat the other two locations, gain \\nOngoing: +5 Power at all locations","connectedCard":"","ability":"On Reveal"},{"name":"Star_and_Stripe","cost":"5","power":"6","effect":"When you add this to your deck, choose two \\ncards not in your deck. On Reveal: Add them \\nto your hand, they cost 1 less.","connectedCard":"","ability":"On Reveal"},{"name":"Endeavor","cost":"5","power":"8","effect":"Objective: Permanently increase the Power of\\ncards 10 times -> Double this cards Power.","connectedCard":"","ability":"Objective"},{"name":"Shigaraki","cost":"6","power":"12","effect":"On Reveal: If you have the most Power here,\\ndestroy this location and move to another one","connectedCard":"","ability":"Destroy, On Reveal"},{"name":"All_Might","cost":"6","power":"18","effect":"Can only be played if you are\\nlosing this location by 10 or more","connectedCard":"","ability":""},{"name":"Gentle_Criminal","cost":"7","power":"11","effect":"Costs 1 less for each card returned \\nto a player's hand this game","connectedCard":"","ability":""}]`),h=[`Activate`,`Destroy`,`Discard`,`End of Turn`,`Move`,`Objective`,`On Reveal`,`Ongoing`];function g(e){return h.includes(e)}function _(e){return e.trim()?e.split(`,`).map(e=>{let t=e.trim();if(!g(t))throw Error(`Unknown Snap ability: "${t}"`);return t}):[]}var v=m.map(e=>({...e,cost:Number(e.cost),power:e.power===`-`?`-`:Number(e.power),ability:_(e.ability)})),te=o(`### Overview\r
I’ve been playing a lot of Marvel Snap lately and I'm a fan of designing custom cards for card games, but my Marvel lore knowledge doesn't stretch far beyond the movies. So instead I took another hero franchise I know a lot about and made cards for it. So here is My Hero Snap, and my thoughts about how to represent characters of My Hero Academia in Snap. I made the cards in this card maker linked below, which is very well made.\r
\r
&nbsp;\r
\r
All rights reserved to Marvel Snap and My Hero Academia. Also, spoilers ahead for all of MHA\r
\r
### All_Might\r
*Have no fear, because I am here!*\r
\r
&nbsp;\r
\r
For the symbol of peace himself, All Might. I wanted a simple design with a lot of power, since All Might is all about showing up and saving the day when things look impossible.\r
\r
&nbsp;\r
\r
18 Power is a lot (14 is baseline for 6 costs, see Hulk), but the requirement can also be pretty limiting. Good synergy with War Machine (allow him to be placed wherever), Taskmaster (copy 18 power) and Hela (revive him after discarding)\r
\r
### Dynamight\r
*Can I still catch up to you Izuko?*\r
\r
&nbsp;\r
\r
We have the explody boy, Katsuki Bakugo. I wanted to play into his strive to be the best and rival nature with Deku and Shouto, so he grows in strength when he has stronger combatants near him, no matter if they are friend or foe.\r
\r
&nbsp;\r
\r
He is obviously strong in decks that play cards with high power and also with the First Steps variants of the fantastic four for End of Turn synergies. Nebula is a good comparison point, though he grows with competition not without it.\r
\r
### Shoto\r
*I want it, too. I'll be a hero!*\r
\r
&nbsp;\r
\r
If we have Bakugo, we of course also need the third member of the trio, Shoto. I knew I wanted some effect to symbolize both sides of his quirk here, and how he became stronger after realizing using them together. So to get max value out of Shoto you need to sync both sides of your board, and if you do you have 20 Power for 5 energy.\r
\r
&nbsp;\r
\r
That's double the power of Black Panther, and Shoto works well with On Reveal triggers (Wong, Odin, Grandmaster) too. But actually getting him to trigger will be a hard challenge, and he doesn't synergize with handbuff synergies like BP. He is also easily countered by the opponent giving you negative cards or by the effects of locations. Finally, gaining Ongoing effects by On Reveal is fun design space that they haven't explored\r
\r
### Chargebolt\r
*Don't waste your breath. Costumes? Check. On the scene? Check. That makes us heroes*\r
\r
&nbsp;\r
\r
I don't exactly know what order I'm doing these in so lets take Kaminari because I like the design I got for him. Energy powers from marvel often translate into gaining energy in snap, and Chargebolt will be no different. Throw a big buff on him and play big cards next.\r
\r
&nbsp;\r
\r
As a 2 mana gain energy card Chargebolt can be compared to Psylocke or Jennifer Kale, but unlike\r
them he won't gain energy on his own. He can instead provide a big burst of energy as long as you\r
can buff him. Forge or Ironheart can easily give him 2 or 3 power, but if you want more than you\r
have to figure out a good combo.\r
\r
### Earphone_Jack\r
*Shouldn't you wait to say that until after you've beaten us to that, All For One?*\r
\r
&nbsp;\r
\r
While Jiro has some impressive power (seriously, she blocked an attack from AFO), she is also one of\r
the few with some scouting abilities in MHA. I wanted to capture that on a card and provide an\r
interesting tech option. She won't tell what cards your opponent is holding but by knowing their\r
the cost of the most expensive costs, you can make some educated guesses. Have they drawn their Hela/Thanos/Odin/Whatever big payoff they run yet?\r
\r
&nbsp;\r
\r
She's not likely to have great power on her own at the end, and reverts to the printed 3 if your opponents hand is empty. She could also be good in a disruption deck, with cards like Iceman, Sandman or even Baron Mordo to make your opponents cards more expensive.\r
\r
### Creati\r
*We've got to start at the bottom and work up! And if we don't earnestly cheer each other on... we'll never be top heroes!*\r
\r
&nbsp;\r
\r
Creati is extremely versatile but lacking in direct power. This card is extremely versatile but\r
lacking in direct power. You will always have a cost to play the after you play Momo, but\r
the chance it synergizes with the rest of your deck is slim.\r
\r
&nbsp;\r
\r
At first I just made her ability an On Reveal for one turn, but making her Start of Turn makes her more unique and a lot more powerful. Still without any discounts or bonuses on the card you got, I don't think she's OP in any deck.\r
\r
### Froppy\r
*Call me Tsu*\r
\r
&nbsp;\r
\r
Froppy is bouncy, bounce is a fun deck. I don't have too much to add here, she is cooperative and\r
she bounces. Kero Kero.\r
\r
&nbsp;\r
\r
1 (and then later 0) cost Beast would be fun. Can help you trigger on play synergies more times She\r
can also reduce Kitty Pride to 0 so you can play her every turn, though that combo might be too slow\r
\r
### Tsukuyomi\r
*Even darkness... comes in a range of shades. So you don't get... to speak of the dark. That muddied, dismal darkness you brought about... we've already devoured it whole.*\r
\r
&nbsp;\r
\r
I love my edgy bird. Dark Shadow grows with Tokoyami and follows where he goes. Handbuff him to grow\r
your Dark Shadow even more.\r
\r
&nbsp;\r
\r
Without buffs it's a 6 power for 3 over two bodies (comparable to Baron Zemo) Every +1 gives this +3\r
total. Wong and Odin provide great synergies to get more Dark Shadows, creating some strange lore\r
questions...\r
\r
### Hawks\r
*If everyone... If all of us... are even a little bit capable of seeing each other as united as one, then... I see a future where Heroes have time to kill. One so bright, we can't help but grin.*\r
\r
&nbsp;\r
\r
After Tokoyami we need his mentor and the number 2 hero. Second best bird Hawks lack direct power\r
but he provides great support to others, which is exactly how Hawks operates in universe.\r
\r
&nbsp;\r
\r
Great in a Move deck, providing move for a late drawn Dagger or Human Torch. Also a good option for versatility in other decks, to move around tech cards where fit better.\r
\r
### Edgeshot\r
*One must never neglect defense. Especially when attacking...*\r
\r
&nbsp;\r
\r
Lets move to another Pro Hero that works well with Hawks, number 4 Edgeshot. Edgeshot provides card\r
draw which reflects his versatility. He is best if he can quickly move around and take down foes.\r
\r
&nbsp;\r
\r
Card draw, especially for this cheap, is rare in Snap, but Edgeshot does nothing on his own. He\r
would slot nicely into a cheaper move deck where you can use Iron Fist, Ghost Spider, or Hawks to\r
move him.\r
\r
### Mt_Lady\r
*Today's my debut! Pleased to meet you all! You can call me Mt. Lady*\r
\r
&nbsp;\r
\r
This is one design I'm really happy with. Mt Lady quirk lets her change her size, but she only has\r
two possible options; her default size and house sized. So I wanted a way to let her change between\r
two power levels. She also has a character arc in the background, of going from a hero who's only\r
really in it for the fame, to one of the most dedicated ones who puts her life on the line when\r
there is nothing left. Like when your deck is empty.\r
\r
&nbsp;\r
\r
When I made her design first I was worried she might potentially be OP, at 9 Power for 2 but the new\r
Lin Lie can be 13 Power over two bodies and I haven’t seen him run so she should be fine. \r
\r
### Mirko\r
*I live every day of my life like there's no tomorrow so that when my number's up, I can check out with no regrets! No way this horde of zombies is gonna end Mirko the hero!*\r
\r
&nbsp;\r
\r
Mirko hops over to where the strongest villains are so of course her Snap card got to do that too.\r
Makes her a bit unpredictable perhaps, but also triggers move synergies. Your opponent also has good\r
counterplay since they effectively decide where she stays, unless you have other move cards to mess\r
with their plans, that is...\r
\r
### Eraserhead\r
*No, I can't afford to die. If I die... there'll be no one left to hold him back! I still... have to watch... over them. Until they graduate and become heroes!*\r
\r
Eraserhead needed some kind of disabling ability, but between Cosmo, Enchantress, Alioth and others\r
that design space is very filled in Snap. Using Activate gives your opponent a warning that the\r
effect is coming, but allows the effect to be quite powerful. Time it right and get high value, time\r
it wrong and he has no ability. He does work on your cards too, but maybe you can use that to your\r
advantage\r
\r
&nbsp;\r
\r
Eraserhead also has some interesting move synergies, to move him and activate him where your\r
opponent doesn't expect him to show up.\r
\r
### Shigaraki\r
*Nah. 'Cause I'm a villain. I fight in the name of evil... To destroy. Doesn't matter... if you stamp out my hatred. Even if I wind up hollow... The villains... need a hero of their own*\r
\r
&nbsp;\r
\r
We've had a lot of heroes, so how about some villains. Shigaraki obviously needs to destroy, and\r
that's what he does. Turning location areas to dust. Could have a very cool animation.\r
\r
&nbsp;\r
\r
The only current card in Snap to destroy locations is Galactus, and Shigaraki acts as sort of\r
opposite to him. Destroying the location you play him on instead of the others. More power and no\r
restriction on allies, but also you are destroying those allies when you dust the location, so plan\r
with care.\r
\r
### Oboro_Shirakumo\r
*I am... protector... of what?*\r
\r
&nbsp;\r
\r
Kurogiri needs to be able to move loads of people, but I couldn't exactly just make him a better\r
version of Madame Web. But we have a backstory to take from, and Kurogiri has a Winter Soldier-esque\r
background so I just used that mechanic. Instead of just a big body, he gives you near limitless\r
location movement. Now he's really good...in a very specific Move & Destroy deck.\r
### Gigantomachia\r
*A king... must inspire dread. Must be admired. Must be strong*\r
\r
&nbsp;\r
\r
Gigantomachia is a big dumb brute, just as All For One wanted him. He needs his masters order and\r
will only go there. I made him slightly more powerful than similar cards like Cull Obsidian and\r
Crossbones, because having a 6 or higher cost card is a harder requirement than those two.\r
\r
### Overhaul\r
*You're willing to die for me, right?*\r
\r
&nbsp;\r
\r
For the opposite of Gigantomachia simplicity while still on the villain side, we have Overhaul.\r
There are a lot of potential synergies here and a lot of interplay with your opponent. On Reveal and\r
Destroy synergies, maybe both with Firehair.\r
\r
### Himiko_Toga\r
*I wanted to become other people so badly. So in fits of jealousy and affection... I drank all of their blood.*\r
\r
&nbsp;\r
\r
Designing Toga was a bit of a challenge. Marvel already has Morph and Mystique as shapeshifters, and\r
to a lesser degree Prodigy and Chameleon which also copy abilities. So I designed it with Toga's\r
blood connection in mind, cause you know blood loss is losing power, right? Could make some fun deck\r
building options. \r
\r
&nbsp;\r
\r
Drop Hazmat, Lauffy or activate Omega Sentinel and copy one of the opponents\r
cards. Maybe even run this with Yellowjacket and copy one of your powerful cards.\r
\r
### Curious\r
*Are you not keen on being interviewed, Himiko Toga? I'm afraid that's too bad. I haven't backed down from a good story ever since my first year in this biz. So I hope you understand, Himiko Toga, that I will strip you bare.*\r
\r
&nbsp;\r
\r
And to interview Toga, we Curious, who Horikoshi gave a cool design and power and then just killed\r
in the same arc. She is a defensive version of Angela, and a bounce counter if that deck somehow\r
becomes high tier. Not the most complex card, but it fit well for her mines quirk.\r
\r
### Lady_Nagant\r
*I'd been stained by darkness and lost faith in the light... until you and my successor came around to remind me... of how I felt back then... with my bright and shining hopes. And of my reason for being.*\r
\r
&nbsp;\r
\r
And for an anti-hero of sorts, Lady Nagant. She is a marksman that can deal with anything, but as a\r
sniper she is better at taking out solo targets. I don't know how powerful she is exactly, but she\r
should be fine. \r
\r
Also her gun with a Frame Break effect on the card would look fantastic.\r
\r
### All_For_One\r
*Why do they assume tomorrow will come for them? No, I won't grant them a moment's rest. Because it's my turn now, and my turn will never end*\r
\r
&nbsp;\r
\r
In designing All For One I wanted to keep his scheming nature, longevity and power stealing abilities. To do that I wanted to have start early, but I can't have All For One cost 1 or 2, can I? Maybe he could have had a Havok like ability reducing your Energy gain, could work well with his selfishness. I also considered something like First Steps Galactus, but in the end I settled on this design.\r
\r
&nbsp;\r
\r
Get him early, feed him week cards and let him grow to a big threat. If your opponent has a 1 Power card then he's a 3/3 on turn 3 (effectively a 3/4 since he removed 1 power for them). Then he could eat a 2 power card and then a 4 power, then an 8 power card. But that's the ideal situation, and All For One has no qualms about eating your cards if they are weaker.\r
\r
### Best_Jeanist\r
*You've overreached and are now coming apart at the seams... like cheap, inferior denim!*\r
\r
&nbsp;\r
\r
My initial design for Best Jeanist was pretty much just the design for Mercury, but then I had to redesign since she got added. This is fine, a versatile move counter that fits thematically. There might be a better jeanist design out there.\r
\r
### Cellophane\r
*Unlike some of you, my life wasn't full of wild highs and tragic lows. All I had pushing me forward was, like, not wanting to fall behind on the next practical exam, or whatever. And y'know... it's been some tough times, for him. The guy used to look all zonked-out and empty! Anyone'd be better off... not going through all that miserable, tragic crap!*\r
\r
&nbsp;\r
\r
Hanta is simple and reliable, a solid option in a control deck. He moves, grabs an enemy in tape and brings them along to be shot by Kingpin...Okay the flavor interaction there is odd, but that's Snap for you. Could be run in some decks, fun draft pick.\r
\r
### Dabi\r
*You must've thought, "As long as I face the future, I can be better!" I can tell you're at a loss for words, so here's the answer! **The past never dies!** Get it yet!? Y'reap what you sow! Let's tango, you and me—Enji Todoroki!! A dance with your son, here in hell!!*\r
\r
&nbsp;\r
\r
Thrice is a dangerous text line, but I think it's fine?? Sure play Dabi on turn 4, activate him on 5 without playing anything and he gets 18 power, but you also effectively paid 9 energy for that. That's bad value. He has a lot of synergy potential with Sunspot, She Hulk, Infininaut and energy generating cards, but he should be fine. And Dabi being high power with limited control, that's excellent flavor right there.\r
\r
### Deku\r
*I'm not gonna be your worthless punching bag Deku forever... Kacchan. I'm... I'm the Deku who always does his best!*\r
\r
&nbsp;\r
\r
This may seem like a strange design for Deku and it has nothing to do with One For All directly, but it's more about the spirit of it. Izuko Midoria has the will and intelligence to be a hero, but no power. Give him something, and he will give a 100% (see what I did there). It's also a bit of a reference to the thousands of fanfics out there that give him some other quirk or power, and let the story operate from there.\r
\r
&nbsp;\r
\r
Deku is great with Hulkbuster, Stick, Maverick and other big buffs. Small +1s don't give him too much to work with. 0 cost is maybe a bit risk, I debated putting him at 1 cost, but it felt like he would see no play then.\r
\r
### Endeavor\r
*That's right, you'll never be All Might, or Deku. Because I've only ever done battle with the weakness within. So don't even dwell... on the notion of some grand rebirth. Go on, keep cursing the true enemy - that weakness. That's... the only thing... that has kept you alive.*\r
\r
&nbsp;\r
\r
For a rarer take, Endeavor might actually be my favorite character from my hero. His redemption arc is masterfully written, and MHA is at it's best when it's Keeping Up With The Todorokis. That didn't make his card easier to make. I went with something a bit unorthodox maybe, but as we see in his internship arc, Enji is actually a great teacher and he has trained all his life to catch up to All Might. Every little Power increase helps, and gets you a 5/16 if you succeed. 10 felt like a pretty high number, but it's doable with Venus, Angela, Mei Hatsume, Ironheart and the like. \r
\r
&nbsp;\r
\r
Even with a PROMINENCE BURN double he doesn't still catch up to All Might, without external support which is some ludo narrative connection I love.\r
\r
### Eri\r
*Sensei. Deku and all his friends did all that fun stuff with me, so... once this bad day is all over... I wanna sing for them. I know... that I can't help a lot... but let me fight too!*\r
\r
&nbsp;\r
\r
Eri isn't a fighter, but her powerful Quirk makes for an interesting card. I like the mindgames potential in Activate.\r
\r
### Gentle_Criminal\r
*To carve my name in history, for future generations! So that going forward, someone out there... will give a moment's thought to the way I lived, and aspire to it. And this dream is no longer mine alone. Today marks my first step towards true infamy. My dream would be trifling indeed if your words could move me to abandon my course! As you are a U.A. student... I assume you can comprehend... my penchant to dream.*\r
\r
&nbsp;\r
\r
It's a bit strange making Gentle the highest cost card in the set, but I feel bounce decks could use a card like Death and he is a pretty good fit for it. I could see myself replacing Sasquatch with him in some decks or doubling up to have two high power drops in the final turn. Destroying cards feels easier than bouncing in many cases, so I don't think he's OP though.\r
\r
### La_Brava\r
*Pleeease? I'm already a criminal, what with all the hacking. Besides, as long as I'm with you, Gentle... I'll be happy no matter what happens.*\r
\r
&nbsp;\r
\r
Of course La Brava and Gentle have to synergize, and I like this effect. Good in a variety of decks with cards like Quinjet and Sera too. Originally I was gonna have double cost reductions, but that's both more boring and more abusable for crazy combs with cards Sera.\r
\r
### Lemillion\r
*A world without smiles and humour has no bright future*\r
\r
&nbsp;\r
\r
Lemillion's power is similar to Kitty Pride's but his phasing allows him to build up speed and POWER by phasing through the ground. He is still really limited against tough opponents. I'm flavoring his punches as bounces rather than destroy effects, since that seems far more his vibe. He might be a bit too strong though. A few movement triggers and you can return most of your opponents board.\r
### Mei_Hatsume\r
*We may not be fighters... but just like how you guys are trying every trick in the book to protect as many as possible... we're... tackling it in our own way. Inventing stuff... is how the support course does heroics.*\r
\r
&nbsp;\r
\r
Mei has an invention for everyone, as long as you have something unique to bring. Drop her on turn 1 and she could give you +6 worth of buffs, but that's requiring optimal draws. Maybe she could be a 1/1. \r
### Mr._Compress\r
*Voila! The curtain rises on the first and final escape artist performance of Mr. Compress!!*\r
\r
&nbsp;\r
\r
I had a few designs for Compress, since his marbles could do a few different mechanics. I tried something that would allow you to steal cards somehow. But I ended up with this quite simple design, that I like. He has a lot of potential synergies and use cases, and can use his bubbles on both your and your opponents card. Only problem is that his final design is kinda close to Overhaul's.\r
### Nejire-Chan\r
*Whenever I'd get curious and try to learn about others, I'd wind up driving them away. But then... you asked me that. I got... to learn so much about you two here. And now... I'm all the stronger for it.*\r
\r
&nbsp;\r
\r
I wanted to give Nejire a supportive effect since her vertality allows her to use her quirk in supportive ways. Since I made all of the Big Three be 4 cost, this seemed like an alright effect. \r
### Nezu\r
*The single step... feels like an impossible journey. And I believe... once someone takes that unlikely step and carves a path... the ultimate hero rise up. One who surpasses even Yagi. Yes, even All Might Himself.*\r
\r
&nbsp;\r
\r
Ah, the principal. He had to keep his planner status in his card somehow, and Snap doesn't have a way to increase hand size yet, so it seemed like an obvious ability. Could be 0 power, since hand size increase is powerful.\r
### One_For_All\r
*The first person cultivates the power, and then passes it on to another. The next refines it and passes it on again. In this way, those crying out to be saved and those with brave and true hearts link to form a crystalline network of power!*\r
\r
&nbsp;\r
\r
One For All seemed like it could be a card of it's own now that Snap is doing spell cards. This design has good flavor, even it might be strange that it does best in a destroy deck. But destroy decks run Uncle Ben, Carnage and Bucky together anyways, and I don't they would normally work together. If you play it six times, it's plus 12 power for 6, but you could harness the power on destroyed cards with cards like Venom and Knull.\r
### Pixie-Bob\r
\r
\r
&nbsp;\r
\r
Pixie Box is clearly the most powerful member of her team, and since Snap started adding some rock synergy, I though this was a nice design. Moving rocks fits her flavor and could maybe be useful in some kinda deck?\r
### Plus_Ultra!\r
*PLUS ULTRA: PROMINENCE BURN!*\r
\r
&nbsp;\r
\r
Feels powerful at 4 at first glance, but 90% of the time this is just weaker than playing Iron Man. Could have some good uses with Boost synergies\r
### Present_Mic\r
*The great hero Napoleon Bonaparte once said... 'True heroism consists in being superior to the ills of life.' Plus Ultra!! Break a leg, everyone!!*\r
\r
&nbsp;\r
\r
I was thinking of an effect for Midnight and wanted to synergize with all the Activate effects I was making, but then I realized this effect obviusly fits Present Mic much better, since he's explains all the quicks in the anime. He's cheaper than Jocasta who has a similar effect, but you can't set him up in the same way.\r
### Redestro\r
*We will tear down the existing framework and rebuild this world... as a place where people are free to be themselves and use their abilities as they see fit!*\r
\r
&nbsp;\r
\r
Redestro was going to deal with Created Cards from the start, he both makes them by his company and reacts to them, stress quirk growing more powerful to surprises. So why not just make him grow powerful from both. This is maybe slightly overtuned? Drop Ultron next turn and he can get 18 power, but then you have a board of 2 power drones that lose the other locations. So it might be fine. I was more considering a collector package, so maybe he should only get power for cards created in hand like Victoria Hand.\r
\r
### Star_and_Stripe\r
*I'll never forget the sight of those two hair tufts! He was my role model from that day forward!! As a show of my own even greater dedication to peace, I went for... eight tufts!*\r
\r
&nbsp;\r
\r
New Order needed to be something game breaking, and I think this effect certainly fits. My first design was just "Ongoing: Your cards cost 0, but you can only play 2 cards a turn." but War Machine breaks that completely. This effect is even stranger, but I don't think it's game breaking. Should be able to lead to some fun combos.\r
### Suneater\r
*I might not understand your grief. Your rage. Everything that led you here... but I know all about solid bonds!! And my friends don't use each other... because friends don't eat friends.*\r
\r
&nbsp;\r
\r
I'm counting searchable words; On Reveal, Ongoing, Move, Activate, Destroy and Discard as keywords, so in a crazy deck Suneater can have 20 power. But as we saw, when Tamaki gets a chance to eat a lot he can be pretty powerful. Aurora has the closest comparable ability and she could hypothetically be 27 power spread out over different areas with boost and on reveal synergy.\r
### Twice\r
*There's no place for insane guys like me in society. As for the people heroes like to save... yeah, they're always the good, virtuous ones. Anyway, I finally accepted me for me and decided to make myself useful to the League of Villains... because I wanna be okay with me being me*\r
\r
&nbsp;\r
\r
Similarly to Toga with shapeshifters, Snap already has a few copy cards with Mister Sinister, Brood and Multiple Man. But this effect feels unique and pretty interesting deckbuilding option. You need to buff Twice, have a way to move one or two copies, but then you can just Modok and a get a board full of them as he doubles exponentially. \r
\r
### Uravity\r
*When I saw him struggling, with the odds stacked against him... it got me thinking... Who protects the heroes when they need protecting?*\r
\r
&nbsp;\r
\r
Defensive bounce card? Feels like a nice niche. She can protect a location from decks that rely on few big cards and bounce good on reveal effects. Play two things at once and sneak past. `),ne=Array.from(new Set(v.map(e=>e.cost))).sort((e,t)=>e-t),re=Array.from(new Set(v.map(e=>e.power))).sort((e,t)=>e===`-`?1:t===`-`?-1:e-t);function y(){let e=(0,ee.c)(81),[t,n]=(0,u.useState)(``),[r,o]=(0,u.useState)(`name`),[c,p]=(0,u.useState)(`asc`),m;e[0]===Symbol.for(`react.memo_cache_sentinel`)?(m=[],e[0]=m):m=e[0];let[g,_]=(0,u.useState)(m),y;e[1]===Symbol.for(`react.memo_cache_sentinel`)?(y=[],e[1]=y):y=e[1];let[b,se]=(0,u.useState)(y),x;e[2]===Symbol.for(`react.memo_cache_sentinel`)?(x=[],e[2]=x):x=e[2];let[S,ce]=(0,u.useState)(x),C,w,T,E;if(e[3]!==t||e[4]!==S||e[5]!==g||e[6]!==b||e[7]!==r||e[8]!==c){let n=t.trim().toLocaleLowerCase(),i=oe,a=e=>{let t=i(`${e.name} ${e.effect} ${e.connectedCard}`);return!n||t.includes(i(n))};T=v.filter(e=>{let t=g.length===0||g.includes(e.cost),n=b.length===0||b.includes(e.power),r=S.length===0||e.ability.some(e=>S.includes(e));return a(e)&&t&&n&&r}),w=new Map,E=new Map,C=new Map,v.forEach(e=>{a(e)&&(b.length===0||b.includes(e.power))&&(S.length===0||e.ability.some(e=>S.includes(e)))&&w.set(e.cost,(w.get(e.cost)??0)+1),a(e)&&(g.length===0||g.includes(e.cost))&&(S.length===0||e.ability.some(e=>S.includes(e)))&&E.set(e.power,(E.get(e.power)??0)+1),a(e)&&(g.length===0||g.includes(e.cost))&&(b.length===0||b.includes(e.power))&&e.ability.forEach(e=>{C.set(e,(C.get(e)??0)+1)})});let o;e[13]!==r||e[14]!==c?(o=(e,t)=>{let n;return n=r===`name`?e.name.localeCompare(t.name):r===`cost`?e.cost-t.cost:e.power===`-`?t.power===`-`?0:1:t.power===`-`?-1:e.power-t.power,n===0&&(n=e.name.localeCompare(t.name)),c===`asc`?n:-n},e[13]=r,e[14]=c,e[15]=o):o=e[15],T.sort(o),e[3]=t,e[4]=S,e[5]=g,e[6]=b,e[7]=r,e[8]=c,e[9]=C,e[10]=w,e[11]=T,e[12]=E}else C=e[9],w=e[10],T=e[11],E=e[12];let le;e[16]!==C||e[17]!==w||e[18]!==T||e[19]!==E?(le={filteredCards:T,costCounts:w,powerCounts:E,abilityCounts:C},e[16]=C,e[17]=w,e[18]=T,e[19]=E,e[20]=le):le=e[20];let{filteredCards:D,costCounts:ue,powerCounts:de,abilityCounts:fe}=le,pe;e[21]===Symbol.for(`react.memo_cache_sentinel`)?(pe=e=>{_(t=>t.includes(e)?t.filter(t=>t!==e):[...t,e])},e[21]=pe):pe=e[21];let me=pe,he;e[22]===Symbol.for(`react.memo_cache_sentinel`)?(he=e=>{se(t=>t.includes(e)?t.filter(t=>t!==e):[...t,e])},e[22]=he):he=e[22];let ge=he,O;e[23]===Symbol.for(`react.memo_cache_sentinel`)?(O=e=>{ce(t=>t.includes(e)?t.filter(t=>t!==e):[...t,e])},e[23]=O):O=e[23];let _e=O,k;e[24]===Symbol.for(`react.memo_cache_sentinel`)?(k=(0,d.jsx)(i,{title:`My Hero Snap`,subtitle:`My Hero Academia cards in Marvel Snap`}),e[24]=k):k=e[24];let A;e[25]===Symbol.for(`react.memo_cache_sentinel`)?(A=(0,d.jsx)(a,{className:`bg-sky-200 text-text-light`,children:(0,d.jsx)(s,{name:`Intro`,description:te.Overview,children:(0,d.jsx)(l,{webpageLinks:[{url:`https://joshey40.github.io/CustomMarvelSnap/CardMaker/ `,label:`Card Maker`},{url:`https://marvelsnapzone.com/cards/`,label:`Marvel Snap Cards`}]})})}),e[25]=A):A=e[25];let j;e[26]===Symbol.for(`react.memo_cache_sentinel`)?(j=(0,d.jsx)(`span`,{className:`sr-only`,children:`Search card name or ability`}),e[26]=j):j=e[26];let M;e[27]===Symbol.for(`react.memo_cache_sentinel`)?(M=e=>n(e.target.value),e[27]=M):M=e[27];let N;e[28]===t?N=e[29]:(N=(0,d.jsxs)(`label`,{className:`flex-1`,children:[j,(0,d.jsx)(`input`,{type:`search`,value:t,onChange:M,placeholder:`Search name or ability text...`,className:`w-full rounded-lg border border-slate-400/50 bg-white/80 px-4 py-2 text-slate-900 placeholder:text-slate-500 focus:border-aquamarine focus:outline-none focus:ring-2 focus:ring-aquamarine`})]}),e[28]=t,e[29]=N);let P;e[30]===Symbol.for(`react.memo_cache_sentinel`)?(P=(0,d.jsx)(`label`,{className:`sr-only`,htmlFor:`snap-card-sort`,children:`Sort cards by`}),e[30]=P):P=e[30];let F;e[31]===Symbol.for(`react.memo_cache_sentinel`)?(F=e=>{let t=e.target.value;(t===`name`||t===`cost`||t===`power`)&&o(t)},e[31]=F):F=e[31];let I,L,R;e[32]===Symbol.for(`react.memo_cache_sentinel`)?(I=(0,d.jsx)(`option`,{value:`name`,children:`Sort: Name`}),L=(0,d.jsx)(`option`,{value:`cost`,children:`Sort: Cost`}),R=(0,d.jsx)(`option`,{value:`power`,children:`Sort: Power`}),e[32]=I,e[33]=L,e[34]=R):(I=e[32],L=e[33],R=e[34]);let z;e[35]===r?z=e[36]:(z=(0,d.jsxs)(`select`,{id:`snap-card-sort`,value:r,onChange:F,className:`rounded-lg border border-slate-400/50 bg-white/80 px-3 py-2 text-slate-900 focus:border-aquamarine focus:outline-none focus:ring-2 focus:ring-aquamarine`,children:[I,L,R]}),e[35]=r,e[36]=z);let ve=`Sort ${c===`asc`?`ascending`:`descending`}`,ye=`Sort ${c===`asc`?`ascending`:`descending`}`,be;e[37]===Symbol.for(`react.memo_cache_sentinel`)?(be=()=>p(ae),e[37]=be):be=e[37];let xe=c===`asc`?`↑`:`↓`,B;e[38]!==ve||e[39]!==ye||e[40]!==xe?(B=(0,d.jsx)(`button`,{type:`button`,"aria-label":ve,title:ye,onClick:be,className:`rounded-lg border border-slate-400/50 bg-white/80 px-4 py-2 text-slate-900 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aquamarine`,children:xe}),e[38]=ve,e[39]=ye,e[40]=xe,e[41]=B):B=e[41];let V;e[42]!==z||e[43]!==B?(V=(0,d.jsxs)(`div`,{className:`flex gap-2`,children:[P,z,B]}),e[42]=z,e[43]=B,e[44]=V):V=e[44];let H;e[45]!==N||e[46]!==V?(H=(0,d.jsxs)(`div`,{className:`flex flex-col gap-3 md:flex-row`,children:[N,V]}),e[45]=N,e[46]=V,e[47]=H):H=e[47];let Se;e[48]===Symbol.for(`react.memo_cache_sentinel`)?(Se=(0,d.jsx)(`legend`,{className:`mr-2 font-semibold`,children:`Cost`}),e[48]=Se):Se=e[48];let U;e[49]!==ue||e[50]!==g?(U=ne.map(e=>{let t=ue.get(e)??0,n=g.includes(e);return t===0&&!n?null:(0,d.jsx)(f,{value:e,amount:t,selected:n,onToggle:me},e)}),e[49]=ue,e[50]=g,e[51]=U):U=e[51];let W;e[52]===U?W=e[53]:(W=(0,d.jsxs)(`fieldset`,{className:`flex flex-wrap items-center gap-2`,children:[Se,U]}),e[52]=U,e[53]=W);let Ce;e[54]===Symbol.for(`react.memo_cache_sentinel`)?(Ce=(0,d.jsx)(`legend`,{className:`mr-2 font-semibold`,children:`Power`}),e[54]=Ce):Ce=e[54];let G;e[55]!==de||e[56]!==b?(G=re.map(e=>{let t=de.get(e)??0,n=b.includes(e);return t===0&&!n?null:(0,d.jsx)(f,{value:e,amount:t,selected:n,onToggle:ge},e)}),e[55]=de,e[56]=b,e[57]=G):G=e[57];let K;e[58]===G?K=e[59]:(K=(0,d.jsxs)(`fieldset`,{className:`flex flex-wrap items-center gap-2`,children:[Ce,G]}),e[58]=G,e[59]=K);let q;e[60]!==W||e[61]!==K?(q=(0,d.jsxs)(`div`,{className:`flex flex-row gap-5`,children:[W,K]}),e[60]=W,e[61]=K,e[62]=q):q=e[62];let we;e[63]===Symbol.for(`react.memo_cache_sentinel`)?(we=(0,d.jsx)(`legend`,{className:`mr-2 font-semibold`,children:`Ability`}),e[63]=we):we=e[63];let J;e[64]!==fe||e[65]!==S?(J=h.map(e=>{let t=fe.get(e)??0,n=S.includes(e);return t===0&&!n?null:(0,d.jsx)(f,{value:e,amount:t,selected:n,onToggle:_e},e)}),e[64]=fe,e[65]=S,e[66]=J):J=e[66];let Y;e[67]===J?Y=e[68]:(Y=(0,d.jsxs)(`fieldset`,{className:`flex flex-wrap items-center gap-2`,children:[we,J]}),e[67]=J,e[68]=Y);let X;e[69]===D.length?X=e[70]:(X=(0,d.jsxs)(`p`,{"aria-live":`polite`,className:`text-sm text-slate-700`,children:[`Showing `,D.length,` of `,v.length,` cards`]}),e[69]=D.length,e[70]=X);let Z;e[71]!==H||e[72]!==q||e[73]!==Y||e[74]!==X?(Z=(0,d.jsxs)(`section`,{"aria-label":`Search, sort, and filter cards`,className:`mx-55 flex flex-col gap-4 rounded-lg bg-green-200 p-4 text-slate-800 shadow`,children:[H,q,Y,X]}),e[71]=H,e[72]=q,e[73]=Y,e[74]=X,e[75]=Z):Z=e[75];let Q;e[76]===D?Q=e[77]:(Q=D.length>0?D.map(ie):(0,d.jsx)(`p`,{className:`my-8 text-center text-xl text-text-flavor`,children:`No cards match your search and filters.`}),e[76]=D,e[77]=Q);let $;return e[78]!==Z||e[79]!==Q?($=(0,d.jsxs)(d.Fragment,{children:[k,A,Z,Q]}),e[78]=Z,e[79]=Q,e[80]=$):$=e[80],$}function ie(e){return(0,d.jsx)(p,{markdownText:te,card:e},e.name)}function ae(e){return e===`asc`?`desc`:`asc`}function oe(e){return e.replace(/_/g,` `).toLocaleLowerCase()}export{y as default};