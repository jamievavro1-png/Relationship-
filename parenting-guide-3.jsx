import React, { useState, useRef, useEffect, useCallback, useContext } from "react";

// ─────────────────────────────────────────────────────────────────
// CONSTANTS
// ─────────────────────────────────────────────────────────────────
const ANIMALS = [
  { id:"bear",    name:"Benny", species:"Bear",     emoji:"🐻", color:"#F97316", bg:"#1a0800", personality:"warm, cozy, and like a big gentle hug" },
  { id:"koala",   name:"Koko",  species:"Koala",    emoji:"🐨", color:"#94A3B8", bg:"#0a1020", personality:"calm, sleepy-wise, soft-spoken and reassuring" },
  { id:"dino",    name:"Rex",   species:"Dinosaur", emoji:"🦕", color:"#22C55E", bg:"#001a08", personality:"enthusiastic, playful, and ROARS with excitement" },
  { id:"bunny",   name:"Pip",   species:"Bunny",    emoji:"🐰", color:"#EC4899", bg:"#1a0018", personality:"bouncy, sweet, giggly and full of love" },
  { id:"lion",    name:"Leo",   species:"Lion",     emoji:"🦁", color:"#FBBF24", bg:"#1a1000", personality:"brave, bold and makes kids feel like royalty" },
  { id:"axolotl", name:"Axie",  species:"Axolotl",  emoji:"🦎", color:"#A78BFA", bg:"#0a0020", personality:"quirky, magical and wonderfully weird" },
];

const AGES = Array.from({ length: 18 }, (_, i) => {
  const yr = i + 1;
  const d = {
    1: {emoji:"🌱",color:"#FBBF24",bg:"#1a1200",theme:"Growing fast · bonding & first smiles"},
    2: {emoji:"⚡",color:"#F97316",bg:"#1a0e00",theme:"Big energy · first words & big feelings"},
    3: {emoji:"🌈",color:"#22C55E",bg:"#001a0a",theme:"Pure wonder · imagination & 'why?'"},
    4: {emoji:"🦁",color:"#06B6D4",bg:"#001418",theme:"Brave & bold · friendships & big emotions"},
    5: {emoji:"🎒",color:"#A78BFA",bg:"#0d0a1a",theme:"Ready to learn · school, rules & growth"},
    6: {emoji:"🔭",color:"#3B82F6",bg:"#000d1a",theme:"Curious explorer · reading & real friendships"},
    7: {emoji:"⚖️",color:"#10B981",bg:"#001410",theme:"Fairness matters · logic & deeper bonds"},
    8: {emoji:"🏆",color:"#F59E0B",bg:"#1a1000",theme:"Finding strengths · hobbies & independence"},
    9: {emoji:"🫂",color:"#EC4899",bg:"#1a0010",theme:"Need to belong · social world & self-worth"},
    10:{emoji:"🌊",color:"#8B5CF6",bg:"#0d0a1a",theme:"Big changes coming · pre-teen feelings"},
    11:{emoji:"🔥",color:"#EF4444",bg:"#1a0000",theme:"Puberty & pressure · moods & social media"},
    12:{emoji:"🪞",color:"#F97316",bg:"#1a0800",theme:"Who am I? · identity & peer pressure"},
    13:{emoji:"🚪",color:"#06B6D4",bg:"#001218",theme:"Pulling away · independence & big feelings"},
    14:{emoji:"💥",color:"#22C55E",bg:"#001a06",theme:"Risk & reward · relationships & future fear"},
    15:{emoji:"🧠",color:"#A78BFA",bg:"#0a0018",theme:"Deep thinker · identity, stress & purpose"},
    16:{emoji:"🗝️",color:"#FBBF24",bg:"#18140a",theme:"Freedom & responsibility · driving & choices"},
    17:{emoji:"🌠",color:"#3B82F6",bg:"#001018",theme:"Almost there · future plans & letting go"},
    18:{emoji:"🦋",color:"#EC4899",bg:"#180010",theme:"Ready to fly · launching into the world"},
  }[yr];
  return { yr, ...d };
});

const STARTERS = {
  1:["My baby won't stop crying","Sleep regression exhaustion","Feeding struggles"],
  2:["Tantrums every day","Hitting and biting","Won't sleep alone"],
  3:["Saying 'no' to everything","Potty training battles","Scared of everything"],
  4:["Aggressive with other kids","Won't eat anything","Separation anxiety"],
  5:["School anxiety","Lying about small things","Homework meltdowns"],
  6:["Reading struggles","First friend drama","Bad attitude"],
  7:["Says everything is unfair","Comparing to other kids","Bad dreams"],
  8:["Screen time battles","Low self-esteem","Being left out"],
  9:["Friend group drama","Back-talk","Wants more independence"],
  10:["Mood swings","Puberty questions","Pulling away from family"],
  11:["Social media pressure","Puberty struggles","Emotional explosions"],
  12:["Lying to me","Grades slipping","New friends I don't know"],
  13:["Total secrecy","We fight constantly","Identity confusion"],
  14:["Risk-taking behavior","Relationship concerns","Future anxiety"],
  15:["Extreme stress","Withdrawing and isolating","Mental health worries"],
  16:["Driving and safety","Staying out too late","Substance concerns"],
  17:["College stress","Doesn't seem to need me","Letting go is hard"],
  18:["They're leaving home soon","Our relationship is changing","How do I stay connected"],
};

const TOOLKIT = {
  1:{
    tips:[
      {icon:"💤",title:"Follow wake windows",body:"At 1, babies can only stay awake 2–3 hrs before needing sleep. Watch for eye rubbing and fussing — that's your cue, not the clock."},
      {icon:"🗣️",title:"Narrate everything",body:"Talk out loud while you do daily tasks. 'Now we're putting on your sock!' This builds vocabulary faster than any toy."},
      {icon:"👁️",title:"Face time beats screen time",body:"Your face is the best learning tool. Make eye contact, copy their sounds, and pause for them to 'respond.'"},
      {icon:"🔁",title:"Consistency is king",body:"Babies thrive on predictable routines. Same sequence every nap and bedtime signals their brain that sleep is coming."},
    ],
    games:[
      {icon:"🫣",title:"Peek-a-boo",body:"Builds object permanence — the understanding that things exist even when hidden. This is a huge cognitive milestone."},
      {icon:"🪞",title:"Mirror play",body:"Hold baby in front of a mirror. They'll be fascinated by 'the other baby.' Great for self-recognition development."},
      {icon:"📦",title:"Container play",body:"Give them cups and bowls to put things in and dump out. Teaches cause-and-effect and motor skills."},
      {icon:"🎵",title:"Sing & sway",body:"Any song you know works. Rhythm and repetition accelerate language development and calm the nervous system."},
    ],
    listen:[
      {icon:"⬇️",title:"Get on their level",body:"Kneel or sit on the floor. Eye contact from the same height gets far more attention than instructions from above."},
      {icon:"🔴",title:"Keep it to one word",body:"'Up!' 'No.' 'Gentle.' Babies process single words. Full sentences are background noise to them."},
      {icon:"🎯",title:"Redirect, don't correct",body:"Instead of 'no, don't touch that!' — move the baby and replace with something allowed. Their brain can't process 'don't' yet."},
    ],
    songs:[
      {icon:"🎵",title:"Twinkle Twinkle Little Star",why:"The slow melody and repetition soothe babies instantly. The gentle rhythm mimics a heartbeat, which is the most calming sound in the world for an infant.",lyrics:"Twinkle twinkle little star\nHow I wonder what you are\nUp above the world so high\nLike a diamond in the sky\nTwinkle twinkle little star\nHow I wonder what you are"},
      {icon:"🎶",title:"You Are My Sunshine",why:"The warm, loving words paired with a steady tempo create deep emotional bonding. Singing this during feeding or bath time builds a positive association with those routines.",lyrics:"You are my sunshine, my only sunshine\nYou make me happy when skies are gray\nYou'll never know dear, how much I love you\nPlease don't take my sunshine away"},
      {icon:"🌙",title:"Hush Little Baby",why:"The predictable verse-chorus structure and soft lullaby tone signal sleep time to a baby's brain. Best sung during the wind-down routine starting 20 minutes before bed.",lyrics:"Hush little baby, don't say a word\nMama's gonna buy you a mockingbird\nAnd if that mockingbird won't sing\nMama's gonna buy you a diamond ring\nAnd if that diamond ring turns brass\nMama's gonna buy you a looking glass"},
      {icon:"🐑",title:"Baa Baa Black Sheep",why:"Short, bouncy, and full of consonant sounds that stimulate language areas of a baby's developing brain. Great for wriggle-and-clap time.",lyrics:"Baa baa black sheep, have you any wool\nYes sir, yes sir, three bags full\nOne for the master and one for the dame\nAnd one for the little boy who lives down the lane"},
      {icon:"🚂",title:"The Wheels on the Bus",why:"The action movements (clap, sway, bounce) paired with the song stimulate motor development and teach cause-and-effect — the bus goes round AND my hands go round!",lyrics:"The wheels on the bus go round and round\nRound and round, round and round\nThe wheels on the bus go round and round\nAll through the town\nThe wipers on the bus go swish swish swish\nSwish swish swish, swish swish swish\nThe wipers on the bus go swish swish swish\nAll through the town"},
      {icon:"⭐",title:"Star Light Star Bright",why:"Short enough to repeat endlessly without losing a baby's attention. Saying it at the same time each evening creates a powerful sleep cue.",lyrics:"Star light, star bright\nFirst star I see tonight\nWish I may, wish I might\nHave this wish I wish tonight"},
    ],
  },
  2:{
    tips:[
      {icon:"🌊",title:"Tantrums are brain development",body:"The toddler prefrontal cortex is barely online. They literally cannot stop themselves. Stay calm — you're the regulation."},
      {icon:"✅",title:"Give 2-choice options",body:"'Do you want the red cup or the blue cup?' Toddlers crave control. Two choices give autonomy without chaos."},
      {icon:"⏰",title:"Use transition warnings",body:"'5 more minutes, then bath time.' Abrupt transitions trigger meltdowns. Warnings let them mentally prepare."},
      {icon:"🏆",title:"Catch them being good",body:"Praise the specific behavior: 'I love how you put that toy away!' Toddlers repeat what earns positive attention."},
    ],
    games:[
      {icon:"🫧",title:"Bubble chase",body:"Chasing and popping bubbles builds coordination, turn-taking, and is a guaranteed mood lifter."},
      {icon:"🖌️",title:"Finger painting",body:"Messy but magical. Sensory play regulates the nervous system — a cranky toddler often calms down with hands in paint."},
      {icon:"📦",title:"Box cities",body:"Give them cardboard boxes to climb in, decorate, or knock down. Free play with open-ended materials builds creativity."},
      {icon:"🎵",title:"Freeze dance",body:"Music on = dance. Music off = freeze! Builds listening skills and body awareness while burning energy."},
    ],
    listen:[
      {icon:"👇",title:"Crouch to eye level",body:"Get face-to-face before asking anything. A toddler being talked at from above rarely registers the words."},
      {icon:"🔂",title:"Say it, show it, do it together",body:"'Time to clean up' + start picking up one toy yourself. They follow actions more than words at this age."},
      {icon:"🎮",title:"Make it a game",body:"'Let's see if we can put toys away before the song ends!' A timer or silly race beats any repeated command."},
      {icon:"😌",title:"Name the emotion first",body:"'You're really upset because we have to go.' Feeling heard de-escalates faster than any bribe or threat."},
    ],
    songs:[
      {icon:"🐟",title:"Baby Shark",why:"The ultra-repetitive structure and hand motions make toddlers feel accomplished — they can do every single movement successfully. Great for redirecting a frustrated 2-year-old.",lyrics:"Baby shark doo doo doo doo doo doo\nBaby shark doo doo doo doo doo doo\nBaby shark doo doo doo doo doo doo\nBaby shark!\nMommy shark doo doo doo doo doo doo\nMommy shark doo doo doo doo doo doo\nMommy shark!\nDaddy shark doo doo doo doo doo doo\nDaddy shark doo doo doo doo doo doo\nDaddy shark!"},
      {icon:"🧹",title:"Clean Up Song",why:"Toddlers respond to songs as transitions better than verbal instructions. Singing 'clean up, clean up' turns a battleground into a game — and it works every single time.",lyrics:"Clean up, clean up\nEverybody everywhere\nClean up, clean up\nEverybody do your share\nClean up, clean up\nEverybody everywhere\nClean up, clean up\nEverybody do your share"},
      {icon:"🐒",title:"Five Little Monkeys",why:"Counting songs at 2 are perfect — toddlers adore the drama of monkeys bumping their heads, and the countdown teaches number sequence in a way abstract counting cannot.",lyrics:"Five little monkeys jumping on the bed\nOne fell off and bumped his head\nMama called the doctor and the doctor said\nNo more monkeys jumping on the bed!\nFour little monkeys jumping on the bed..."},
      {icon:"🌈",title:"If You're Happy and You Know It",why:"Gives toddlers permission to express emotions with their whole body — clapping, stomping, shouting. This is emotional literacy disguised as pure fun.",lyrics:"If you're happy and you know it clap your hands\nIf you're happy and you know it clap your hands\nIf you're happy and you know it\nThen your face will surely show it\nIf you're happy and you know it clap your hands\nIf you're angry and you know it stomp your feet..."},
      {icon:"🐛",title:"Itsy Bitsy Spider",why:"The finger movements for this song are incredible for fine motor development. The simple narrative arc — spider climbs, rain comes, sun shines — also teaches resilience!",lyrics:"The itsy bitsy spider climbed up the water spout\nDown came the rain and washed the spider out\nOut came the sun and dried up all the rain\nAnd the itsy bitsy spider climbed up the spout again"},
      {icon:"🎤",title:"Head Shoulders Knees and Toes",why:"Body awareness is a key 2-year-old developmental milestone. This song names body parts while moving them — the silliness and speed-ups keep toddlers engaged for multiple rounds.",lyrics:"Head shoulders knees and toes\nKnees and toes\nHead shoulders knees and toes\nKnees and toes\nAnd eyes and ears and mouth and nose\nHead shoulders knees and toes\nKnees and toes"},
    ],
  },
  3:{
    tips:[
      {icon:"❓",title:"Answer the 'why' questions",body:"'Why?' is not defiance — it's a developing brain building neural pathways. Give short, real answers."},
      {icon:"📋",title:"Visual schedules work wonders",body:"Draw or print pictures of the morning routine. A 3-year-old following a picture chart feels powerful and independent."},
      {icon:"🎭",title:"Use pretend play as a teacher",body:"Act out scenarios: 'Let's pretend we're at the doctor.' Kids process scary things through play."},
      {icon:"🧘",title:"Big feelings need big outlets",body:"Jumping, running, or dancing out emotions works better than talking about them. Movement first, words later."},
    ],
    games:[
      {icon:"🏠",title:"Dramatic play corner",body:"Set up a 'kitchen' or 'doctor's office.' Role-play teaches empathy, language, and social problem-solving."},
      {icon:"🧱",title:"Block building challenges",body:"'Can you build something taller than me?' Engineering play at 3 builds spatial reasoning and confidence."},
      {icon:"🌿",title:"Nature scavenger hunt",body:"Go outside and look for 5 things: something red, something round, something soft… Builds observation and vocabulary."},
      {icon:"🎨",title:"Playdough storytelling",body:"Make characters out of playdough and make up stories together. Language development through the roof."},
    ],
    listen:[
      {icon:"🪄",title:"Give them a 'job'",body:"'Can you be my helper and hold this?' 3-year-olds desperately want to be capable. A job makes them cooperative."},
      {icon:"🐌",title:"Slow your own pace down",body:"Speaking slower and more calmly than feels natural signals safety to their nervous system."},
      {icon:"📸",title:"Use their name first",body:"'[Name], I need you to listen.' The name triggers attention before the instruction lands."},
      {icon:"✨",title:"Specific praise motivates",body:"'You put your shoes on by yourself!' Specific praise is 5x more motivating than 'good job.'"},
    ],
    songs:[
      {icon:"🌟",title:"Twinkle Twinkle Little Star",why:"By 3, kids can sing along to the whole thing. Singing together — not just listening — activates language, memory, and social bonding simultaneously.",lyrics:"Twinkle twinkle little star\nHow I wonder what you are\nUp above the world so high\nLike a diamond in the sky\nTwinkle twinkle little star\nHow I wonder what you are"},
      {icon:"🐸",title:"Five Little Speckled Frogs",why:"3-year-olds are obsessed with counting down and dramatic 'plop!' moments. This song teaches subtraction before they even know what subtraction is.",lyrics:"Five little speckled frogs\nSat on a speckled log\nEating some most delicious bugs, yum yum!\nOne jumped into the pool\nWhere it was nice and cool\nNow there are four little speckled frogs, glub glub!\nFour little speckled frogs..."},
      {icon:"🌻",title:"You Are My Sunshine",why:"At 3, children are beginning to understand love as a concept. Singing this face-to-face, with eye contact, is one of the most powerful attachment-building moments available to parents.",lyrics:"You are my sunshine, my only sunshine\nYou make me happy when skies are gray\nYou'll never know dear, how much I love you\nPlease don't take my sunshine away"},
      {icon:"🐞",title:"Old MacDonald Had a Farm",why:"Animal sounds, imagination, and endless verses that the child helps choose — this song builds vocabulary and gives 3-year-olds narrative agency. Let them pick the next animal!",lyrics:"Old MacDonald had a farm, E-I-E-I-O\nAnd on his farm he had a cow, E-I-E-I-O\nWith a moo moo here and a moo moo there\nHere a moo, there a moo, everywhere a moo moo\nOld MacDonald had a farm, E-I-E-I-O"},
      {icon:"🎶",title:"The More We Get Together",why:"Perfect for playdates and family time. 3-year-olds are learning about friendship, and this song explicitly names friends and family, building social vocabulary and inclusion.",lyrics:"The more we get together\nTogether, together\nThe more we get together\nThe happier we'll be\nFor your friends are my friends\nAnd my friends are your friends\nThe more we get together\nThe happier we'll be"},
      {icon:"🌙",title:"Goodnight Song (to the tune of Twinkle)",why:"A personalized goodnight song naming things in the room is magical for 3-year-olds — it makes them feel seen and safe, and the familiar tune lowers bedtime resistance dramatically.",lyrics:"Goodnight stars and goodnight moon\nGoodnight sun we'll see you soon\nGoodnight trees and goodnight house\nGoodnight kitty, goodnight mouse\nGoodnight [child's name], time to sleep\nIn your bed so warm and deep"},
    ],
  },
  4:{tips:[{icon:"👫",title:"Playdates need structure",body:"At 4, kids are learning to play WITH others. Brief structured activities prevent meltdowns."},{icon:"😨",title:"Fears are very real now",body:"Fear of monsters and dark spikes at 4. Never dismiss — validate and give small 'brave' moments."},{icon:"🎨",title:"Creativity is their language",body:"Drawing, building, and pretending are how 4-year-olds process their world. Protect that time."},{icon:"🛑",title:"'Because I said so' doesn't land",body:"4-year-olds respond to brief reasons: 'We hold hands because cars can't always see us.'"}],games:[{icon:"🦸",title:"Superhero scenarios",body:"Let them design their superpower. Play out rescue missions. Builds confidence and empathy."},{icon:"🎲",title:"Simple board games",body:"Candy Land, Snakes & Ladders — teach turn-taking and losing gracefully without real-world stakes."},{icon:"🌧️",title:"Puddle science",body:"Jump in puddles and ask 'why does the splash go sideways?' You're doing physics."},{icon:"📖",title:"Make-your-own book",body:"Fold paper, they draw the story, you write their words. Seeing their ideas become a book is hugely motivating."}],listen:[{icon:"🤝",title:"Offer choices with consequences",body:"'You can clean up now or lose 5 minutes of play — your choice.' Follow through kindly."},{icon:"🐣",title:"Connect before you redirect",body:"30 seconds of genuine connection makes the next instruction land 3x easier."},{icon:"📣",title:"Whisper instead of raising voice",body:"Lowering your voice to a whisper works like magic. They lean in to hear you."},{icon:"🏅",title:"Sticker chart for the week",body:"Visual progress toward a reward builds follow-through without constant battles."}]},
  5:{tips:[{icon:"🎒",title:"School transition takes months",body:"Anxiety, regression, and clinginess are normal for 6+ months after starting school."},{icon:"📏",title:"They care deeply about rules now",body:"'That's not fair!' is a milestone — they're building a moral compass. Take it seriously."},{icon:"🤸",title:"Physical play is still essential",body:"Unstructured outdoor play for 60+ min/day dramatically improves behavior and focus."},{icon:"💬",title:"Dinner table conversation matters",body:"5-year-olds who have regular family conversations show measurably better vocabulary and emotional intelligence."}],games:[{icon:"🔤",title:"Letter scavenger hunt",body:"Walk around and find letters on signs, cereal boxes. Reading readiness disguised as adventure."},{icon:"🧪",title:"Kitchen science",body:"Baking soda + vinegar. Food coloring in milk + dish soap. Simple experiments build curiosity."},{icon:"🎤",title:"Put on a show",body:"Let them perform a 'concert' or 'play.' Builds confidence, memory, and organizing ideas."},{icon:"🗺️",title:"Backyard treasure map",body:"Draw a simple map to a 'treasure.' Map-reading builds spatial reasoning."}],listen:[{icon:"📋",title:"Morning routine chart",body:"Pictures of each step. They check it off themselves. You stop nagging."},{icon:"⏱️",title:"The 'when-then' rule",body:"'When you finish breakfast, then we can watch your show.' Replaces constant reminders with a clear deal."},{icon:"🙋",title:"Let them teach you something",body:"'Show me how you do that.' Kids who feel competent are dramatically more cooperative."},{icon:"🌙",title:"Bedtime connection ritual",body:"3 things they liked about today + 1 thing they're looking forward to. Opens communication."}]},
  6:{tips:[{icon:"📖",title:"Reading struggles are common",body:"Reading clicks at very different times. Pressure backfires. Keep it fun and praise effort not accuracy."},{icon:"👯",title:"Best friends appear now",body:"First real friendships form at 6. Take friendship problems as seriously as you would adult ones."},{icon:"😤",title:"Attitude is developmental",body:"The eye-roll and sass of a 6-year-old is them practicing independence. Stay consistent and warm."},{icon:"🏅",title:"Competence is everything",body:"Give them real responsibilities — making their bed, helping cook. Success builds cooperation."}],games:[{icon:"♟️",title:"Chess or checkers",body:"Builds patience, planning ahead, and the ability to lose gracefully."},{icon:"🎨",title:"Comic strip creation",body:"Fold paper into panels and make a comic. Combines drawing, storytelling, and sequencing."},{icon:"🔢",title:"Math card games",body:"War (higher number wins), Go Fish with addition — math disguised as card games."},{icon:"🌱",title:"Grow something",body:"Plant a seed on the windowsill. Caring for a living thing daily builds responsibility and wonder."}],listen:[{icon:"📝",title:"Write the rule together",body:"Rules kids help create get far more buy-in than rules handed down."},{icon:"🎯",title:"One instruction at a time",body:"'Put your shoes on' — wait — 'now get your backpack.' One step at a time."},{icon:"🌊",title:"Pick your battles",body:"Is this worth 20 minutes of conflict? Letting small things go signals that when you DO push, it's important."},{icon:"🤜",title:"Family meetings work",body:"Weekly 10-minute check-in: what went well, what was hard, one thing to try."}]},
  7:{tips:[{icon:"⚖️",title:"Fairness is their religion",body:"7-year-olds have a razor-sharp sense of justice. Explain decisions rather than dismissing."},{icon:"🧠",title:"Logic works now",body:"7-year-olds can follow cause-and-effect reasoning. Brief, logical explanations actually work."},{icon:"😟",title:"Worries get bigger",body:"Fears shift from monsters to real things — school, friendships, death. Listen without minimizing."},{icon:"🎯",title:"They need to be good at something",body:"Identify what they're naturally drawn to and nurture it. A child who has a 'thing' has confidence that transfers everywhere."}],games:[{icon:"🔍",title:"Mystery box",body:"Put an object in a bag. They ask yes/no questions to figure out what it is. Builds deductive reasoning."},{icon:"🏗️",title:"LEGO challenges",body:"Give them a bag of random pieces and a challenge: 'build something that moves.'"},{icon:"📓",title:"Joke book project",body:"They collect, write, and illustrate their own joke book."},{icon:"🎭",title:"Puppet theater",body:"Paper bag puppets + a cardboard stage. Shy kids say things through puppets they won't say directly."}],listen:[{icon:"🧩",title:"Problem-solve together",body:"Ask 'what do you think you could try?' 7-year-olds have good ideas when given the chance."},{icon:"📢",title:"Explain the why always",body:"Logical kids comply more when the logic makes sense."},{icon:"🤝",title:"Natural consequences",body:"Left bike in rain, bike got rusty. Better teacher than any timeout."},{icon:"💬",title:"Side-by-side conversations",body:"7-year-olds open up during car rides and walks — not face-to-face."}]},
  8:{tips:[{icon:"📱",title:"Screen time needs a framework",body:"Not a total ban — a clear framework. When, how long, what kind."},{icon:"👥",title:"Peer comparison begins",body:"'Everyone else has one' starts now. Acknowledge the feeling without caving."},{icon:"🏃",title:"Activity = behavior",body:"An 8-year-old who gets daily physical activity has measurably better focus and mood."},{icon:"🧭",title:"Give real responsibility",body:"Chores, caring for a pet, cooking a simple meal. Real responsibility builds self-esteem."}],games:[{icon:"🎲",title:"Strategy board games",body:"Catan Jr., Ticket to Ride, Battleship. Strategic games build planning and resilience."},{icon:"🎬",title:"Make a movie",body:"Phone as camera + cardboard set + written script. Producing something is hugely motivating."},{icon:"🌍",title:"Geography bingo",body:"Print a world map and fill in countries as you learn them."},{icon:"🔧",title:"Take something apart",body:"An old clock, a broken toy. Give them a screwdriver and let them explore."}],listen:[{icon:"📜",title:"The family contract",body:"A written agreement — screen time, chores, consequences — signed by everyone."},{icon:"🗓️",title:"Give advance notice for changes",body:"Kids this age hate surprise changes. 'Plans are changing — I'll tell you Thursday.'"},{icon:"🎧",title:"Ask open questions after school",body:"'What made you laugh today?' instead of 'how was school?'"},{icon:"🌟",title:"Autonomy in small things",body:"Let them choose their dinner option, bedroom decor, Saturday schedule."}]},
  9:{tips:[{icon:"👯",title:"Friend drama is real drama",body:"Cliques, exclusion, and popularity matter enormously at 9. Ask questions. Help them problem-solve."},{icon:"🪞",title:"Self-image gets complicated",body:"Kids start comparing bodies and abilities. Counter with genuine praise about character."},{icon:"📵",title:"Set the tone for social media early",body:"Conversations before it arrives are far more effective than rules after."},{icon:"🏡",title:"Home is a safe landing pad",body:"Whatever stress they carry from school, home needs to feel safe and judgment-free."}],games:[{icon:"🎤",title:"Family trivia night",body:"Customize categories to things your child is into. Being the 'expert' builds confidence."},{icon:"🎨",title:"DIY craft challenge",body:"Give them $5 at a dollar store and say 'make something.' Creative constraints spark innovation."},{icon:"📚",title:"Book club for two",body:"Read the same book. No quiz, just genuine conversation."},{icon:"🌐",title:"Start a 'business'",body:"Lemonade stand, dog walking, card making. The entrepreneurial process is life skills."}],listen:[{icon:"🚗",title:"Car conversations are gold",body:"Side-by-side without eye contact removes pressure. Your best conversations happen in the car."},{icon:"🤫",title:"Keep their secrets (mostly)",body:"If you share what they told you privately, they'll stop telling you things."},{icon:"💡",title:"Ask 'what do you think?'",body:"Kids who feel their opinion matters are more likely to share problems."},{icon:"🛑",title:"Pause before reacting",body:"When they tell you something concerning, 'tell me more' is more productive than any immediate reaction."}]},
  10:{tips:[{icon:"🔄",title:"The 'tween' shift is real",body:"Ages 10–12 mark a hormonal preview. Mood swings and privacy needs are all normal."},{icon:"🧬",title:"Talk about body changes early",body:"Before puberty, not during it. Matter-of-fact conversations at 10 reduce shame later."},{icon:"🗓️",title:"Predictability + flexibility",body:"Structure they can count on plus flexibility in smaller things."},{icon:"❤️",title:"Warmth over strictness",body:"Warm relationships with clear expectations produce better outcomes than strict control."}],games:[{icon:"🎭",title:"Improv games",body:"'Yes, and…' improv games build creativity, quick thinking, and handling unexpected situations."},{icon:"🏕️",title:"Overnight camp planning",body:"Let them plan a backyard campout: gear, meals, activities. Builds executive function."},{icon:"🎯",title:"Archery or target sports",body:"Sports with individual focus and measurable improvement build self-discipline."},{icon:"🎶",title:"Music production (free apps)",body:"GarageBand or similar. Creating music gives them something impressive to show."}],listen:[{icon:"🚪",title:"Respect closed doors (mostly)",body:"Knock always. Privacy at 10 is healthy developmental separation."},{icon:"📱",title:"Tech transparency over spying",body:"Open conversations about what they see online beat secret monitoring."},{icon:"🤝",title:"Negotiate, don't dictate",body:"'What do you think a fair bedtime is? Here's my concern…'"},{icon:"💬",title:"Validate before advising",body:"'That sounds really hard' before 'here's what you should do.'"}]},
  11:{tips:[{icon:"🧬",title:"Puberty starts (often)",body:"For many kids puberty begins at 11. Practical conversations matter more than abstract ones."},{icon:"📱",title:"Social media arrives",body:"Have real conversations about what they see, not just what to avoid."},{icon:"😤",title:"Emotional dysregulation peaks",body:"Hormones create responses that feel overwhelming for them. They're not being dramatic — they're flooded."},{icon:"🧠",title:"Their brain is under construction",body:"The prefrontal cortex is being rebuilt. Poor choices are partly biology."}],games:[{icon:"🎮",title:"Co-op video games",body:"Games you play together — not against each other — build teamwork."},{icon:"🍳",title:"Teach them to cook one thing",body:"One real meal they can make independently. The pride builds self-esteem at a critical time."},{icon:"🎙️",title:"Start a podcast or channel",body:"Even just for family. Planning and recording builds real-world skills."},{icon:"🏋️",title:"Strength training basics",body:"Body-positive fitness builds confidence during a time of intense body awareness."}],listen:[{icon:"⏸️",title:"Don't fill silences",body:"Let silence sit. They'll fill it. Rushing them shuts the conversation down."},{icon:"🤐",title:"Their secrets aren't yours to share",body:"Betrayed trust at 11 can close communication for years."},{icon:"🎯",title:"Address behavior, not character",body:"'That choice was unkind' not 'you're so selfish.'"},{icon:"🌙",title:"Check in at bedtime",body:"Lights out is when 11-year-olds open up. Sit on the edge of the bed."}]},
  12:{tips:[{icon:"🎭",title:"Identity is the main project",body:"Everything is them figuring out who they are. Try not to take it personally."},{icon:"📉",title:"Grades may slip",body:"Social and emotional development is taking so much bandwidth. Stay engaged, not panicked."},{icon:"👥",title:"Peer group matters enormously",body:"The biggest predictor of a 12-year-old's choices is their friend group. Know their friends."},{icon:"🔒",title:"Secrets vs. privacy",body:"Normal privacy = alone time, journal. Secrecy = hiding who they're with, lying about location."}],games:[{icon:"🏙️",title:"City adventure day",body:"Give them a budget and a destination and let them navigate."},{icon:"🎲",title:"Dungeons & Dragons lite",body:"Collaborative storytelling games build creativity, social skills, and rule-following."},{icon:"📷",title:"Photography project",body:"A phone camera + a theme + a shared album. Art that opens conversation."},{icon:"💼",title:"Real volunteer work",body:"Serving food at a shelter. Perspective and purpose when both are badly needed."}],listen:[{icon:"🚗",title:"Drive them places yourself",body:"The drive is the conversation. Offer to be the 'fun parent driver.'"},{icon:"🪞",title:"Don't criticize appearance choices",body:"Battles over hair and clothes damage relationship without changing behavior."},{icon:"💬",title:"Curiosity over interrogation",body:"'What's that like?' instead of 'why did you do that?'"},{icon:"🏠",title:"Make your home the hangout house",body:"Pizza, no-judgment space. You learn everything when you're the house everyone comes to."}]},
  13:{tips:[{icon:"🔌",title:"Disconnection is normal",body:"Teens pull away to individuate. This is healthy. Stay warm and available without chasing."},{icon:"🧠",title:"They're wired for risk",body:"The teen brain has a hyper-active reward system. Channel the risk, don't just block it."},{icon:"💔",title:"Relationships feel life-or-death",body:"First heartbreaks feel as intense as adult ones. Don't minimize it."},{icon:"🗣️",title:"Your influence doesn't disappear",body:"Parents remain the most influential people in teens' lives — but through relationship, not rules."}],games:[{icon:"🎮",title:"Gaming together",body:"Ask them to teach you their game. Being taught by them opens conversation."},{icon:"🏄",title:"Adventure activities",body:"Rock climbing, paddleboarding, hiking — activities with manageable risk feed the teen brain safely."},{icon:"🎬",title:"Film night with discussion",body:"Watch something they choose. Ask what they liked."},{icon:"🎸",title:"Jam session",body:"Making music together removes the parent-child hierarchy temporarily."}],listen:[{icon:"🛋️",title:"Be available, not hovering",body:"Visible, nearby, doing your own thing. When they're ready, they'll come to you."},{icon:"😮",title:"React less to what they share",body:"If your face shows horror every time, they stop sharing real things."},{icon:"✋",title:"Set fewer but firmer rules",body:"3–5 non-negotiables (safety-related) + freedom elsewhere = more compliance."},{icon:"🤝",title:"Repair ruptures fast",body:"'I handled that badly. I'm sorry.' Models what you want from them."}]},
  14:{tips:[{icon:"🚨",title:"Risk-taking peaks at 14–16",body:"Not because teens are bad — because the reward system is in overdrive. Keep communication open."},{icon:"😰",title:"Anxiety is extremely common",body:"Academic pressure, social pressure, and identity questions converge. Watch for signs of overwhelm."},{icon:"💑",title:"Relationships are intense now",body:"Take first romantic relationships seriously. They shape how kids understand intimacy forever."},{icon:"🎯",title:"Connect around their interests",body:"Whatever they're into — sports, art, gaming, music — show genuine interest."}],games:[{icon:"🏋️",title:"Work out together",body:"Physical activity side by side builds connection without requiring vulnerable conversation."},{icon:"🍳",title:"Teach an adult skill",body:"Change a tire, do laundry, cook meals, manage a budget. Competence at 14 builds lasting identity."},{icon:"🌍",title:"Plan a family trip together",body:"Give them ownership of one day of a trip — the research, the bookings, the decisions."},{icon:"🎤",title:"Open mic or talent show",body:"Support a public performance. Performing for real stakes builds confidence."}],listen:[{icon:"🚗",title:"Night driving conversations",body:"Picking them up late = some of your best conversations."},{icon:"📵",title:"No phones at meals — including yours",body:"Modeling is everything at 14."},{icon:"🧭",title:"Share your own struggles",body:"'I also struggle with anxiety sometimes' normalizes and builds genuine connection."},{icon:"🚪",title:"'No consequence' conversations",body:"'You can tell me anything and I won't freak out.' Then prove it."}]},
  15:{tips:[{icon:"😓",title:"Stress is at an all-time high",body:"Academic pressure, college talk, social complexity, and identity questions hit simultaneously."},{icon:"🧠",title:"Mental health check-ins matter",body:"Ask directly, calmly, regularly: 'How are you really doing?'"},{icon:"🕐",title:"Sleep deprivation is a crisis",body:"Teen biology shifts sleep cycles later. Protect weekend sleep."},{icon:"🌱",title:"They're building their values now",body:"Not yours, theirs. Your job is to stay in relationship while they test their own beliefs."}],games:[{icon:"🗺️",title:"Road trip for two",body:"A day trip to somewhere new — just you and them."},{icon:"🎨",title:"Make something together",body:"A piece of furniture, a garden bed, a painting. Creating something with your hands builds memory."},{icon:"📚",title:"Share a book simultaneously",body:"Read the same book. No agenda — just 'let me know what you think.'"},{icon:"🏕️",title:"Overnight in nature",body:"Camping with no agenda, screens away, forces the slow conversation pace where real stuff comes out."}],listen:[{icon:"🤐",title:"Listen without solving",body:"'Do you want me to help solve this or just listen?' Ask. They usually just need to be heard."},{icon:"🔄",title:"Repair your relationship daily",body:"Small warm moments accumulate. The relationship bank needs daily deposits."},{icon:"💬",title:"Use 'I notice' not 'you always'",body:"'I notice you seem more tired lately' lands better than 'you're always so withdrawn.'"},{icon:"🏥",title:"Know when to get help",body:"If sleep, eating, or daily functioning changes significantly for 2+ weeks, talk to their doctor."}]},
  16:{tips:[{icon:"🚗",title:"Driving = freedom + danger",body:"Graduated driving privileges actually work. Keep restrictions meaningful, not punitive."},{icon:"💸",title:"Financial literacy is urgent",body:"If they don't have a part-time job or budget to manage, start now."},{icon:"🧭",title:"Your influence shifts to moral authority",body:"Lecturing doesn't work. What works: who you are and the warmth of your relationship."},{icon:"🌙",title:"Curfews matter, flexibility matters too",body:"Clear curfews with a known system for communication works better than rigid rules."}],games:[{icon:"🎳",title:"Do something they're better than you at",body:"Let them win at their video game. Being the teacher is a profound experience."},{icon:"🍽️",title:"Dinner they cook entirely",body:"One dinner a week is theirs: planning, shopping, cooking, cleanup."},{icon:"🌆",title:"City night out (supervised freedom)",body:"A curfew + a destination they choose + check-in texts = real freedom practice."},{icon:"🎥",title:"Documentary night",body:"A great documentary followed by genuine conversation."}],listen:[{icon:"👂",title:"Listen to their music without judgment",body:"Asking about their music and listening genuinely is one of the fastest ways to rebuild distance."},{icon:"🤝",title:"Treat them like a young adult",body:"Asking for their input on real family decisions communicates respect."},{icon:"🛡️",title:"Be the safe call",body:"'If you're ever in a situation you can't get out of safely, call me. No questions asked that night.'"},{icon:"💬",title:"Specific pride statements",body:"'I'm proud of how you handled that situation. That took real character.'"}]},
  17:{tips:[{icon:"🎓",title:"College pressure is real",body:"Fear of the future and pressure to have 'figured it out' by 17 is overwhelming. Normalize uncertainty."},{icon:"💔",title:"Relationships are serious now",body:"17-year-old relationships can involve real intimacy and real heartbreak. Take them seriously."},{icon:"👋",title:"They're leaving — start the goodbye",body:"Emotionally preparing for the transition is healthy. Acknowledge it, grieve it, celebrate it."},{icon:"🧠",title:"Their frontal lobe still isn't done",body:"Even at 17, the decision-making brain is 8 years from completion."}],games:[{icon:"🌍",title:"Plan their launch",body:"College packing list, apartment setup, laundry skills, cooking — go through it together as an exciting project."},{icon:"🎤",title:"Record family stories",body:"Ask grandparents to share on video. Family history builds rootedness for the journey ahead."},{icon:"🏕️",title:"A trip just for them",body:"One experience entirely of their choosing, just the two of you, before they leave."},{icon:"📸",title:"Senior year memory project",body:"A photo book, a video, a scrapbook. Making meaning of their childhood together ends the chapter well."}],listen:[{icon:"😢",title:"Let yourself be sad together",body:"It's okay to say 'I'm going to miss you so much.' Honest emotion is connecting, not burdening."},{icon:"🔓",title:"Loosen rules deliberately",body:"Intentionally give more freedom in senior year. They need to practice decisions while you're still nearby."},{icon:"🧭",title:"Share your own mistakes",body:"Real stories of your own bad decisions are more useful than warnings."},{icon:"💌",title:"Write them a letter",body:"A physical letter of everything you want them to know. Something they can carry when they need it most."}]},
  18:{tips:[{icon:"🚀",title:"Launch is not abandonment",body:"Your 18-year-old needs to believe you believe in them. Your confidence matters more than any advice."},{icon:"🔄",title:"The relationship restructures now",body:"From parent-child to something more like mentor-adult."},{icon:"📞",title:"Let them drive contact",body:"Text if you haven't heard in a while, but don't require daily check-ins."},{icon:"🏠",title:"Home is still home",body:"'You can always come back, always call, always be here.' Say it often."}],games:[{icon:"🍽️",title:"Their favorite childhood meal",body:"Make it together when they're home. Food memory is powerful."},{icon:"📖",title:"Exchange books",body:"Share a book that mattered to you at their age. Ask them to share one that matters to them."},{icon:"🎲",title:"Game night with no agenda",body:"No deep talk required. Just being in the same room laughing is connection."},{icon:"🌅",title:"Watch a sunrise or sunset together",body:"Quiet, beautiful, no agenda. The moments you remember aren't the big conversations — they're the simple ones."}],listen:[{icon:"🛑",title:"Advice only when asked",body:"Ask 'do you want my thoughts?' and respect the answer."},{icon:"🤝",title:"Apologize for what needs apologizing",body:"Real, adult conversation about what went wrong builds resilience."},{icon:"❤️",title:"Say 'I love you' in their language",body:"Know their love language — words, presence, acts of service, or genuine interest."},{icon:"🌱",title:"Trust the roots you planted",body:"They carry it, even when they don't show it. Your job now is to cheer from behind."}]},
};

// ─────────────────────────────────────────────────────────────────
// API + SPEECH
// ─────────────────────────────────────────────────────────────────
async function askClaude(system, messages) {
  const resp = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ model: "claude-sonnet-4-20250514", max_tokens: 1200, system, messages }),
  });
  if (!resp.ok) throw new Error(`API error ${resp.status}`);
  const d = await resp.json();
  return d.content?.find(b => b.type === "text")?.text || "";
}

// ── ANIMAL VOICE PROFILES ────────────────────────────────────────
const ANIMAL_VOICES = {
  // These control the TALKING voice (coach + kids chat mode)
  // Tuned to sound warm, fun and distinct per animal
  bear:    { rate:0.78, pitch:0.88, volume:1.0, voiceHint:/samantha|karen|fiona|victoria/i, fallback:"en-US" },
  koala:   { rate:0.68, pitch:0.95, volume:0.95,voiceHint:/samantha|karen|fiona|tessa/i,    fallback:"en-AU" },
  dino:    { rate:1.05, pitch:0.72, volume:1.0, voiceHint:/samantha|karen|fiona|moira/i,    fallback:"en-US" },
  bunny:   { rate:1.15, pitch:1.60, volume:1.0, voiceHint:/samantha|victoria|fiona|karen/i, fallback:"en-US" },
  lion:    { rate:0.74, pitch:0.70, volume:1.0, voiceHint:/samantha|karen|fiona|tessa/i,    fallback:"en-US" },
  axolotl: { rate:0.90, pitch:1.40, volume:1.0, voiceHint:/samantha|fiona|moira|victoria/i, fallback:"en-US" },
};

// Play a short animal-specific intro tone before speaking
function playAnimalSound(animalId, onDone) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) { onDone?.(); return; }
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    // Helper — create a gain node connected to destination
    const makeGain = (vol) => {
      const g = ctx.createGain();
      g.gain.value = vol;
      g.connect(ctx.destination);
      return g;
    };

    // Helper — oscillator with frequency envelope
    const osc = (type, freqStart, freqEnd, startT, dur, vol, bend=false) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.connect(g); g.connect(ctx.destination);
      o.type = type;
      o.frequency.setValueAtTime(freqStart, now + startT);
      if (bend) o.frequency.exponentialRampToValueAtTime(freqEnd, now + startT + dur);
      g.gain.setValueAtTime(0, now + startT);
      g.gain.linearRampToValueAtTime(vol, now + startT + 0.025);
      g.gain.setValueAtTime(vol, now + startT + dur * 0.7);
      g.gain.exponentialRampToValueAtTime(0.0001, now + startT + dur);
      o.start(now + startT);
      o.stop(now + startT + dur + 0.02);
    };

    // Helper — noise burst (for grunt/snort textures)
    const noise = (startT, dur, vol, filterFreq=800) => {
      const bufSize = ctx.sampleRate * dur;
      const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < bufSize; i++) data[i] = (Math.random() * 2 - 1);
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const filt = ctx.createBiquadFilter();
      filt.type = "bandpass";
      filt.frequency.value = filterFreq;
      filt.Q.value = 1.5;
      const g = ctx.createGain();
      src.connect(filt); filt.connect(g); g.connect(ctx.destination);
      g.gain.setValueAtTime(0, now + startT);
      g.gain.linearRampToValueAtTime(vol, now + startT + 0.03);
      g.gain.exponentialRampToValueAtTime(0.0001, now + startT + dur);
      src.start(now + startT);
      src.stop(now + startT + dur + 0.02);
    };

    // Helper — vibrato (wobble on top of a tone)
    const vibratoOsc = (baseFreq, vibratoRate, vibratoDepth, type, startT, dur, vol) => {
      const carrier = ctx.createOscillator();
      const lfo     = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      const g       = ctx.createGain();
      lfo.frequency.value  = vibratoRate;
      lfoGain.gain.value   = vibratoDepth;
      lfo.connect(lfoGain);
      lfoGain.connect(carrier.frequency);
      carrier.connect(g); g.connect(ctx.destination);
      carrier.type = type;
      carrier.frequency.setValueAtTime(baseFreq, now + startT);
      g.gain.setValueAtTime(0, now + startT);
      g.gain.linearRampToValueAtTime(vol, now + startT + 0.04);
      g.gain.setValueAtTime(vol, now + startT + dur * 0.75);
      g.gain.exponentialRampToValueAtTime(0.0001, now + startT + dur);
      lfo.start(now + startT); lfo.stop(now + startT + dur + 0.02);
      carrier.start(now + startT); carrier.stop(now + startT + dur + 0.02);
    };

    let totalDur = 0.8;

    if (animalId === "bear") {
      // Deep bear GRUFF — low rumble, drops in pitch, then a soft exhale grunt
      // Chest rumble
      osc("sawtooth", 95, 55, 0,    0.55, 0.22, true);
      osc("sine",     80, 45, 0,    0.55, 0.14, true);
      // Harmonic growl layer
      osc("sawtooth", 190,105, 0.05, 0.45, 0.08, true);
      // Nasal snort at end
      noise(0.48, 0.18, 0.10, 200);
      osc("sine", 120, 80, 0.48, 0.18, 0.07, true);
      totalDur = 0.85;

    } else if (animalId === "koala") {
      // Koala bellow — they actually make a very deep grunting bellow sound
      // Low bellow — descends
      osc("sawtooth", 75,  45, 0,    0.4, 0.18, true);
      osc("sine",     150, 90, 0,    0.4, 0.10, true);
      // Short grunt inhale
      noise(0, 0.12, 0.06, 150);
      // Second bellow grunt
      osc("sawtooth", 70,  50, 0.45, 0.35, 0.16, true);
      osc("sine",     140, 85, 0.45, 0.35, 0.09, true);
      noise(0.45, 0.10, 0.05, 130);
      totalDur = 0.95;

    } else if (animalId === "dino") {
      // Dino ROAR — starts mid, sweeps up then crashes down with rumble
      // Main roar sweep up
      osc("sawtooth", 80,  380, 0,    0.25, 0.25, true);
      osc("sine",     160, 760, 0,    0.25, 0.13, true);
      // Peak hold + harmonic
      osc("sawtooth", 380, 380, 0.22, 0.20, 0.22, false);
      osc("square",   190, 190, 0.22, 0.20, 0.09, false);
      // Crash down
      osc("sawtooth", 380, 55, 0.40, 0.45, 0.20, true);
      osc("sine",     760, 110, 0.40, 0.45, 0.10, true);
      // Rumble tail
      noise(0.40, 0.45, 0.12, 120);
      osc("sawtooth", 60, 35, 0.65, 0.25, 0.10, true);
      totalDur = 1.1;

    } else if (animalId === "bunny") {
      // Bunny — soft high squeaks + quick nose sniffs (bunnies squeak when excited)
      // Squeak 1
      osc("sine", 1800, 1400, 0,    0.08, 0.12, true);
      // Squeak 2
      osc("sine", 2000, 1600, 0.10, 0.07, 0.12, true);
      // Nose sniff — quick noise puffs
      noise(0.20, 0.06, 0.08, 2200);
      noise(0.28, 0.05, 0.07, 2400);
      // Squeak 3 — higher, excited
      osc("sine", 2200, 1800, 0.35, 0.09, 0.14, true);
      // Soft thump (back foot)
      osc("sine", 180, 60, 0.46, 0.12, 0.18, true);
      noise(0.46, 0.08, 0.06, 180);
      totalDur = 0.75;

    } else if (animalId === "lion") {
      // Lion ROAR — iconic big cat: starts with exhale whomp, builds to full roar
      // Breath-in whomp
      noise(0, 0.15, 0.09, 200);
      osc("sawtooth", 60, 90, 0, 0.15, 0.10, true);
      // Building growl
      osc("sawtooth", 90,  160, 0.15, 0.20, 0.20, true);
      osc("sine",     45,   80, 0.15, 0.20, 0.13, true);
      // Full ROAR peak — wide sawtooth with harmonics
      osc("sawtooth", 160, 280, 0.33, 0.30, 0.28, true);
      osc("sine",     320, 560, 0.33, 0.30, 0.12, true);
      osc("square",    80, 140, 0.33, 0.30, 0.08, true);
      // Decay rumble
      osc("sawtooth", 280, 55, 0.60, 0.40, 0.22, true);
      noise(0.60, 0.40, 0.14, 180);
      osc("sine", 110, 40, 0.75, 0.28, 0.09, true);
      totalDur = 1.2;

    } else if (animalId === "axolotl") {
      // Axolotl — they make subtle clicking/bubbling sounds underwater
      // Soft watery bubble clicks
      const clickFreqs = [1200, 900, 1500, 700, 1100];
      clickFreqs.forEach((f, i) => {
        const t = i * 0.09;
        osc("sine", f, f * 0.5, t, 0.06, 0.10, true);
        noise(t, 0.04, 0.04, f);
      });
      // Soft gurgling vibrato layer
      vibratoOsc(420, 8, 30, "sine", 0.05, 0.35, 0.07);
      vibratoOsc(280, 6, 20, "sine", 0.20, 0.30, 0.05);
      // Final magical pop
      osc("sine", 800, 400, 0.42, 0.10, 0.08, true);
      totalDur = 0.75;
    }

    setTimeout(() => { try { ctx.close(); } catch(_){} onDone?.(); }, totalDur * 1000 + 50);
  } catch(_) { onDone?.(); }
}

// Main speak function — each animal has its own distinct voice
function speakAs(animalId, text, onEnd) {
  if (!window.speechSynthesis) { onEnd?.(); return; }
  window.speechSynthesis.cancel();

  const profile = ANIMAL_VOICES[animalId] || { rate:0.9, pitch:1.0, volume:1.0 };

  // Play animal sound first, then speak
  playAnimalSound(animalId, () => {
    const utt = new SpeechSynthesisUtterance(text);
    utt.rate   = profile.rate;
    utt.pitch  = profile.pitch;
    utt.volume = profile.volume;

    // Try to pick a voice that matches the animal's character
    const allVoices = window.speechSynthesis.getVoices();
    const matched = profile.voiceHint
      ? allVoices.find(v => profile.voiceHint.test(v.name))
      : null;
    const langMatch = profile.fallback
      ? allVoices.find(v => v.lang.startsWith(profile.fallback.split("-")[0]))
      : null;
    const anyEn = allVoices.find(v => v.lang.startsWith("en"));
    if (matched)   utt.voice = matched;
    else if (langMatch) utt.voice = langMatch;
    else if (anyEn) utt.voice = anyEn;

    utt.onend  = () => onEnd?.();
    utt.onerror = () => onEnd?.();
    window.speechSynthesis.speak(utt);
  });
}

// Legacy wrapper (used by parent Coach — neutral voice)
function speak(text, onEnd) {
  speakAs("bear", text, onEnd);
}

// Preload voices as soon as possible (Chrome loads them async)
if (typeof window !== "undefined" && window.speechSynthesis) {
  window.speechSynthesis.getVoices();
  window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
}

// ─────────────────────────────────────────────────────────────────
// ANIMAL SVGs — each returns a standalone <svg>
// ─────────────────────────────────────────────────────────────────
function BearSVG({ speaking, eyeOpen, color, size }) {
  const bc = "#C4A882", dk = "#8B6F47", nose = "#5C3317";
  return (
    <svg viewBox="0 0 100 110" width={size} height={size} style={{ overflow:"visible", filter:`drop-shadow(0 6px 20px ${color}55)` }}>
      <circle cx="22" cy="30" r="14" fill={dk}/><circle cx="78" cy="30" r="14" fill={dk}/>
      <circle cx="22" cy="30" r="8" fill={bc}/><circle cx="78" cy="30" r="8" fill={bc}/>
      <circle cx="22" cy="30" r="4" fill={color} opacity="0.7"/><circle cx="78" cy="30" r="4" fill={color} opacity="0.7"/>
      <ellipse cx="50" cy="58" rx="38" ry="36" fill={bc}/>
      <ellipse cx="37" cy="55" rx="7" ry="7.5" fill="white" opacity="0.92"/>
      <ellipse cx="63" cy="55" rx="7" ry="7.5" fill="white" opacity="0.92"/>
      {eyeOpen ? (
        <g>
          <ellipse cx="37" cy="55" rx="5" ry="5.5" fill="#2d1a0e"/>
          <ellipse cx="63" cy="55" rx="5" ry="5.5" fill="#2d1a0e"/>
          <circle cx="39.5" cy="52.5" r="1.8" fill="white" opacity="0.9"/>
          <circle cx="65.5" cy="52.5" r="1.8" fill="white" opacity="0.9"/>
        </g>
      ) : (
        <g>
          <path d="M32 55 Q37 51 42 55" stroke="#2d1a0e" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
          <path d="M58 55 Q63 51 68 55" stroke="#2d1a0e" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
        </g>
      )}
      <ellipse cx="50" cy="72" rx="12" ry="9" fill={dk} opacity="0.3"/>
      <ellipse cx="50" cy="65" rx="5" ry="3.5" fill={nose}/>
      {speaking
        ? <ellipse cx="50" cy="74" rx="7" ry="5" fill={nose} opacity="0.85"/>
        : <path d="M43 73 Q50 78 57 73" stroke={nose} strokeWidth="2.5" fill="none" strokeLinecap="round"/>}
      <ellipse cx="28" cy="66" rx="6" ry="4" fill="#e8a0a0" opacity="0.35"/>
      <ellipse cx="72" cy="66" rx="6" ry="4" fill="#e8a0a0" opacity="0.35"/>
      <ellipse cx="50" cy="100" rx="30" ry="18" fill={dk} opacity="0.65"/>
      <ellipse cx="50" cy="97" rx="24" ry="14" fill={bc}/>
      <ellipse cx="50" cy="97" rx="12" ry="9" fill={dk} opacity="0.18"/>
      <ellipse cx="22" cy="98" rx="10" ry="7" fill={bc} transform="rotate(-20 22 98)"/>
      <ellipse cx="78" cy="98" rx="10" ry="7" fill={bc} transform="rotate(20 78 98)"/>
      <circle cx="15" cy="103" r="5" fill={dk} opacity="0.55"/>
      <circle cx="85" cy="103" r="5" fill={dk} opacity="0.55"/>
    </svg>
  );
}

function KoalaSVG({ speaking, eyeOpen, color, size }) {
  const bc = "#B0BEC5", dk = "#607D8B", nose = "#263238";
  return (
    <svg viewBox="0 0 100 110" width={size} height={size} style={{ overflow:"visible", filter:`drop-shadow(0 6px 20px ${color}55)` }}>
      <ellipse cx="18" cy="28" rx="18" ry="16" fill={dk}/>
      <ellipse cx="82" cy="28" rx="18" ry="16" fill={dk}/>
      <ellipse cx="18" cy="28" rx="12" ry="10" fill={bc}/>
      <ellipse cx="82" cy="28" rx="12" ry="10" fill={bc}/>
      <ellipse cx="18" cy="28" rx="6" ry="5" fill={color} opacity="0.5"/>
      <ellipse cx="82" cy="28" rx="6" ry="5" fill={color} opacity="0.5"/>
      <ellipse cx="50" cy="60" rx="36" ry="34" fill={bc}/>
      <ellipse cx="37" cy="54" rx="8" ry="8.5" fill="white" opacity="0.95"/>
      <ellipse cx="63" cy="54" rx="8" ry="8.5" fill="white" opacity="0.95"/>
      {eyeOpen ? (
        <g>
          <ellipse cx="37" cy="55" rx="6" ry="6.5" fill="#1a2a1a"/>
          <ellipse cx="63" cy="55" rx="6" ry="6.5" fill="#1a2a1a"/>
          <circle cx="39.5" cy="52" r="2" fill="white" opacity="0.9"/>
          <circle cx="65.5" cy="52" r="2" fill="white" opacity="0.9"/>
        </g>
      ) : (
        <g>
          <path d="M31 55 Q37 50 43 55" stroke="#1a2a1a" strokeWidth="3" fill="none" strokeLinecap="round"/>
          <path d="M57 55 Q63 50 69 55" stroke="#1a2a1a" strokeWidth="3" fill="none" strokeLinecap="round"/>
        </g>
      )}
      <ellipse cx="50" cy="68" rx="9" ry="6" fill={nose}/>
      <ellipse cx="48" cy="66" rx="3" ry="2" fill="rgba(255,255,255,0.2)"/>
      {speaking
        ? <ellipse cx="50" cy="77" rx="6" ry="4" fill={nose} opacity="0.8"/>
        : <path d="M44 74 Q50 79 56 74" stroke={nose} strokeWidth="2" fill="none" strokeLinecap="round"/>}
      <ellipse cx="30" cy="65" rx="5" ry="3.5" fill="#e8a0a0" opacity="0.25"/>
      <ellipse cx="70" cy="65" rx="5" ry="3.5" fill="#e8a0a0" opacity="0.25"/>
      <ellipse cx="50" cy="100" rx="26" ry="16" fill={dk} opacity="0.6"/>
      <ellipse cx="50" cy="97" rx="20" ry="12" fill={bc}/>
      <ellipse cx="24" cy="97" rx="9" ry="6" fill={bc} transform="rotate(-15 24 97)"/>
      <ellipse cx="76" cy="97" rx="9" ry="6" fill={bc} transform="rotate(15 76 97)"/>
    </svg>
  );
}

function DinoSVG({ speaking, eyeOpen, color, size }) {
  const bc = "#4ADE80", dk = "#16A34A", skin = "#86EFAC";
  return (
    <svg viewBox="0 0 100 115" width={size} height={size} style={{ overflow:"visible", filter:`drop-shadow(0 6px 20px ${color}55)` }}>
      {[30, 42, 56, 68].map((x, i) => (
        <polygon key={i} points={`${x},${17 - i},${x+6},32,${x-6},32`} fill={color} opacity="0.9"/>
      ))}
      <ellipse cx="50" cy="52" rx="36" ry="30" fill={bc}/>
      <ellipse cx="50" cy="68" rx="22" ry="14" fill={dk}/>
      <ellipse cx="50" cy="65" rx="18" ry="10" fill={bc}/>
      <circle cx="44" cy="63" r="2.5" fill={dk}/><circle cx="56" cy="63" r="2.5" fill={dk}/>
      <circle cx="36" cy="46" r="9" fill="white" opacity="0.95"/>
      <circle cx="64" cy="46" r="9" fill="white" opacity="0.95"/>
      {eyeOpen ? (
        <g>
          <circle cx="36" cy="47" r="6.5" fill="#1a3a00"/>
          <circle cx="64" cy="47" r="6.5" fill="#1a3a00"/>
          <circle cx="38.5" cy="44.5" r="2.2" fill="white" opacity="0.9"/>
          <circle cx="66.5" cy="44.5" r="2.2" fill="white" opacity="0.9"/>
        </g>
      ) : (
        <g>
          <path d="M29 47 Q36 42 43 47" stroke="#1a3a00" strokeWidth="3" fill="none" strokeLinecap="round"/>
          <path d="M57 47 Q64 42 71 47" stroke="#1a3a00" strokeWidth="3" fill="none" strokeLinecap="round"/>
        </g>
      )}
      {speaking
        ? <ellipse cx="50" cy="74" rx="10" ry="6" fill={dk} opacity="0.9"/>
        : <path d="M40 72 Q50 77 60 72" stroke={dk} strokeWidth="2.5" fill="none" strokeLinecap="round"/>}
      {speaking && (
        <g>
          <rect x="43" y="72" width="4" height="5" rx="1" fill="white"/>
          <rect x="50" y="72" width="4" height="5" rx="1" fill="white"/>
        </g>
      )}
      <circle cx="30" cy="55" r="4" fill={skin} opacity="0.6"/>
      <circle cx="70" cy="53" r="5" fill={skin} opacity="0.6"/>
      <circle cx="50" cy="44" r="3" fill={skin} opacity="0.4"/>
      <ellipse cx="50" cy="100" rx="28" ry="18" fill={dk} opacity="0.7"/>
      <ellipse cx="50" cy="97" rx="22" ry="13" fill={bc}/>
      <ellipse cx="20" cy="100" rx="8" ry="6" fill={bc} transform="rotate(-25 20 100)"/>
      <ellipse cx="80" cy="100" rx="8" ry="6" fill={bc} transform="rotate(25 80 100)"/>
      <ellipse cx="78" cy="108" rx="12" ry="5" fill={dk} opacity="0.5" transform="rotate(20 78 108)"/>
    </svg>
  );
}

function BunnySVG({ speaking, eyeOpen, color, size }) {
  const bc = "#FDE8F0", dk = "#F9A8D4", nose = "#EC4899";
  return (
    <svg viewBox="0 0 100 115" width={size} height={size} style={{ overflow:"visible", filter:`drop-shadow(0 6px 20px ${color}55)` }}>
      <ellipse cx="32" cy="18" rx="10" ry="22" fill={dk}/>
      <ellipse cx="68" cy="18" rx="10" ry="22" fill={dk}/>
      <ellipse cx="32" cy="18" rx="5.5" ry="17" fill={color} opacity="0.6"/>
      <ellipse cx="68" cy="18" rx="5.5" ry="17" fill={color} opacity="0.6"/>
      <ellipse cx="50" cy="62" rx="34" ry="32" fill={bc}/>
      <ellipse cx="26" cy="68" rx="10" ry="8" fill={dk} opacity="0.35"/>
      <ellipse cx="74" cy="68" rx="10" ry="8" fill={dk} opacity="0.35"/>
      <ellipse cx="37" cy="56" rx="7.5" ry="8" fill="white" opacity="0.95"/>
      <ellipse cx="63" cy="56" rx="7.5" ry="8" fill="white" opacity="0.95"/>
      {eyeOpen ? (
        <g>
          <ellipse cx="37" cy="57" rx="5.5" ry="6" fill="#3d001a"/>
          <ellipse cx="63" cy="57" rx="5.5" ry="6" fill="#3d001a"/>
          <circle cx="39.5" cy="54.5" r="2" fill="white" opacity="0.9"/>
          <circle cx="65.5" cy="54.5" r="2" fill="white" opacity="0.9"/>
        </g>
      ) : (
        <g>
          <path d="M31 57 Q37 52 43 57" stroke="#3d001a" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
          <path d="M57 57 Q63 52 69 57" stroke="#3d001a" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
        </g>
      )}
      <ellipse cx="50" cy="67" rx="4" ry="3" fill={nose}/>
      <line x1="32" y1="67" x2="46" y2="68" stroke={dk} strokeWidth="1" opacity="0.7"/>
      <line x1="32" y1="70" x2="46" y2="70" stroke={dk} strokeWidth="1" opacity="0.7"/>
      <line x1="54" y1="68" x2="68" y2="67" stroke={dk} strokeWidth="1" opacity="0.7"/>
      <line x1="54" y1="70" x2="68" y2="70" stroke={dk} strokeWidth="1" opacity="0.7"/>
      {speaking
        ? <ellipse cx="50" cy="75" rx="6" ry="5" fill={nose} opacity="0.7"/>
        : <path d="M44 73 Q50 78 56 73" stroke={nose} strokeWidth="2.5" fill="none" strokeLinecap="round"/>}
      <ellipse cx="50" cy="100" rx="26" ry="18" fill={dk} opacity="0.5"/>
      <ellipse cx="50" cy="97" rx="20" ry="14" fill={bc}/>
      <ellipse cx="22" cy="99" rx="9" ry="6" fill={bc} transform="rotate(-20 22 99)"/>
      <ellipse cx="78" cy="99" rx="9" ry="6" fill={bc} transform="rotate(20 78 99)"/>
      <circle cx="50" cy="108" r="7" fill="white" opacity="0.8"/>
    </svg>
  );
}

function LionSVG({ speaking, eyeOpen, color, size }) {
  const bc = "#FDE68A", mane = "#B45309", nose = "#7C3D00";
  const maneSpikes = Array.from({ length: 12 }, (_, i) => {
    const angle = (i / 12) * Math.PI * 2 - Math.PI / 2;
    return { x: 50 + 38 * Math.cos(angle), y: 52 + 36 * Math.sin(angle), a: (i / 12) * 360 };
  });
  return (
    <svg viewBox="0 0 100 112" width={size} height={size} style={{ overflow:"visible", filter:`drop-shadow(0 6px 20px ${color}55)` }}>
      {maneSpikes.map((s, i) => (
        <ellipse key={i} cx={s.x} cy={s.y} rx="10" ry="6" fill={mane} opacity="0.85" transform={`rotate(${s.a} ${s.x} ${s.y})`}/>
      ))}
      <circle cx="50" cy="52" r="38" fill={mane} opacity="0.7"/>
      <ellipse cx="50" cy="54" rx="30" ry="28" fill={bc}/>
      <circle cx="24" cy="32" r="8" fill={bc}/><circle cx="76" cy="32" r="8" fill={bc}/>
      <circle cx="24" cy="32" r="4.5" fill={color} opacity="0.6"/><circle cx="76" cy="32" r="4.5" fill={color} opacity="0.6"/>
      <ellipse cx="38" cy="50" rx="7" ry="7.5" fill="white" opacity="0.95"/>
      <ellipse cx="62" cy="50" rx="7" ry="7.5" fill="white" opacity="0.95"/>
      {eyeOpen ? (
        <g>
          <ellipse cx="38" cy="51" rx="5" ry="5.5" fill="#3d2000"/>
          <ellipse cx="62" cy="51" rx="5" ry="5.5" fill="#3d2000"/>
          <circle cx="40" cy="48.5" r="1.8" fill="white" opacity="0.9"/>
          <circle cx="64" cy="48.5" r="1.8" fill="white" opacity="0.9"/>
        </g>
      ) : (
        <g>
          <path d="M32 51 Q38 46 44 51" stroke="#3d2000" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
          <path d="M56 51 Q62 46 68 51" stroke="#3d2000" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
        </g>
      )}
      <ellipse cx="50" cy="62" rx="13" ry="10" fill="#FEF3C7" opacity="0.9"/>
      <ellipse cx="50" cy="58" rx="5.5" ry="3.5" fill={nose}/>
      <line x1="30" y1="60" x2="44" y2="62" stroke={nose} strokeWidth="1.2" opacity="0.5"/>
      <line x1="30" y1="63" x2="44" y2="63" stroke={nose} strokeWidth="1.2" opacity="0.5"/>
      <line x1="56" y1="62" x2="70" y2="60" stroke={nose} strokeWidth="1.2" opacity="0.5"/>
      <line x1="56" y1="63" x2="70" y2="63" stroke={nose} strokeWidth="1.2" opacity="0.5"/>
      {speaking
        ? <ellipse cx="50" cy="68" rx="8" ry="6" fill={nose} opacity="0.8"/>
        : <path d="M43 66 Q50 71 57 66" stroke={nose} strokeWidth="2.5" fill="none" strokeLinecap="round"/>}
      {speaking && (
        <g>
          <path d="M44 68 L44 73" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
          <path d="M50 68 L50 74" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
          <path d="M56 68 L56 73" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
        </g>
      )}
      <ellipse cx="50" cy="100" rx="28" ry="16" fill={mane} opacity="0.5"/>
      <ellipse cx="50" cy="97" rx="22" ry="12" fill={bc}/>
      <ellipse cx="22" cy="98" rx="9" ry="6" fill={bc} transform="rotate(-20 22 98)"/>
      <ellipse cx="78" cy="98" rx="9" ry="6" fill={bc} transform="rotate(20 78 98)"/>
      <path d="M78 100 Q90 98 88 108" stroke={mane} strokeWidth="5" fill="none" strokeLinecap="round"/>
      <circle cx="88" cy="108" r="5" fill={mane}/>
    </svg>
  );
}

function AxolotlSVG({ speaking, eyeOpen, color, size }) {
  const bc = "#F0ABFC", dk = "#C026D3", skin = "#FAE8FF";
  const gills = [-1, 0, 1];
  return (
    <svg viewBox="0 0 100 115" width={size} height={size} style={{ overflow:"visible", filter:`drop-shadow(0 6px 24px ${color}66)` }}>
      {gills.map(i => (
        <g key={i}>
          <ellipse cx={18 + i * 3} cy={35 + i * 6} rx="4" ry="13" fill={dk} opacity="0.75"
            transform={`rotate(${-20 + i * 10} ${18 + i * 3} ${35 + i * 6})`}/>
          <ellipse cx={82 - i * 3} cy={35 + i * 6} rx="4" ry="13" fill={dk} opacity="0.75"
            transform={`rotate(${20 - i * 10} ${82 - i * 3} ${35 + i * 6})`}/>
        </g>
      ))}
      <ellipse cx="50" cy="58" rx="40" ry="28" fill={bc}/>
      <circle cx="32" cy="50" r="5" fill={skin} opacity="0.7"/>
      <circle cx="68" cy="50" r="5" fill={skin} opacity="0.7"/>
      <circle cx="50" cy="46" r="4" fill={skin} opacity="0.5"/>
      <circle cx="36" cy="54" r="9.5" fill="white" opacity="0.96"/>
      <circle cx="64" cy="54" r="9.5" fill="white" opacity="0.96"/>
      {eyeOpen ? (
        <g>
          <circle cx="36" cy="55" r="7" fill="#2d003d"/>
          <circle cx="64" cy="55" r="7" fill="#2d003d"/>
          <circle cx="39" cy="52" r="2.5" fill="white" opacity="0.9"/>
          <circle cx="67" cy="52" r="2.5" fill="white" opacity="0.9"/>
          <circle cx="33" cy="58" r="1.2" fill="white" opacity="0.6"/>
          <circle cx="61" cy="58" r="1.2" fill="white" opacity="0.6"/>
        </g>
      ) : (
        <g>
          <path d="M28 55 Q36 49 44 55" stroke="#2d003d" strokeWidth="3" fill="none" strokeLinecap="round"/>
          <path d="M56 55 Q64 49 72 55" stroke="#2d003d" strokeWidth="3" fill="none" strokeLinecap="round"/>
        </g>
      )}
      <circle cx="47" cy="65" r="2" fill={dk} opacity="0.7"/>
      <circle cx="53" cy="65" r="2" fill={dk} opacity="0.7"/>
      {speaking
        ? <ellipse cx="50" cy="73" rx="9" ry="6" fill={dk} opacity="0.75"/>
        : <path d="M41 71 Q50 77 59 71" stroke={dk} strokeWidth="2.5" fill="none" strokeLinecap="round"/>}
      <ellipse cx="26" cy="63" rx="7" ry="4" fill="#f472b6" opacity="0.3"/>
      <ellipse cx="74" cy="63" rx="7" ry="4" fill="#f472b6" opacity="0.3"/>
      <ellipse cx="50" cy="100" rx="30" ry="18" fill={dk} opacity="0.55"/>
      <ellipse cx="50" cy="97" rx="24" ry="13" fill={bc}/>
      <ellipse cx="22" cy="100" rx="8" ry="5" fill={bc} transform="rotate(-25 22 100)"/>
      <ellipse cx="78" cy="100" rx="8" ry="5" fill={bc} transform="rotate(25 78 100)"/>
      <ellipse cx="50" cy="110" rx="15" ry="6" fill={dk} opacity="0.5"/>
      <circle cx="42" cy="97" r="2" fill={color} opacity="0.5"/>
      <circle cx="58" cy="97" r="2" fill={color} opacity="0.5"/>
      <circle cx="50" cy="94" r="1.5" fill={color} opacity="0.4"/>
    </svg>
  );
}

function AnimalSVG({ id, color, speaking = false, blinking = false, size = 90 }) {
  const eyeOpen = !blinking;
  const props = { speaking, eyeOpen, color, size };
  if (id === "bear")    return <BearSVG    {...props}/>;
  if (id === "koala")   return <KoalaSVG   {...props}/>;
  if (id === "dino")    return <DinoSVG    {...props}/>;
  if (id === "bunny")   return <BunnySVG   {...props}/>;
  if (id === "lion")    return <LionSVG    {...props}/>;
  if (id === "axolotl") return <AxolotlSVG {...props}/>;
  return null;
}

// ─────────────────────────────────────────────────────────────────
// ANIMAL PICKER
// ─────────────────────────────────────────────────────────────────
function AnimalPicker({ current, onSelect }) {
  return (
    <div style={{ padding:"12px 14px 10px", background:"rgba(10,10,20,0.97)", borderBottom:"1px solid rgba(255,255,255,0.07)" }}>
      <div style={{ fontSize:10, letterSpacing:"0.2em", textTransform:"uppercase", color:"#475569", marginBottom:8, textAlign:"center" }}>
        🌟 Pick your friend!
      </div>
      <div style={{ display:"flex", gap:7, justifyContent:"center", flexWrap:"wrap" }}>
        {ANIMALS.map(a => (
          <button key={a.id} onClick={() => onSelect(a)} style={{
            display:"flex", flexDirection:"column", alignItems:"center", gap:3,
            background: current.id === a.id ? `${a.color}25` : "rgba(255,255,255,0.04)",
            border:`2px solid ${current.id === a.id ? a.color : "rgba(255,255,255,0.08)"}`,
            borderRadius:14, padding:"8px 6px", cursor:"pointer", transition:"all 0.2s",
            transform: current.id === a.id ? "scale(1.08)" : "scale(1)", minWidth:58,
          }}>
            <AnimalSVG id={a.id} color={a.color} speaking={false} blinking={false} size={44}/>
            <span style={{ fontSize:10, fontWeight:700, color: current.id === a.id ? a.color : "#64748b", fontFamily:"inherit" }}>{a.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────
// TOOLKIT
// ─────────────────────────────────────────────────────────────────
function ToolkitCard({ icon, title, body, color, index }) {
  const [open, setOpen] = useState(false);
  return (
    <button onClick={() => setOpen(o => !o)} style={{
      width:"100%", textAlign:"left",
      background: open ? `${color}18` : "rgba(255,255,255,0.04)",
      border:`1.5px solid ${open ? color : "rgba(255,255,255,0.08)"}`,
      borderRadius:14, padding:"13px 15px", cursor:"pointer",
      fontFamily:"inherit", transition:"all 0.2s", marginBottom:8,
      animation:`cardIn 0.35s ${index * 0.05}s both`,
    }}>
      <div style={{ display:"flex", alignItems:"center", gap:10 }}>
        <span style={{ fontSize:22 }}>{icon}</span>
        <span style={{ fontSize:14, fontWeight:600, color: open ? color : "#e2e8f0", flex:1 }}>{title}</span>
        <span style={{ fontSize:12, color:"#475569", display:"inline-block", transition:"transform 0.2s", transform: open ? "rotate(90deg)" : "rotate(0deg)" }}>›</span>
      </div>
      {open && (
        <div style={{ marginTop:10, fontSize:13, color:"#94a3b8", lineHeight:1.7, paddingLeft:32 }}>{body}</div>
      )}
    </button>
  );
}

// ── SONG PLAYER CARD ──────────────────────────────────────────────
function SongCard({ icon, title, why, lyrics, color, animal, index }) {
  const [open, setOpen]     = useState(false);
  const [singing, setSinging] = useState(false);
  const [frame, setFrame]   = useState(0);  // dance frame ticker

  // Animal emoji dance configs — each animal gets its own moves
  const DANCE_MOVES = {
    bear:    { emoji:"🐻", moves:["🐻", "🐻‍❄️", "🐻", "🫶"], label:"Benny's boogie" },
    koala:   { emoji:"🐨", moves:["🐨", "🐨", "🤸", "🐨"], label:"Koko's wiggle" },
    dino:    { emoji:"🦕", moves:["🦕", "🦖", "🦕", "🦖"], label:"Rex's ROAR dance" },
    bunny:   { emoji:"🐰", moves:["🐰", "🐇", "🐰", "🐇"], label:"Pip's hippity hop" },
    lion:    { emoji:"🦁", moves:["🦁", "🦁", "👑", "🦁"], label:"Leo's royal groove" },
    axolotl: { emoji:"🦎", moves:["🦎", "✨", "🦎", "🌈"], label:"Axie's sparkle spin" },
  };

  // All 6 animals dance together on the stage
  const ALL_DANCERS = [
    { id:"bear",    emoji:"🐻", anim:"danceBear",    delay:"0s"    },
    { id:"koala",   emoji:"🐨", anim:"danceKoala",   delay:"0.15s" },
    { id:"dino",    emoji:"🦕", anim:"danceDino",    delay:"0.3s"  },
    { id:"bunny",   emoji:"🐰", anim:"danceBunny",   delay:"0.45s" },
    { id:"lion",    emoji:"🦁", anim:"danceLion",    delay:"0.6s"  },
    { id:"axolotl", emoji:"🦎", anim:"danceAxolotl", delay:"0.75s" },
  ];

  // Dance note particles
  const NOTES = ["🎵","🎶","⭐","✨","🌟","💫","🎤","🎸"];

  const trial = useTrialContext();
  const singIt = (e) => {
    e.stopPropagation();
    if (singing) {
      window.speechSynthesis?.cancel();
      setSinging(false);
      return;
    }
    // Check trial limit
    if (trial && !trial.consume("songPlays")) return;
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();

    // Sweet, cute, singsongy voice — totally separate from talking voice
    // Each animal gets its own adorable singing personality
    const SONG_VOICES = {
      bear:    { rate:0.70, pitch:1.10, intro:"Ohhh honey! Time to siiing! La la la!" },
      koala:   { rate:0.65, pitch:1.05, intro:"Snuffle snuffle... Koko loves this song! Here we gooo!" },
      dino:    { rate:0.75, pitch:0.90, intro:"RAAWR! Rex loves singing! Get ready friends!" },
      bunny:   { rate:0.72, pitch:1.55, intro:"Ohhh yay yay yay! Pip loves this one! Hippity hop, let's sing!" },
      lion:    { rate:0.68, pitch:0.85, intro:"Roooar! Leo the lion is going to sing for you! Here we go, little one!" },
      axolotl: { rate:0.70, pitch:1.30, intro:"Glub glub! Sparkle sparkle! Axie loves this song so much! Ready?" },
    };

    const animalId  = animal?.id || "bear";
    const sv        = SONG_VOICES[animalId] || { rate:0.70, pitch:1.20, intro:"Let's sing together!" };

    // Add singsongy pauses between lyric lines with commas
    const cleanLyrics = lyrics
      .replace(/\n/g, ", ")        // line breaks become musical pauses
      .replace(/!/, "! ")           // space after exclamations
      .replace(/\.\.\./, "... "); // ellipsis gets breathing room

    // Full script: cute intro + sweet lead-in + lyrics
    const fullScript = `${sv.intro} ... ${title}! ... ${cleanLyrics} ... The end! Yaaaay!`;

    setSinging(true);
    setOpen(true);
    if (!window.speechSynthesis) { setSinging(false); return; }
    window.speechSynthesis.cancel();

    playAnimalSound(animalId, () => {
      const allVoices = window.speechSynthesis.getVoices();

      // For songs: always prefer the sweetest, most childlike female voice available
      const sweetVoice =
        allVoices.find(v => /samantha/i.test(v.name))   ||  // sweetest on Mac
        allVoices.find(v => /fiona/i.test(v.name))       ||  // soft Scottish lilt
        allVoices.find(v => /victoria/i.test(v.name))    ||  // gentle
        allVoices.find(v => /karen/i.test(v.name))       ||  // warm Australian
        allVoices.find(v => /moira/i.test(v.name))       ||  // soft Irish
        allVoices.find(v => /tessa/i.test(v.name))       ||  // South African warm
        allVoices.find(v => v.lang === "en-US" && v.name.toLowerCase().includes("female")) ||
        allVoices.find(v => v.lang?.startsWith("en"));

      const utt = new SpeechSynthesisUtterance(fullScript);
      utt.voice  = sweetVoice || null;
      utt.rate   = sv.rate;     // nice and slow — like a lullaby
      utt.pitch  = sv.pitch;    // sweet and high
      utt.volume = 1.0;
      utt.onend  = () => setSinging(false);
      utt.onerror = () => setSinging(false);
      window.speechSynthesis.speak(utt);
    });
  };

  const formattedLyrics = lyrics.replace(/\n/g, "\n");

  return (
    <div style={{
      background: open ? `${color}14` : "rgba(255,255,255,0.04)",
      border: `1.5px solid ${open ? color : "rgba(255,255,255,0.08)"}`,
      borderRadius: 18, marginBottom: 12, overflow: "hidden",
      transition: "all 0.25s",
      animation: `cardIn 0.35s ${index * 0.07}s both`,
      boxShadow: singing ? `0 0 32px ${color}55` : "none",
    }}>

      {/* Card header */}
      <button
        onClick={() => setOpen(o => !o)}
        style={{ width:"100%", textAlign:"left", background:"transparent", border:"none", padding:"14px 16px", cursor:"pointer", fontFamily:"inherit" }}
      >
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <span style={{ fontSize:24 }}>{icon}</span>
          <div style={{ flex:1 }}>
            <div style={{ fontSize:14, fontWeight:700, color: open ? color : "#e2e8f0" }}>{title}</div>
            {!open && <div style={{ fontSize:11, color:"#64748b", marginTop:1 }}>Tap to sing along 🎵</div>}
          </div>
          <button
            onClick={singIt}
            style={{
              background: singing
                ? "linear-gradient(135deg,#EF4444,#DC2626)"
                : `linear-gradient(135deg,${color},${color}cc)`,
              border:"none", borderRadius:100, padding:"7px 14px",
              fontSize:12, fontWeight:700, color:"white", cursor:"pointer",
              fontFamily:"inherit", flexShrink:0,
              boxShadow: singing ? "0 0 20px rgba(239,68,68,0.6)" : `0 0 14px ${color}55`,
              animation: singing ? "singPulse 0.8s ease-in-out infinite" : "none",
            }}
          >
            {singing ? "⏹ Stop" : "🎵 Sing!"}
          </button>
        </div>
      </button>

      {/* Expanded */}
      {open && (
        <div style={{ padding:"0 14px 16px" }}>

          {/* ── DANCE STAGE ── */}
          <div style={{
            background: singing
              ? `linear-gradient(135deg,${color}28,${color}10)`
              : "rgba(255,255,255,0.03)",
            border: `2px solid ${singing ? color : "rgba(255,255,255,0.06)"}`,
            borderRadius: 20, padding: "14px 10px 10px",
            marginBottom: 14, textAlign: "center",
            overflow: "hidden", position: "relative",
            transition: "all 0.4s",
            minHeight: 110,
          }}>

            {/* Floating note particles when singing */}
            {singing && Array.from({length:8}).map((_,i) => (
              <div key={i} style={{
                position:"absolute",
                left:`${8+i*11}%`,
                fontSize: 14+((i*7)%10),
                animation:`noteFly ${1.2+(i*0.3)%1.4}s ${i*0.18}s ease-in-out infinite`,
                pointerEvents:"none",
                top: 0,
              }}>
                {NOTES[i % NOTES.length]}
              </div>
            ))}

            {/* Stage label */}
            <div style={{
              fontSize:10, letterSpacing:"0.2em", textTransform:"uppercase",
              color: singing ? color : "#334155", marginBottom:8, fontWeight:700,
            }}>
              {singing ? "🎤 The Dance Floor is OPEN!" : "🎵 Hit Sing! to start the party"}
            </div>

            {/* All 6 animal dancers */}
            <div style={{
              display:"flex", justifyContent:"center", alignItems:"flex-end",
              gap: 4, flexWrap:"nowrap",
            }}>
              {ALL_DANCERS.map(d => {
                const isStarred = animal?.id === d.id;
                return (
                  <div key={d.id} style={{
                    display:"flex", flexDirection:"column", alignItems:"center", gap:2,
                    position:"relative",
                  }}>
                    {/* Star crown for the selected animal */}
                    {isStarred && singing && (
                      <div style={{
                        fontSize:10, position:"absolute", top:-14,
                        animation:"crownBounce 0.6s ease-in-out infinite alternate",
                      }}>⭐</div>
                    )}
                    {/* The emoji dancer */}
                    <div style={{
                      fontSize: isStarred ? 38 : 28,
                      lineHeight:1,
                      animation: singing
                        ? `${d.anim} ${isStarred ? 0.55 : 0.7+(ALL_DANCERS.indexOf(d)*0.08)}s ${d.delay} ease-in-out infinite`
                        : "none",
                      filter: singing && !isStarred ? "brightness(0.8)" : "none",
                      transition:"font-size 0.3s, filter 0.3s",
                      transformOrigin:"bottom center",
                    }}>
                      {d.emoji}
                    </div>
                    {/* Name label */}
                    <div style={{
                      fontSize:8, color: isStarred && singing ? color : "#334155",
                      fontWeight: isStarred ? 800 : 400,
                      transition:"color 0.3s",
                    }}>
                      {ANIMALS.find(a=>a.id===d.id)?.name}
                    </div>
                    {/* Shadow / stage spot */}
                    <div style={{
                      width:isStarred ? 30 : 22, height:4, borderRadius:"50%",
                      background: isStarred && singing ? color : "rgba(255,255,255,0.08)",
                      marginTop:-2, transition:"all 0.3s",
                    }}/>
                  </div>
                );
              })}
            </div>

            {/* Disco floor line */}
            {singing && (
              <div style={{ display:"flex", gap:3, justifyContent:"center", marginTop:8 }}>
                {Array.from({length:12}).map((_,i)=>(
                  <div key={i} style={{
                    width:14, height:4, borderRadius:2,
                    background:["#fbbf24","#f97316","#ec4899","#a78bfa","#22c55e","#06b6d4"][i%6],
                    opacity:0.6,
                    animation:`discoFloor ${0.3+(i*0.07)%0.5}s ${i*0.05}s ease-in-out infinite alternate`,
                  }}/>
                ))}
              </div>
            )}
          </div>

          {/* Why this song */}
          <div style={{ background:"rgba(255,255,255,0.04)", borderRadius:12, padding:"12px 14px", marginBottom:14 }}>
            <div style={{ fontSize:11, fontWeight:700, color, letterSpacing:"0.15em", textTransform:"uppercase", marginBottom:6 }}>
              Why this song works
            </div>
            <div style={{ fontSize:13, color:"#94a3b8", lineHeight:1.7 }}>{why}</div>
          </div>

          {/* Lyrics */}
          <div style={{ background:`${color}10`, border:`1px solid ${color}33`, borderRadius:14, padding:"14px 16px" }}>
            <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:10 }}>
              <div style={{ fontSize:11, fontWeight:700, color, letterSpacing:"0.15em", textTransform:"uppercase" }}>
                🎵 Lyrics
              </div>
              {singing && (
                <div style={{ display:"flex", gap:3, alignItems:"center" }}>
                  {[0,1,2,3,4].map(i=>(
                    <div key={i} style={{ width:3, borderRadius:3, background:color, animation:`lyricsBar ${0.4+i*0.12}s ${i*0.1}s ease-in-out infinite alternate` }}/>
                  ))}
                </div>
              )}
            </div>
            <pre style={{ margin:0, fontSize:14, lineHeight:2, color:"#e2e8f0", fontFamily:"'Georgia',serif", whiteSpace:"pre-wrap", fontWeight:500 }}>
              {formattedLyrics}
            </pre>
          </div>

          <div style={{ textAlign:"center", marginTop:10, fontSize:11, color:"#475569" }}>
            Tap 🎵 Sing! — all the animals dance while your friend sings!
          </div>
        </div>
      )}

      <style>{`
        /* Individual dance animations */
        @keyframes danceBear    { 0%,100%{transform:translateY(0) rotate(-8deg) scale(1)}   25%{transform:translateY(-16px) rotate(8deg) scale(1.1)}  50%{transform:translateY(-8px) rotate(-4deg) scale(0.95)} 75%{transform:translateY(-20px) rotate(10deg) scale(1.12)} }
        @keyframes danceKoala   { 0%,100%{transform:translateY(0) rotate(5deg)}              33%{transform:translateY(-12px) rotate(-5deg)}             66%{transform:translateY(-6px) rotate(8deg)} }
        @keyframes danceDino    { 0%,100%{transform:translateY(0) scaleX(1) rotate(-5deg)}   20%{transform:translateY(-22px) scaleX(1.1) rotate(5deg)}  40%{transform:translateY(-10px) scaleX(0.9) rotate(-8deg)} 60%{transform:translateY(-18px) scaleX(1.05) rotate(6deg)} 80%{transform:translateY(-5px) scaleX(1) rotate(-3deg)} }
        @keyframes danceBunny   { 0%,100%{transform:translateY(0) rotate(0deg)}              25%{transform:translateY(-24px) rotate(-6deg) scale(1.15)} 50%{transform:translateY(-4px) rotate(4deg)}  75%{transform:translateY(-20px) rotate(-8deg) scale(1.1)} }
        @keyframes danceLion    { 0%,100%{transform:translateY(0) rotate(0deg) scale(1)}     20%{transform:translateY(-10px) rotate(-10deg) scale(1.08)} 40%{transform:translateY(-18px) rotate(8deg) scale(1.12)} 60%{transform:translateY(-8px) rotate(-5deg)} 80%{transform:translateY(-14px) rotate(7deg) scale(1.06)} }
        @keyframes danceAxolotl { 0%,100%{transform:translateY(0) rotate(0deg) scale(1)}     15%{transform:translateY(-8px) rotate(15deg) scale(1.1)}  30%{transform:translateY(-18px) rotate(-12deg) scale(0.95)} 50%{transform:translateY(-6px) rotate(18deg) scale(1.15)} 70%{transform:translateY(-20px) rotate(-15deg) scale(1.05)} 85%{transform:translateY(-10px) rotate(10deg)} }
        /* Stage extras */
        @keyframes noteFly      { 0%{transform:translateY(90px) rotate(0deg);opacity:0} 40%{opacity:1} 100%{transform:translateY(-20px) rotate(360deg);opacity:0} }
        @keyframes discoFloor   { from{opacity:0.3;transform:scaleY(0.6)} to{opacity:0.9;transform:scaleY(1.4)} }
        @keyframes singPulse    { 0%,100%{box-shadow:0 0 12px rgba(239,68,68,0.5)} 50%{box-shadow:0 0 30px rgba(239,68,68,0.9)} }
        @keyframes crownBounce  { from{transform:translateY(0) rotate(-10deg)} to{transform:translateY(-4px) rotate(10deg)} }
        @keyframes lyricsBar    { from{height:4px;opacity:0.5} to{height:20px;opacity:1} }
      `}</style>
    </div>
  );
}

function Toolkit({ age, animal }) {
  const [section, setSection] = useState("tips");
  const data = TOOLKIT[age.yr] || { tips:[], games:[], listen:[] };
  const { color } = age;
  const hasSongs = [1, 2, 3].includes(age.yr) && data.songs?.length > 0;

  const sections = [
    { id:"tips",   label:"🧠 Understand",    items:data.tips },
    { id:"games",  label:"🎯 Play Together",  items:data.games },
    { id:"listen", label:"🗣️ Get Them to Listen", items:data.listen },
    ...(hasSongs ? [{ id:"songs", label:"🎵 Sing Together!", items:data.songs }] : []),
  ];
  const current = sections.find(s => s.id === section);

  return (
    <div style={{ padding:"16px 14px 40px" }}>
      <div style={{ display:"flex", gap:6, marginBottom:18, flexWrap:"wrap" }}>
        {sections.map(s => (
          <button key={s.id} onClick={() => setSection(s.id)} style={{
            background: section === s.id
              ? s.id === "songs" ? `linear-gradient(135deg,${color},${color}bb)` : `${color}22`
              : "rgba(255,255,255,0.04)",
            border:`1.5px solid ${section === s.id ? color : "rgba(255,255,255,0.08)"}`,
            borderRadius:100, padding:"7px 14px", fontSize:12,
            fontWeight: section === s.id ? 700 : 400,
            color: section === s.id ? (s.id === "songs" ? "white" : color) : "#64748b",
            cursor:"pointer", fontFamily:"inherit", transition:"all 0.18s", whiteSpace:"nowrap",
            boxShadow: section === s.id && s.id === "songs" ? `0 0 18px ${color}55` : "none",
          }}>{s.label}</button>
        ))}
      </div>

      {/* Section heading */}
      <div style={{ fontSize:11, letterSpacing:"0.18em", textTransform:"uppercase", color:"#475569", marginBottom:12 }}>
        {section === "tips"   && `Understanding your ${age.yr}-year-old's world`}
        {section === "games"  && `Fun ways to play & connect with your ${age.yr}-year-old`}
        {section === "listen" && `How to get your ${age.yr}-year-old to actually listen`}
        {section === "songs"  && `Songs to sing together with your ${age.yr}-year-old`}
      </div>

      {/* Songs banner */}
      {section === "songs" && (
        <div style={{
          background:`linear-gradient(135deg,${color}18,${color}08)`,
          border:`1px solid ${color}33`, borderRadius:16, padding:"12px 16px", marginBottom:16,
          display:"flex", alignItems:"center", gap:12,
        }}>
          <span style={{ fontSize:28 }}>🎤</span>
          <div>
            <div style={{ fontSize:13, fontWeight:700, color, marginBottom:2 }}>
              Let {animal?.name || "your animal friend"} sing to your little one!
            </div>
            <div style={{ fontSize:12, color:"rgba(255,255,255,0.4)", lineHeight:1.5 }}>
              Tap 🎵 Sing! on any song and your animal friend will sing it out loud — lyrics shown so you can join in!
            </div>
          </div>
        </div>
      )}

      {/* Cards */}
      {section === "songs"
        ? current?.items?.map((item, i) => <SongCard key={i} {...item} color={color} animal={animal} index={i}/>)
        : current?.items?.map((item, i) => <ToolkitCard key={i} {...item} color={color} index={i}/>)
      }

      <style>{`@keyframes cardIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}`}</style>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────
// COACH
// ─────────────────────────────────────────────────────────────────
function Coach({ age, animal }) {
  const [text, setText]       = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [micPhase, setMicPhase] = useState("idle");
  const [micError, setMicError] = useState("");
  const [speaking, setSpeaking] = useState(false);
  const [blinking, setBlinking] = useState(false);
  const [barLevels, setBarLevels] = useState(Array(10).fill(0.1));
  const [micSec, setMicSec]   = useState(0);

  const streamRef    = useRef(null);
  const analyserRef  = useRef(null);
  const animRef      = useRef(null);
  const timerRef     = useRef(null);
  const srRef        = useRef(null);
  const mediaRecRef  = useRef(null);
  const chunksRef    = useRef([]);
  const transcriptRef = useRef("");
  const blinkRef     = useRef(null);
  const chatEndRef   = useRef(null);
  const animalRef    = useRef(animal);
  const ageRef       = useRef(age);

  // Keep refs fresh so async callbacks always see latest values
  useEffect(() => { animalRef.current = animal; }, [animal]);
  useEffect(() => { ageRef.current = age; }, [age]);

  // Blink loop
  useEffect(() => {
    const doBlink = () => {
      setBlinking(true);
      setTimeout(() => setBlinking(false), 160);
      blinkRef.current = setTimeout(doBlink, 2200 + Math.random() * 3000);
    };
    blinkRef.current = setTimeout(doBlink, 1200);
    return () => clearTimeout(blinkRef.current);
  }, []);

  useEffect(() => { chatEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, loading]);

  useEffect(() => () => {
    clearInterval(timerRef.current);
    cancelAnimationFrame(animRef.current);
    clearTimeout(blinkRef.current);
    streamRef.current?.getTracks().forEach(t => t.stop());
    try { srRef.current?.stop(); } catch (_) {}
    window.speechSynthesis?.cancel();
  }, []);

  const trackLevels = useCallback(() => {
    if (!analyserRef.current) return;
    const buf = new Uint8Array(analyserRef.current.frequencyBinCount);
    analyserRef.current.getByteFrequencyData(buf);
    const chunk = Math.floor(buf.length / 10);
    setBarLevels(Array.from({ length: 10 }, (_, i) => {
      const sl = buf.slice(i * chunk, (i + 1) * chunk);
      return Math.min(1, sl.reduce((a, b) => a + b, 0) / sl.length / 75);
    }));
    animRef.current = requestAnimationFrame(trackLevels);
  }, []);

  const trial = useTrialContext();
  const sendText = async (override) => {
    const content = (override !== undefined ? override : text).trim();
    if (!content) return;
    // Check trial limit before sending
    if (trial && !trial.consume("aiMessages")) return;
    setText("");
    const a = animalRef.current;
    const ag = ageRef.current;
    const sys = `You are ${a.name} the ${a.species}, a ${a.personality} friend who is also an expert parenting coach for ${ag.yr}-year-olds (${ag.theme}). Stay in character as ${a.name} while giving genuinely expert advice. Validate the parent's feelings first. Explain what's developmentally normal. Give 3–4 specific actionable steps. Give 1–2 longer-term strategies. End with encouragement in ${a.name}'s voice. Keep it warm, conversational, and never preachy.`;
    const newMsgs = [...messages, { role: "user", content }];
    setMessages(newMsgs);
    setLoading(true);
    try {
      const reply = await askClaude(sys, newMsgs);
      setMessages(prev => [...prev, { role: "assistant", content: reply }]);
      setSpeaking(true);
      speakAs(animalRef.current.id, reply, () => setSpeaking(false));
    } catch {
      setMessages(prev => [...prev, { role: "assistant", content: "Something went wrong — please try again." }]);
    }
    setLoading(false);
  };

  const startMic = async () => {
    setMicError("");
    transcriptRef.current = "";
    chunksRef.current = [];
    setMicSec(0);

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
      streamRef.current = stream;

      // Audio visualiser
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const src = ctx.createMediaStreamSource(stream);
      const an  = ctx.createAnalyser(); an.fftSize = 128;
      src.connect(an); analyserRef.current = an;
      trackLevels();

      // Try Web Speech API first (works in Chrome on desktop/Android)
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (SR) {
        try {
          const sr = new SR();
          sr.continuous = true; sr.interimResults = true; sr.lang = "en-US";
          sr.onresult = e => {
            let t = "";
            for (let i = 0; i < e.results.length; i++) t += e.results[i][0].transcript + " ";
            transcriptRef.current = t.trim();
          };
          sr.onerror = (ev) => {
            // Only clear ref — MediaRecorder will still capture audio
            console.log("SR error:", ev.error);
          };
          sr.start();
          srRef.current = sr;
        } catch (_) {}
      }

      // Always record audio as backup for transcription
      const mime = ["audio/webm;codecs=opus","audio/webm","audio/ogg;codecs=opus","audio/ogg","audio/mp4"]
        .find(m => { try { return MediaRecorder.isTypeSupported(m); } catch(_){ return false; } }) || "";
      const mr = new MediaRecorder(stream, mime ? { mimeType: mime } : {});
      mr.ondataavailable = e => { if (e.data && e.data.size > 0) chunksRef.current.push(e.data); };
      mr.start(200);
      mediaRecRef.current = mr;

      setMicPhase("recording");
      timerRef.current = setInterval(() => setMicSec(s => s + 1), 1000);
    } catch (e) {
      if (e.name === "NotAllowedError" || e.name === "PermissionDeniedError") {
        setMicError("Microphone permission denied. Tap your browser's address bar, allow mic, then try again.");
      } else if (e.name === "NotFoundError") {
        setMicError("No microphone found on this device.");
      } else {
        setMicError("Couldn't open mic: " + e.message + ". Try typing instead.");
      }
    }
  };

  const stopMic = () => {
    clearInterval(timerRef.current);
    cancelAnimationFrame(animRef.current);
    setBarLevels(Array(10).fill(0.1));
    setMicPhase("processing");

    // Stop speech recognition
    try { srRef.current?.stop(); } catch (_) {}

    // Stop MediaRecorder — gather chunks then transcribe
    const mr = mediaRecRef.current;
    if (mr && mr.state !== "inactive") {
      mr.onstop = async () => {
        streamRef.current?.getTracks().forEach(t => t.stop());
        const srText = transcriptRef.current.trim();

        // If Web Speech already got us text — use it directly
        if (srText && srText.length > 2) {
          setMicPhase("idle");
          sendText(srText);
          return;
        }

        // Otherwise transcribe audio blob via Claude
        try {
          const blob = new Blob(chunksRef.current, { type: mr.mimeType || "audio/webm" });
          if (blob.size < 500) {
            setMicPhase("idle");
            setMicError("Recording too short — hold the button while you speak, then release.");
            return;
          }
          const b64 = await new Promise((res, rej) => {
            const reader = new FileReader();
            reader.onload = () => res(reader.result.split(",")[1]);
            reader.onerror = rej;
            reader.readAsDataURL(blob);
          });
          const mimeType = mr.mimeType || "audio/webm";

          const resp = await fetch("https://api.anthropic.com/v1/messages", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              model: "claude-sonnet-4-20250514",
              max_tokens: 300,
              messages: [{
                role: "user",
                content: [
                  { type: "text", text: "Please transcribe this audio recording exactly as spoken. Return only the transcribed words, nothing else." },
                  { type: "document", source: { type: "base64", media_type: mimeType, data: b64 } },
                ]
              }]
            })
          });
          const data = await resp.json();
          const transcribed = data.content?.find(b => b.type === "text")?.text?.trim() || "";
          if (transcribed && transcribed.length > 1) {
            setMicPhase("idle");
            sendText(transcribed);
          } else {
            setMicPhase("idle");
            setMicError("Couldn't make out what was said — please try again or type your question.");
          }
        } catch (err) {
          setMicPhase("idle");
          setMicError("Transcription failed — please type your question instead.");
        }
      };
      mr.stop();
    } else {
      streamRef.current?.getTracks().forEach(t => t.stop());
      const srText = transcriptRef.current.trim();
      if (srText) {
        setMicPhase("idle");
        sendText(srText);
      } else {
        setMicPhase("idle");
        setMicError("Nothing recorded — hold the mic button while speaking.");
      }
    }
  };

  const ac = animal.color;
  const starters = STARTERS[age.yr] || ["Need parenting advice", "What's normal?", "My child is struggling"];

  return (
    <div style={{ display:"flex", flexDirection:"column", height:"100%" }}>

      {/* Animal display */}
      <div style={{ display:"flex", flexDirection:"column", alignItems:"center", padding:"12px 16px 6px", background:`radial-gradient(ellipse at 50% 0%, ${ac}20 0%, transparent 70%)` }}>
        <div style={{ animation: speaking ? "aTalk 0.5s ease-in-out infinite" : "aFloat 4s ease-in-out infinite" }}>
          <AnimalSVG id={animal.id} color={ac} speaking={speaking} blinking={blinking} size={80}/>
        </div>
        <div style={{ fontSize:11, color:`${ac}88`, marginTop:2 }}>
          {speaking
            ? `🔊 ${animal.name} is speaking…`
            : messages.length === 0
            ? `Hi! I'm ${animal.name} the ${animal.species}! Tell me about your ${age.yr}-year-old 🌟`
            : `${animal.name} the ${animal.species}`}
        </div>
        {speaking && (
          <button onClick={() => { window.speechSynthesis?.cancel(); setSpeaking(false); }} style={{ marginTop:4, background:"rgba(255,255,255,0.07)", border:"1px solid rgba(255,255,255,0.1)", borderRadius:100, padding:"3px 12px", fontSize:10, color:"#94a3b8", cursor:"pointer", fontFamily:"inherit" }}>
            ⏹ Stop
          </button>
        )}
      </div>

      {/* Messages */}
      <div style={{ flex:1, overflowY:"auto", padding:"8px 14px 10px" }}>
        {messages.length === 0 && (
          <div style={{ marginBottom:14 }}>
            <div style={{ fontSize:11, color:"rgba(255,255,255,0.2)", textAlign:"center", marginBottom:8, letterSpacing:"0.1em" }}>
              Common concerns
            </div>
            <div style={{ display:"flex", flexWrap:"wrap", gap:6, justifyContent:"center" }}>
              {starters.map((p, i) => (
                <button key={i} onClick={() => sendText(p)} style={{ background:`${ac}14`, border:`1px solid ${ac}44`, borderRadius:100, padding:"6px 13px", fontSize:12, color:`${ac}cc`, cursor:"pointer", fontFamily:"inherit" }}>{p}</button>
              ))}
            </div>
          </div>
        )}

        {messages.map((m, i) => (
          <div key={i} style={{ display:"flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start", marginBottom:11 }}>
            {m.role === "assistant" && (
              <div style={{ width:24, height:24, borderRadius:"50%", background:`linear-gradient(135deg,${ac},${ac}88)`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:12, marginRight:7, flexShrink:0, marginTop:2 }}>
                {animal.emoji}
              </div>
            )}
            <div style={{
              maxWidth:"80%",
              background: m.role === "user" ? `linear-gradient(135deg,${ac}33,${ac}55)` : "rgba(255,255,255,0.055)",
              border:`1px solid ${m.role === "user" ? ac + "55" : "rgba(255,255,255,0.08)"}`,
              borderRadius: m.role === "user" ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
              padding:"11px 14px", fontSize:14, lineHeight:1.7,
              color: m.role === "user" ? "#f1f5f9" : "#cbd5e1",
              whiteSpace:"pre-wrap",
            }}>
              {m.content}
            </div>
          </div>
        ))}

        {loading && (
          <div style={{ display:"flex", alignItems:"center", gap:7, marginBottom:11 }}>
            <div style={{ width:24, height:24, borderRadius:"50%", background:`linear-gradient(135deg,${ac},${ac}88)`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:12 }}>
              {animal.emoji}
            </div>
            <div style={{ background:"rgba(255,255,255,0.06)", border:"1px solid rgba(255,255,255,0.08)", borderRadius:"18px 18px 18px 4px", padding:"12px 14px", display:"flex", gap:5 }}>
              {[0,1,2].map(i => (
                <div key={i} style={{ width:7, height:7, borderRadius:"50%", background:ac, opacity:0.6, animation:`bdot 1.2s ${i*0.2}s infinite` }}/>
              ))}
            </div>
          </div>
        )}
        <div ref={chatEndRef}/>
      </div>

      {/* Input bar */}
      <div style={{ background:"rgba(10,10,20,0.97)", borderTop:`1px solid ${ac}22`, padding:"10px 12px 14px" }}>
        {micError && <div style={{ fontSize:11, color:"#fca5a5", marginBottom:6, textAlign:"center" }}>⚠️ {micError}</div>}
        {micPhase === "recording" && (
          <div style={{ marginBottom:8 }}>
            <div style={{ display:"flex", justifyContent:"center", alignItems:"center", gap:3, height:24, marginBottom:4 }}>
              {barLevels.map((l, i) => (
                <div key={i} style={{ width:3, borderRadius:3, background:ac, height:`${Math.max(4,l*24)}px`, opacity:0.5+l*0.5, transition:"height 0.07s" }}/>
              ))}
            </div>
            <div style={{ textAlign:"center", fontSize:11, color:"#64748b" }}>
              🎙️ {String(Math.floor(micSec/60)).padStart(2,"0")}:{String(micSec%60).padStart(2,"0")}
            </div>
          </div>
        )}
        {micPhase === "processing" && (
          <div style={{ textAlign:"center", fontSize:12, color:"#64748b", marginBottom:6 }}>Processing…</div>
        )}
        <div style={{ display:"flex", gap:7, alignItems:"flex-end" }}>
          <button
            onClick={micPhase === "idle" ? startMic : stopMic}
            disabled={micPhase === "processing" || loading}
            style={{
              width:42, height:42, borderRadius:"50%", flexShrink:0,
              background: micPhase === "recording" ? "linear-gradient(135deg,#EF4444,#DC2626)" : `linear-gradient(135deg,${ac},${ac}bb)`,
              border:"none",
              cursor: micPhase === "processing" || loading ? "not-allowed" : "pointer",
              fontSize:17, display:"flex", alignItems:"center", justifyContent:"center",
              boxShadow: micPhase === "recording" ? "0 0 18px rgba(239,68,68,0.5)" : `0 0 14px ${ac}44`,
              transition:"all 0.2s",
              animation: micPhase === "recording" ? "micPulse 1.5s ease-in-out infinite" : "none",
            }}>
            {micPhase === "recording" ? "⏹" : "🎙️"}
          </button>
          <textarea
            value={text}
            onChange={e => setText(e.target.value)}
            onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendText(); } }}
            placeholder={`What's going on with your ${age.yr}-year-old?`}
            disabled={micPhase === "recording" || loading}
            rows={2}
            style={{ flex:1, background:"rgba(255,255,255,0.06)", border:`1px solid ${ac}33`, borderRadius:12, padding:"10px 13px", fontSize:13, color:"#f1f5f9", fontFamily:"inherit", resize:"none", outline:"none", lineHeight:1.55, opacity: micPhase === "recording" ? 0.4 : 1 }}
          />
          <button
            onClick={() => sendText()}
            disabled={!text.trim() || loading || micPhase !== "idle"}
            style={{
              width:42, height:42, borderRadius:"50%", flexShrink:0,
              background: text.trim() && !loading && micPhase === "idle" ? `linear-gradient(135deg,${ac},${ac}bb)` : "rgba(255,255,255,0.06)",
              border:"none",
              cursor: text.trim() && !loading && micPhase === "idle" ? "pointer" : "not-allowed",
              fontSize:17, display:"flex", alignItems:"center", justifyContent:"center",
              color:"white", transition:"all 0.2s",
            }}>↑</button>
        </div>
        <div style={{ textAlign:"center", fontSize:10, color:"#1e293b", marginTop:6 }}>
          Tap 🎙️ to speak · Enter or ↑ to send
        </div>
      </div>

      <style>{`
        @keyframes aTalk   { 0%,100%{transform:scaleY(1)} 50%{transform:scaleY(1.03)} }
        @keyframes bdot    { 0%,60%,100%{transform:translateY(0);opacity:.3} 30%{transform:translateY(-5px);opacity:1} }
        @keyframes micPulse{ 0%,100%{box-shadow:0 0 18px rgba(239,68,68,0.5)} 50%{box-shadow:0 0 32px rgba(239,68,68,0.9)} }
      `}</style>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────
// KIDS TALK SCREEN
// ─────────────────────────────────────────────────────────────────
// ── AI ILLUSTRATED ANIMAL ART ─────────────────────────────────────
const ANIMAL_ART = {
  bear: ({ speaking, size=180 }) => {
    const s = size;
    return (
      <svg viewBox="0 0 200 220" width={s} height={s} style={{overflow:"visible",filter:"drop-shadow(0 12px 32px #f9731688)"}}>
        <ellipse cx="100" cy="212" rx="60" ry="11" fill="#f97316" opacity="0.3"/>
        <ellipse cx="100" cy="160" rx="55" ry="50" fill="#d97706"/>
        <ellipse cx="100" cy="158" rx="38" ry="34" fill="#fbbf24"/>
        <ellipse cx="100" cy="162" rx="20" ry="14" fill="#fde68a" opacity="0.6"/>
        <ellipse cx="47" cy="155" rx="18" ry="12" fill="#d97706" transform="rotate(-30 47 155)"/>
        <ellipse cx="153" cy="155" rx="18" ry="12" fill="#d97706" transform="rotate(30 153 155)"/>
        <ellipse cx="35" cy="168" rx="12" ry="9" fill="#92400e"/>
        <ellipse cx="165" cy="168" rx="12" ry="9" fill="#92400e"/>
        <circle cx="31" cy="174" r="2.5" fill="#78350f"/>
        <circle cx="35" cy="174" r="2.5" fill="#78350f"/>
        <circle cx="39" cy="174" r="2.5" fill="#78350f"/>
        <circle cx="161" cy="174" r="2.5" fill="#78350f"/>
        <circle cx="165" cy="174" r="2.5" fill="#78350f"/>
        <circle cx="169" cy="174" r="2.5" fill="#78350f"/>
        <ellipse cx="75" cy="200" rx="18" ry="14" fill="#d97706"/>
        <ellipse cx="125" cy="200" rx="18" ry="14" fill="#d97706"/>
        <ellipse cx="73" cy="210" rx="16" ry="8" fill="#92400e"/>
        <ellipse cx="127" cy="210" rx="16" ry="8" fill="#92400e"/>
        <ellipse cx="100" cy="115" rx="30" ry="20" fill="#d97706"/>
        <ellipse cx="100" cy="88" rx="52" ry="48" fill="#fbbf24"/>
        <circle cx="55" cy="48" r="22" fill="#d97706"/>
        <circle cx="145" cy="48" r="22" fill="#d97706"/>
        <circle cx="55" cy="48" r="13" fill="#f97316"/>
        <circle cx="145" cy="48" r="13" fill="#f97316"/>
        <circle cx="55" cy="48" r="6" fill="#fbbf24"/>
        <circle cx="145" cy="48" r="6" fill="#fbbf24"/>
        <ellipse cx="68" cy="100" rx="16" ry="11" fill="#fde68a"/>
        <ellipse cx="132" cy="100" rx="16" ry="11" fill="#fde68a"/>
        <ellipse cx="68" cy="103" rx="10" ry="7" fill="#fca5a5" opacity="0.5"/>
        <ellipse cx="132" cy="103" rx="10" ry="7" fill="#fca5a5" opacity="0.5"/>
        <ellipse cx="78" cy="82" rx="13" ry="14" fill="white"/>
        <ellipse cx="122" cy="82" rx="13" ry="14" fill="white"/>
        <circle cx="80" cy="84" r="9" fill="#1c1917"/>
        <circle cx="124" cy="84" r="9" fill="#1c1917"/>
        <circle cx="76" cy="80" r="4" fill="#f97316"/>
        <circle cx="120" cy="80" r="4" fill="#f97316"/>
        <circle cx="84" cy="79" r="3.5" fill="white"/>
        <circle cx="128" cy="79" r="3.5" fill="white"/>
        <path d="M68 68 Q78 62 88 68" stroke="#92400e" strokeWidth="3" fill="none" strokeLinecap="round"/>
        <path d="M112 68 Q122 62 132 68" stroke="#92400e" strokeWidth="3" fill="none" strokeLinecap="round"/>
        <ellipse cx="100" cy="103" rx="10" ry="7" fill="#92400e"/>
        <ellipse cx="97" cy="101" rx="3.5" ry="2.5" fill="#d97706" opacity="0.5"/>
        {speaking
          ? <g><ellipse cx="100" cy="116" rx="14" ry="10" fill="#1c1917"/>
              <ellipse cx="100" cy="116" rx="10" ry="6" fill="#dc2626"/>
              <path d="M90 112 Q100 110 110 112" stroke="white" strokeWidth="2.5" fill="none"/>
            </g>
          : <path d="M87 112 Q100 122 113 112" stroke="#92400e" strokeWidth="3.5" fill="none" strokeLinecap="round"/>
        }
        <rect x="148" y="148" width="22" height="20" rx="4" fill="#f59e0b"/>
        <rect x="146" y="144" width="26" height="8" rx="3" fill="#d97706"/>
        <text x="159" y="162" textAnchor="middle" fontSize="10" fill="white" fontWeight="bold">🍯</text>
        <g><line x1="20" y1="24" x2="20" y2="36" stroke="#fbbf24" strokeWidth="2"/><line x1="14" y1="30" x2="26" y2="30" stroke="#fbbf24" strokeWidth="2"/></g>
        <g><line x1="175" y1="34" x2="175" y2="46" stroke="#fbbf24" strokeWidth="2"/><line x1="169" y1="40" x2="181" y2="40" stroke="#fbbf24" strokeWidth="2"/></g>
        <g><line x1="15" y1="140" x2="15" y2="152" stroke="#fbbf24" strokeWidth="2"/><line x1="9" y1="146" x2="21" y2="146" stroke="#fbbf24" strokeWidth="2"/></g>
        <g><line x1="180" y1="128" x2="180" y2="140" stroke="#fbbf24" strokeWidth="2"/><line x1="174" y1="134" x2="186" y2="134" stroke="#fbbf24" strokeWidth="2"/></g>
      </svg>
    );
  },
  koala: ({ speaking, size=180 }) => (
    <svg viewBox="0 0 200 220" width={size} height={size} style={{overflow:"visible",filter:"drop-shadow(0 12px 32px #94a3b888)"}}>
      <ellipse cx="100" cy="212" rx="58" ry="11" fill="#94a3b8" opacity="0.3"/>
      <ellipse cx="100" cy="158" rx="52" ry="48" fill="#94a3b8"/>
      <ellipse cx="100" cy="155" rx="35" ry="30" fill="#e2e8f0"/>
      <ellipse cx="50" cy="152" rx="16" ry="11" fill="#64748b" transform="rotate(-25 50 152)"/>
      <ellipse cx="150" cy="152" rx="16" ry="11" fill="#64748b" transform="rotate(25 150 152)"/>
      <ellipse cx="38" cy="163" rx="11" ry="8" fill="#475569"/>
      <ellipse cx="162" cy="163" rx="11" ry="8" fill="#475569"/>
      <ellipse cx="76" cy="197" rx="17" ry="13" fill="#64748b"/>
      <ellipse cx="124" cy="197" rx="17" ry="13" fill="#64748b"/>
      <ellipse cx="100" cy="88" rx="50" ry="46" fill="#cbd5e1"/>
      <ellipse cx="50" cy="50" rx="28" ry="26" fill="#64748b"/>
      <ellipse cx="150" cy="50" rx="28" ry="26" fill="#64748b"/>
      <ellipse cx="50" cy="50" rx="19" ry="17" fill="#94a3b8"/>
      <ellipse cx="150" cy="50" rx="19" ry="17" fill="#94a3b8"/>
      <ellipse cx="50" cy="50" rx="10" ry="9" fill="#e2e8f0"/>
      <ellipse cx="150" cy="50" rx="10" ry="9" fill="#e2e8f0"/>
      <ellipse cx="70" cy="98" rx="10" ry="7" fill="#f9a8d4" opacity="0.4"/>
      <ellipse cx="130" cy="98" rx="10" ry="7" fill="#f9a8d4" opacity="0.4"/>
      <ellipse cx="78" cy="82" rx="14" ry="15" fill="white"/>
      <ellipse cx="122" cy="82" rx="14" ry="15" fill="white"/>
      <circle cx="80" cy="85" r="10" fill="#1e293b"/>
      <circle cx="124" cy="85" r="10" fill="#1e293b"/>
      <circle cx="76" cy="81" r="5" fill="#38bdf8"/>
      <circle cx="120" cy="81" r="5" fill="#38bdf8"/>
      <circle cx="85" cy="80" r="3.5" fill="white"/>
      <circle cx="129" cy="80" r="3.5" fill="white"/>
      <path d="M64 78 Q78 72 92 78" stroke="#334155" strokeWidth="3" fill="none"/>
      <path d="M108 78 Q122 72 136 78" stroke="#334155" strokeWidth="3" fill="none"/>
      <ellipse cx="100" cy="101" rx="14" ry="10" fill="#1e293b"/>
      <ellipse cx="96" cy="98" rx="5" ry="3.5" fill="#475569" opacity="0.6"/>
      {speaking
        ? <g><ellipse cx="100" cy="116" rx="13" ry="9" fill="#1e293b"/><ellipse cx="100" cy="117" rx="9" ry="6" fill="#dc2626"/></g>
        : <path d="M88 113 Q100 121 112 113" stroke="#334155" strokeWidth="3" fill="none" strokeLinecap="round"/>
      }
      <line x1="160" y1="200" x2="172" y2="140" stroke="#4ade80" strokeWidth="4"/>
      <ellipse cx="148" cy="155" rx="10" ry="6" fill="#22c55e" transform="rotate(-30 148 155)"/>
      <ellipse cx="162" cy="140" rx="10" ry="6" fill="#22c55e" transform="rotate(-10 162 140)"/>
      <ellipse cx="155" cy="125" rx="10" ry="6" fill="#22c55e" transform="rotate(10 155 125)"/>
    </svg>
  ),
  dino: ({ speaking, size=180 }) => (
    <svg viewBox="0 0 200 230" width={size} height={size} style={{overflow:"visible",filter:"drop-shadow(0 12px 32px #22c55e88)"}}>
      <ellipse cx="100" cy="222" rx="62" ry="12" fill="#22c55e" opacity="0.3"/>
      <ellipse cx="155" cy="195" rx="30" ry="12" fill="#16a34a" transform="rotate(25 155 195)"/>
      <ellipse cx="178" cy="212" rx="16" ry="8" fill="#15803d" transform="rotate(30 178 212)"/>
      <ellipse cx="95" cy="160" rx="58" ry="52" fill="#4ade80"/>
      <ellipse cx="90" cy="157" rx="38" ry="35" fill="#86efac"/>
      <ellipse cx="70" cy="145" rx="14" ry="10" fill="#22c55e" opacity="0.6"/>
      <ellipse cx="115" cy="170" rx="12" ry="9" fill="#22c55e" opacity="0.6"/>
      <ellipse cx="88" cy="178" rx="10" ry="8" fill="#22c55e" opacity="0.6"/>
      <ellipse cx="42" cy="148" rx="16" ry="10" fill="#16a34a" transform="rotate(-40 42 148)"/>
      <ellipse cx="155" cy="148" rx="16" ry="10" fill="#16a34a" transform="rotate(40 155 148)"/>
      <ellipse cx="75" cy="203" rx="20" ry="15" fill="#16a34a"/>
      <ellipse cx="118" cy="203" rx="20" ry="15" fill="#16a34a"/>
      <ellipse cx="72" cy="216" rx="18" ry="9" fill="#14532d"/>
      <ellipse cx="121" cy="216" rx="18" ry="9" fill="#14532d"/>
      <ellipse cx="96" cy="113" rx="28" ry="22" fill="#4ade80"/>
      <polygon points="60,58,68,80,52,80" fill="#f97316" opacity="0.9"/>
      <polygon points="75,55,83,77,67,77" fill="#f97316" opacity="0.9"/>
      <polygon points="90,52,98,74,82,74" fill="#f97316" opacity="0.9"/>
      <polygon points="105,55,113,77,97,77" fill="#f97316" opacity="0.9"/>
      <polygon points="120,58,128,80,112,80" fill="#f97316" opacity="0.9"/>
      <ellipse cx="98" cy="78" rx="50" ry="44" fill="#4ade80"/>
      <ellipse cx="98" cy="95" rx="32" ry="20" fill="#16a34a"/>
      <ellipse cx="98" cy="90" rx="26" ry="14" fill="#4ade80"/>
      <circle cx="88" cy="88" r="4" fill="#14532d"/>
      <circle cx="108" cy="88" r="4" fill="#14532d"/>
      <ellipse cx="75" cy="68" rx="15" ry="16" fill="white"/>
      <ellipse cx="121" cy="68" rx="15" ry="16" fill="white"/>
      <circle cx="77" cy="70" r="10" fill="#1a3a00"/>
      <circle cx="123" cy="70" r="10" fill="#1a3a00"/>
      <circle cx="73" cy="66" r="5" fill="#f97316"/>
      <circle cx="119" cy="66" r="5" fill="#f97316"/>
      <circle cx="81" cy="65" r="3.5" fill="white"/>
      <circle cx="127" cy="65" r="3.5" fill="white"/>
      <path d="M60 56 Q75 50 90 56" stroke="#15803d" strokeWidth="4" fill="none" strokeLinecap="round"/>
      <path d="M106 56 Q121 50 136 56" stroke="#15803d" strokeWidth="4" fill="none" strokeLinecap="round"/>
      {speaking
        ? <g><ellipse cx="98" cy="105" rx="18" ry="12" fill="#1a3a00"/>
            <ellipse cx="98" cy="106" rx="13" ry="8" fill="#dc2626"/>
            <path d="M85 102 L85 108" stroke="white" strokeWidth="3" strokeLinecap="round"/>
            <path d="M98 102 L98 109" stroke="white" strokeWidth="3" strokeLinecap="round"/>
            <path d="M111 102 L111 108" stroke="white" strokeWidth="3" strokeLinecap="round"/>
          </g>
        : <path d="M82 103 Q98 113 114 103" stroke="#15803d" strokeWidth="3.5" fill="none" strokeLinecap="round"/>
      }
      <circle cx="30" cy="80" r="14" fill="#f97316"/>
      <text x="30" y="85" textAnchor="middle" fontSize="16">⭐</text>
    </svg>
  ),
  bunny: ({ speaking, size=180 }) => (
    <svg viewBox="0 0 200 240" width={size} height={size} style={{overflow:"visible",filter:"drop-shadow(0 12px 32px #ec489988)"}}>
      <ellipse cx="100" cy="232" rx="58" ry="11" fill="#ec4899" opacity="0.3"/>
      <ellipse cx="72" cy="30" rx="18" ry="40" fill="#fce7f3"/>
      <ellipse cx="128" cy="30" rx="18" ry="40" fill="#fce7f3"/>
      <ellipse cx="72" cy="30" rx="10" ry="32" fill="#fbcfe8"/>
      <ellipse cx="128" cy="30" rx="10" ry="32" fill="#fbcfe8"/>
      <ellipse cx="72" cy="30" rx="5" ry="26" fill="#f9a8d4"/>
      <ellipse cx="128" cy="30" rx="5" ry="26" fill="#f9a8d4"/>
      <ellipse cx="100" cy="168" rx="55" ry="50" fill="#fce7f3"/>
      <ellipse cx="100" cy="164" rx="36" ry="32" fill="white"/>
      <circle cx="148" cy="195" r="16" fill="white"/>
      <circle cx="148" cy="195" r="10" fill="#fce7f3"/>
      <ellipse cx="46" cy="158" rx="16" ry="11" fill="#fbcfe8" transform="rotate(-30 46 158)"/>
      <ellipse cx="154" cy="158" rx="16" ry="11" fill="#fbcfe8" transform="rotate(30 154 158)"/>
      <ellipse cx="34" cy="170" rx="12" ry="9" fill="#f9a8d4"/>
      <ellipse cx="166" cy="170" rx="12" ry="9" fill="#f9a8d4"/>
      <ellipse cx="75" cy="205" rx="20" ry="16" fill="#fbcfe8"/>
      <ellipse cx="125" cy="205" rx="20" ry="16" fill="#fbcfe8"/>
      <ellipse cx="73" cy="218" rx="18" ry="10" fill="#f9a8d4"/>
      <ellipse cx="127" cy="218" rx="18" ry="10" fill="#f9a8d4"/>
      <ellipse cx="100" cy="95" rx="52" ry="50" fill="#fce7f3"/>
      <ellipse cx="63" cy="108" rx="18" ry="13" fill="#fbcfe8"/>
      <ellipse cx="137" cy="108" rx="18" ry="13" fill="#fbcfe8"/>
      <ellipse cx="63" cy="110" rx="12" ry="9" fill="#f9a8d4" opacity="0.6"/>
      <ellipse cx="137" cy="110" rx="12" ry="9" fill="#f9a8d4" opacity="0.6"/>
      <ellipse cx="80" cy="88" rx="14" ry="15" fill="white"/>
      <ellipse cx="120" cy="88" rx="14" ry="15" fill="white"/>
      <circle cx="82" cy="90" r="10" fill="#831843"/>
      <circle cx="122" cy="90" r="10" fill="#831843"/>
      <circle cx="78" cy="86" r="5" fill="#ec4899"/>
      <circle cx="118" cy="86" r="5" fill="#ec4899"/>
      <circle cx="86" cy="85" r="3.5" fill="white"/>
      <circle cx="126" cy="85" r="3.5" fill="white"/>
      <line x1="58" y1="106" x2="88" y2="108" stroke="#f9a8d4" strokeWidth="1.5" opacity="0.8"/>
      <line x1="58" y1="111" x2="88" y2="112" stroke="#f9a8d4" strokeWidth="1.5" opacity="0.8"/>
      <line x1="58" y1="116" x2="88" y2="114" stroke="#f9a8d4" strokeWidth="1.5" opacity="0.8"/>
      <line x1="142" y1="106" x2="112" y2="108" stroke="#f9a8d4" strokeWidth="1.5" opacity="0.8"/>
      <line x1="142" y1="111" x2="112" y2="112" stroke="#f9a8d4" strokeWidth="1.5" opacity="0.8"/>
      <line x1="142" y1="116" x2="112" y2="114" stroke="#f9a8d4" strokeWidth="1.5" opacity="0.8"/>
      <ellipse cx="100" cy="107" rx="7" ry="5" fill="#ec4899"/>
      <ellipse cx="98" cy="105" rx="2.5" ry="2" fill="#fbcfe8" opacity="0.6"/>
      {speaking
        ? <g><ellipse cx="100" cy="120" rx="13" ry="9" fill="#831843"/><ellipse cx="100" cy="121" rx="9" ry="6" fill="#dc2626"/></g>
        : <path d="M87 118 Q100 128 113 118" stroke="#ec4899" strokeWidth="3.5" fill="none" strokeLinecap="round"/>
      }
      <g transform="translate(87,58)">
        <ellipse cx="-10" cy="0" rx="12" ry="8" fill="#ec4899" transform="rotate(-20 -10 0)"/>
        <ellipse cx="10" cy="0" rx="12" ry="8" fill="#ec4899" transform="rotate(20 10 0)"/>
        <circle cx="0" cy="0" r="6" fill="#f9a8d4"/>
      </g>
      <g transform="translate(155,155) rotate(-30)">
        <ellipse cx="0" cy="0" rx="6" ry="14" fill="#f97316"/>
        <line x1="-3" y1="-14" x2="-3" y2="-22" stroke="#22c55e" strokeWidth="2.5"/>
        <line x1="0" y1="-14" x2="0" y2="-22" stroke="#22c55e" strokeWidth="2.5"/>
        <line x1="3" y1="-14" x2="3" y2="-22" stroke="#22c55e" strokeWidth="2.5"/>
      </g>
    </svg>
  ),
  lion: ({ speaking, size=180 }) => {
    const maneSpikes = Array.from({ length: 16 }, (_, i) => {
      const a = (i / 16) * Math.PI * 2 - Math.PI / 2;
      return { x: 100 + 54 * Math.cos(a), y: 88 + 50 * Math.sin(a), a: (i / 16) * 360 };
    });
    return (
      <svg viewBox="0 0 200 225" width={size} height={size} style={{overflow:"visible",filter:"drop-shadow(0 12px 32px #fbbf2488)"}}>
        <ellipse cx="100" cy="217" rx="60" ry="12" fill="#fbbf24" opacity="0.35"/>
        <ellipse cx="100" cy="162" rx="55" ry="50" fill="#d97706"/>
        <ellipse cx="100" cy="158" rx="37" ry="33" fill="#fde68a"/>
        <ellipse cx="46" cy="155" rx="18" ry="12" fill="#b45309" transform="rotate(-25 46 155)"/>
        <ellipse cx="154" cy="155" rx="18" ry="12" fill="#b45309" transform="rotate(25 154 155)"/>
        <ellipse cx="34" cy="167" rx="13" ry="10" fill="#92400e"/>
        <ellipse cx="166" cy="167" rx="13" ry="10" fill="#92400e"/>
        <ellipse cx="76" cy="200" rx="20" ry="15" fill="#b45309"/>
        <ellipse cx="124" cy="200" rx="20" ry="15" fill="#b45309"/>
        <ellipse cx="74" cy="213" rx="18" ry="9" fill="#92400e"/>
        <ellipse cx="126" cy="213" rx="18" ry="9" fill="#92400e"/>
        <path d="M155 175 Q180 165 185 185 Q188 200 175 205" stroke="#b45309" strokeWidth="8" fill="none" strokeLinecap="round"/>
        <circle cx="175" cy="207" r="12" fill="#d97706"/>
        <circle cx="175" cy="207" r="7" fill="#fbbf24"/>
        {maneSpikes.map((s, i) => (
          <ellipse key={i} cx={s.x} cy={s.y} rx="18" ry="10" fill="#92400e" opacity="0.85" transform={`rotate(${s.a} ${s.x} ${s.y})`}/>
        ))}
        <circle cx="100" cy="88" r="52" fill="#b45309" opacity="0.8"/>
        <ellipse cx="100" cy="88" rx="44" ry="42" fill="#fde68a"/>
        <circle cx="60" cy="52" r="14" fill="#d97706"/>
        <circle cx="140" cy="52" r="14" fill="#d97706"/>
        <circle cx="60" cy="52" r="8" fill="#fbbf24"/>
        <circle cx="140" cy="52" r="8" fill="#fbbf24"/>
        <ellipse cx="66" cy="103" rx="14" ry="10" fill="#fef3c7"/>
        <ellipse cx="134" cy="103" rx="14" ry="10" fill="#fef3c7"/>
        <ellipse cx="82" cy="80" rx="13" ry="14" fill="white"/>
        <ellipse cx="118" cy="80" rx="13" ry="14" fill="white"/>
        <circle cx="84" cy="82" r="9" fill="#78350f"/>
        <circle cx="120" cy="82" r="9" fill="#78350f"/>
        <circle cx="80" cy="78" r="4.5" fill="#fbbf24"/>
        <circle cx="116" cy="78" r="4.5" fill="#fbbf24"/>
        <circle cx="88" cy="77" r="3.5" fill="white"/>
        <circle cx="124" cy="77" r="3.5" fill="white"/>
        <path d="M70 68 Q82 61 94 68" stroke="#78350f" strokeWidth="4" fill="none" strokeLinecap="round"/>
        <path d="M106 68 Q118 61 130 68" stroke="#78350f" strokeWidth="4" fill="none" strokeLinecap="round"/>
        <ellipse cx="100" cy="102" rx="18" ry="13" fill="#fef3c7"/>
        <ellipse cx="100" cy="96" rx="8" ry="5.5" fill="#92400e"/>
        <line x1="56" y1="100" x2="86" y2="102" stroke="#92400e" strokeWidth="1.5" opacity="0.5"/>
        <line x1="56" y1="105" x2="86" y2="105" stroke="#92400e" strokeWidth="1.5" opacity="0.5"/>
        <line x1="144" y1="100" x2="114" y2="102" stroke="#92400e" strokeWidth="1.5" opacity="0.5"/>
        <line x1="144" y1="105" x2="114" y2="105" stroke="#92400e" strokeWidth="1.5" opacity="0.5"/>
        {speaking
          ? <g><ellipse cx="100" cy="113" rx="16" ry="11" fill="#78350f"/>
              <ellipse cx="100" cy="114" rx="11" ry="7" fill="#dc2626"/>
              <path d="M88 110 L88 116" stroke="white" strokeWidth="3" strokeLinecap="round"/>
              <path d="M100 110 L100 117" stroke="white" strokeWidth="3" strokeLinecap="round"/>
              <path d="M112 110 L112 116" stroke="white" strokeWidth="3" strokeLinecap="round"/>
            </g>
          : <path d="M86 112 Q100 122 114 112" stroke="#92400e" strokeWidth="3.5" fill="none" strokeLinecap="round"/>
        }
        <polygon points="76,38 84,26 92,38 100,22 108,38 116,26 124,38" fill="#fbbf24" stroke="#d97706" strokeWidth="2"/>
        <circle cx="84" cy="26" r="4" fill="#ef4444"/>
        <circle cx="100" cy="22" r="4" fill="#ef4444"/>
        <circle cx="116" cy="26" r="4" fill="#ef4444"/>
      </svg>
    );
  },
  axolotl: ({ speaking, size=180 }) => {
    const gills = [-1, 0, 1];
    return (
      <svg viewBox="0 0 200 220" width={size} height={size} style={{overflow:"visible",filter:"drop-shadow(0 12px 32px #a78bfa88)"}}>
        <ellipse cx="100" cy="213" rx="65" ry="12" fill="#a78bfa" opacity="0.3"/>
        <ellipse cx="100" cy="200" rx="40" ry="16" fill="#c4b5fd"/>
        <ellipse cx="100" cy="210" rx="28" ry="10" fill="#a78bfa"/>
        <ellipse cx="100" cy="162" rx="58" ry="48" fill="#ddd6fe"/>
        <ellipse cx="100" cy="158" rx="40" ry="33" fill="#ede9fe"/>
        <circle cx="85" cy="152" r="4" fill="#a78bfa" opacity="0.4"/>
        <circle cx="100" cy="165" r="4" fill="#a78bfa" opacity="0.4"/>
        <circle cx="115" cy="152" r="4" fill="#a78bfa" opacity="0.4"/>
        <circle cx="92" cy="170" r="4" fill="#a78bfa" opacity="0.4"/>
        <circle cx="108" cy="170" r="4" fill="#a78bfa" opacity="0.4"/>
        <ellipse cx="46" cy="168" rx="16" ry="10" fill="#c4b5fd" transform="rotate(-40 46 168)"/>
        <ellipse cx="154" cy="168" rx="16" ry="10" fill="#c4b5fd" transform="rotate(40 154 168)"/>
        <ellipse cx="55" cy="190" rx="16" ry="10" fill="#c4b5fd" transform="rotate(-20 55 190)"/>
        <ellipse cx="145" cy="190" rx="16" ry="10" fill="#c4b5fd" transform="rotate(20 145 190)"/>
        <ellipse cx="34" cy="177" rx="10" ry="7" fill="#a78bfa"/>
        <ellipse cx="166" cy="177" rx="10" ry="7" fill="#a78bfa"/>
        {gills.map(i => (
          <g key={i}>
            <ellipse cx={28+i*5} cy={70+i*12} rx="7" ry="18" fill="#f9a8d4" opacity="0.85"
              transform={`rotate(${-25+i*10} ${28+i*5} ${70+i*12})`}/>
            <ellipse cx={172-i*5} cy={70+i*12} rx="7" ry="18" fill="#f9a8d4" opacity="0.85"
              transform={`rotate(${25-i*10} ${172-i*5} ${70+i*12})`}/>
          </g>
        ))}
        <ellipse cx="100" cy="88" rx="56" ry="42" fill="#ddd6fe"/>
        <circle cx="32" cy="50" r="5" fill="#ede9fe" opacity="0.7"/>
        <circle cx="68" cy="72" r="6" fill="#ede9fe" opacity="0.7"/>
        <circle cx="100" cy="62" r="6" fill="#ede9fe" opacity="0.7"/>
        <circle cx="128" cy="72" r="6" fill="#ede9fe" opacity="0.7"/>
        <ellipse cx="62" cy="100" rx="14" ry="9" fill="#f9a8d4" opacity="0.45"/>
        <ellipse cx="138" cy="100" rx="14" ry="9" fill="#f9a8d4" opacity="0.45"/>
        <ellipse cx="76" cy="82" rx="18" ry="19" fill="white"/>
        <ellipse cx="124" cy="82" rx="18" ry="19" fill="white"/>
        <circle cx="78" cy="84" r="13" fill="#4c1d95"/>
        <circle cx="126" cy="84" r="13" fill="#4c1d95"/>
        <circle cx="73" cy="78" r="7" fill="#7c3aed"/>
        <circle cx="121" cy="78" r="7" fill="#7c3aed"/>
        <circle cx="84" cy="76" r="5" fill="white"/>
        <circle cx="132" cy="76" r="5" fill="white"/>
        <circle cx="71" cy="90" r="2.5" fill="white" opacity="0.7"/>
        <circle cx="119" cy="90" r="2.5" fill="white" opacity="0.7"/>
        <circle cx="96" cy="99" r="3.5" fill="#7c3aed"/>
        <circle cx="104" cy="99" r="3.5" fill="#7c3aed"/>
        {speaking
          ? <g><ellipse cx="100" cy="112" rx="15" ry="10" fill="#4c1d95"/><ellipse cx="100" cy="113" rx="10" ry="7" fill="#dc2626"/></g>
          : <path d="M84 111 Q100 122 116 111" stroke="#7c3aed" strokeWidth="3.5" fill="none" strokeLinecap="round"/>
        }
        <circle cx="22" cy="50" r="4" fill="#a78bfa" opacity="0.7"/>
        <line x1="15" y1="50" x2="29" y2="50" stroke="#c4b5fd" strokeWidth="1.5"/>
        <line x1="22" y1="43" x2="22" y2="57" stroke="#c4b5fd" strokeWidth="1.5"/>
        <circle cx="175" cy="48" r="4" fill="#a78bfa" opacity="0.7"/>
        <line x1="168" y1="48" x2="182" y2="48" stroke="#c4b5fd" strokeWidth="1.5"/>
        <line x1="175" y1="41" x2="175" y2="55" stroke="#c4b5fd" strokeWidth="1.5"/>
        <circle cx="18" cy="130" r="4" fill="#a78bfa" opacity="0.7"/>
        <line x1="11" y1="130" x2="25" y2="130" stroke="#c4b5fd" strokeWidth="1.5"/>
        <line x1="18" y1="123" x2="18" y2="137" stroke="#c4b5fd" strokeWidth="1.5"/>
        <circle cx="178" cy="125" r="4" fill="#a78bfa" opacity="0.7"/>
        <line x1="171" y1="125" x2="185" y2="125" stroke="#c4b5fd" strokeWidth="1.5"/>
        <line x1="178" y1="118" x2="178" y2="132" stroke="#c4b5fd" strokeWidth="1.5"/>
        <ellipse cx="100" cy="205" rx="35" ry="4" fill="#f9a8d4" opacity="0.3"/>
        <ellipse cx="100" cy="209" rx="28" ry="3" fill="#fbbf24" opacity="0.25"/>
        <ellipse cx="100" cy="213" rx="21" ry="3" fill="#86efac" opacity="0.2"/>
      </svg>
    );
  },
};

function KidAnimal({ id, speaking, bouncing, size = 180 }) {
  const Art = ANIMAL_ART[id];
  if (!Art) return null;
  return (
    <div style={{
      animation: bouncing
        ? "kidBounce 0.55s ease-in-out infinite"
        : speaking
        ? "kidTalk 0.45s ease-in-out infinite"
        : "kidFloat 3.5s ease-in-out infinite",
      display: "inline-block",
    }}>
      <Art speaking={speaking} size={size}/>
    </div>
  );
}

// ── KIDS TALK SCREEN ──────────────────────────────────────────────
function KidsTalkScreen({ age, onBack }) {
  const [animal, setAnimal]     = useState(ANIMALS[0]);
  const [phase, setPhase]       = useState("pick");
  const [kidText, setKidText]   = useState("");
  const [reply, setReply]       = useState("");
  const [bubbleWords, setBubble]= useState("");
  const [loading, setLoading]   = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [bouncing, setBouncing] = useState(false);
  const [micPhase, setMicPhase] = useState("idle");
  const [micSec, setMicSec]     = useState(0);
  const [barLevels, setBarLevels] = useState(Array(12).fill(0.1));
  const [micError, setMicError] = useState("");
  const [history, setHistory]   = useState([]);

  const streamRef    = useRef(null);
  const analyserRef  = useRef(null);
  const animRef      = useRef(null);
  const timerRef     = useRef(null);
  const srRef        = useRef(null);
  const mediaRecRef  = useRef(null);
  const chunksRef    = useRef([]);
  const transcriptRef = useRef("");
  const wordTimerRef  = useRef(null);
  const chatEndRef    = useRef(null);

  useEffect(() => { chatEndRef.current?.scrollIntoView({ behavior:"smooth" }); }, [history, loading]);

  useEffect(() => () => {
    clearInterval(timerRef.current);
    cancelAnimationFrame(animRef.current);
    clearTimeout(wordTimerRef.current);
    streamRef.current?.getTracks().forEach(t => t.stop());
    try { srRef.current?.stop(); } catch(_) {}
    try { mediaRecRef.current?.stop(); } catch(_) {}
    window.speechSynthesis?.cancel();
  }, []);

  const trackLevels = useCallback(() => {
    if (!analyserRef.current) return;
    const buf = new Uint8Array(analyserRef.current.frequencyBinCount);
    analyserRef.current.getByteFrequencyData(buf);
    const chunk = Math.floor(buf.length / 12);
    setBarLevels(Array.from({ length:12 }, (_, i) => {
      const sl = buf.slice(i*chunk, (i+1)*chunk);
      return Math.min(1, sl.reduce((a,b)=>a+b,0)/sl.length/75);
    }));
    animRef.current = requestAnimationFrame(trackLevels);
  }, []);

  const animateBubble = (text) => {
    const words = text.split(" ");
    let i = 0;
    setBubble("");
    const tick = () => {
      if (i < words.length) {
        setBubble(prev => prev ? prev+" "+words[i] : words[i]);
        i++;
        wordTimerRef.current = setTimeout(tick, 95 + Math.random()*55);
      }
    };
    tick();
  };

  const buildSystem = (a, yr) =>
    `You are ${a.name} the ${a.species} — a magical, colorful, illustrated AI animal friend talking directly to a ${yr}-year-old child!
Your personality: ${a.personality}
Use fun character sounds: Benny (Bear): "Oh honey!" or warm growls. Koko (Koala): "Snuffle snuffle…" Rex (Dino): "RAAAWR!" Pip (Bunny): "Hippity hop!" Leo (Lion): "ROOOAR! You're so brave!" Axie: "~sparkle~" or "Glub glub!"
Rules: SUPER simple words. Short replies 2–4 sentences MAX. Always warm and playful. React with enthusiasm. End with one fun question or activity. If sad: be extra gentle. NEVER scary or complex.`;

  const sendToAnimal = async (text) => {
    if (!text?.trim()) return;
    const newHistory = [...history, { role:"user", content:text }];
    setHistory(newHistory);
    setLoading(true); setBubble(""); setBouncing(false);
    try {
      const replyText = await askClaude(buildSystem(animal, age.yr), newHistory);
      setHistory([...newHistory, { role:"assistant", content:replyText }]);
      setReply(replyText);
      animateBubble(replyText);
      setSpeaking(true); setBouncing(true);
      speakAs(animal.id, replyText, () => { setSpeaking(false); setBouncing(false); });
    } catch {
      setHistory([...newHistory, { role:"assistant", content:`Oops! ${animal.name} got a little tangled! Try again? ${animal.emoji}` }]);
    }
    setLoading(false);
  };

  const startMic = async () => {
    setMicError("");
    transcriptRef.current = "";
    chunksRef.current = [];
    setMicSec(0);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio:true, video:false });
      streamRef.current = stream;
      const ctx = new (window.AudioContext||window.webkitAudioContext)();
      const src = ctx.createMediaStreamSource(stream);
      const an = ctx.createAnalyser(); an.fftSize=128; src.connect(an); analyserRef.current=an;
      trackLevels();

      // Try Web Speech API
      const SR = window.SpeechRecognition||window.webkitSpeechRecognition;
      if (SR) {
        try {
          const sr=new SR(); sr.continuous=true; sr.interimResults=true; sr.lang="en-US";
          sr.onresult=e=>{let t="";for(let i=0;i<e.results.length;i++)t+=e.results[i][0].transcript+" ";transcriptRef.current=t.trim();};
          sr.onerror=(ev)=>{ console.log("SR error:",ev.error); };
          sr.start(); srRef.current=sr;
        } catch(_) {}
      }

      // Always record audio as backup
      const mime = ["audio/webm;codecs=opus","audio/webm","audio/ogg;codecs=opus","audio/ogg","audio/mp4"]
        .find(m => { try { return MediaRecorder.isTypeSupported(m); } catch(_){ return false; } }) || "";
      const mr = new MediaRecorder(stream, mime ? { mimeType: mime } : {});
      mr.ondataavailable = e => { if (e.data && e.data.size > 0) chunksRef.current.push(e.data); };
      mr.start(200);
      mediaRecRef.current = mr;

      setMicPhase("recording");
      timerRef.current=setInterval(()=>setMicSec(s=>s+1),1000);
    } catch(e) {
      if (e.name==="NotAllowedError"||e.name==="PermissionDeniedError") {
        setMicError("Need mic permission! Ask a grown-up to help 😊");
      } else if (e.name==="NotFoundError") {
        setMicError("No microphone found on this device 😢");
      } else {
        setMicError("Mic error: "+e.message);
      }
    }
  };

  const stopMic = () => {
    clearInterval(timerRef.current);
    cancelAnimationFrame(animRef.current);
    setBarLevels(Array(12).fill(0.1));
    setMicPhase("processing");
    try { srRef.current?.stop(); } catch(_) {}

    const mr = mediaRecRef.current;
    if (mr && mr.state !== "inactive") {
      mr.onstop = async () => {
        streamRef.current?.getTracks().forEach(t=>t.stop());
        const srText = transcriptRef.current.trim();

        if (srText && srText.length > 2) {
          setMicPhase("idle");
          setKidText(srText);
          sendToAnimal(srText);
          return;
        }

        try {
          const blob = new Blob(chunksRef.current, { type: mr.mimeType || "audio/webm" });
          if (blob.size < 500) {
            setMicPhase("idle");
            setMicError("Too short! Hold the button while you talk 🎙️");
            return;
          }
          const b64 = await new Promise((res, rej) => {
            const reader = new FileReader();
            reader.onload = () => res(reader.result.split(",")[1]);
            reader.onerror = rej;
            reader.readAsDataURL(blob);
          });
          const resp = await fetch("https://api.anthropic.com/v1/messages", {
            method:"POST",
            headers:{"Content-Type":"application/json"},
            body: JSON.stringify({
              model:"claude-sonnet-4-20250514",
              max_tokens:300,
              messages:[{
                role:"user",
                content:[
                  { type:"text", text:"Please transcribe this audio exactly as spoken. Return only the transcribed words, nothing else." },
                  { type:"document", source:{ type:"base64", media_type: mr.mimeType||"audio/webm", data:b64 } },
                ]
              }]
            })
          });
          const data = await resp.json();
          const transcribed = data.content?.find(b=>b.type==="text")?.text?.trim() || "";
          if (transcribed && transcribed.length > 1) {
            setMicPhase("idle");
            setKidText(transcribed);
            sendToAnimal(transcribed);
          } else {
            setMicPhase("idle");
            setMicError("Hmm, didn't catch that! Try again 🌟");
          }
        } catch(err) {
          setMicPhase("idle");
          setMicError("Couldn't hear that — try again or type! 🌟");
        }
      };
      mr.stop();
    } else {
      streamRef.current?.getTracks().forEach(t=>t.stop());
      const srText = transcriptRef.current.trim();
      if (srText) { setMicPhase("idle"); setKidText(srText); sendToAnimal(srText); }
      else { setMicPhase("idle"); setMicError("Hold the button while you speak! 🎙️"); }
    }
  };

  const ac = animal.color;

  if (phase === "pick") {
    return (
      <div style={{ minHeight:"100vh", background:"linear-gradient(160deg,#0d001a 0%,#1a0035 50%,#0d001a 100%)", fontFamily:"'Georgia',serif", color:"#f1f5f9", overflowY:"auto" }}>
        <div style={{ position:"fixed", inset:0, pointerEvents:"none", zIndex:0, overflow:"hidden" }}>
          {Array.from({length:25}).map((_,i)=>(
            <div key={i} style={{ position:"absolute", width:3+((i*7)%4), height:3+((i*7)%4), borderRadius:"50%",
              background:ANIMALS[i%6].color, left:`${4+i*3.8}%`, top:`${5+((i*17)%55)}%`,
              opacity:0.2+((i*11)%5)*0.1,
              animation:`twinkle ${2+((i*3)%4)}s ${((i*1.3)%2.5)}s ease-in-out infinite alternate`
            }}/>
          ))}
        </div>
        <div style={{ position:"relative", zIndex:1, maxWidth:600, margin:"0 auto", padding:"14px 16px 40px" }}>
          <button onClick={onBack} style={{ background:"rgba(255,255,255,0.08)", border:"none", borderRadius:100, color:"rgba(255,255,255,0.5)", padding:"7px 16px", cursor:"pointer", fontSize:13, fontFamily:"inherit", marginBottom:16 }}>← Back</button>
          <div style={{ textAlign:"center", marginBottom:24 }}>
            <div style={{ fontSize:44, marginBottom:8, animation:"heroFloat 4s ease-in-out infinite", display:"inline-block" }}>✨</div>
            <h1 style={{ fontSize:"clamp(1.8rem,6vw,2.6rem)", fontWeight:800, margin:"0 0 8px", background:"linear-gradient(135deg,#fbbf24,#ec4899,#a78bfa)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>
              Pick Your Friend!
            </h1>
            <p style={{ color:"rgba(255,255,255,0.45)", fontSize:15 }}>Who do you want to talk to? 🌈</p>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:14 }}>
            {ANIMALS.map(a => (
              <button key={a.id}
                onClick={() => { setAnimal(a); setHistory([]); setBubble(""); setReply(""); setPhase("chat"); }}
                style={{ background:`radial-gradient(ellipse at 50% 30%,${a.color}30 0%,${a.color}08 100%)`, border:`3px solid ${a.color}66`, borderRadius:24, padding:"18px 12px 14px", cursor:"pointer", transition:"all 0.2s", display:"flex", flexDirection:"column", alignItems:"center", gap:4, boxShadow:`0 4px 24px ${a.color}33` }}
                onMouseEnter={e=>{ e.currentTarget.style.transform="scale(1.04)"; e.currentTarget.style.borderColor=a.color; }}
                onMouseLeave={e=>{ e.currentTarget.style.transform="scale(1)"; e.currentTarget.style.borderColor=`${a.color}66`; }}
              >
                <KidAnimal id={a.id} speaking={false} bouncing={false} size={120}/>
                <div style={{ fontSize:18, fontWeight:800, color:a.color, marginTop:4 }}>{a.name}</div>
                <div style={{ fontSize:12, color:"rgba(255,255,255,0.4)", fontStyle:"italic" }}>{a.species}</div>
              </button>
            ))}
          </div>
        </div>
        <style>{`
          @keyframes twinkle{from{opacity:0.15}to{opacity:0.7}}
          @keyframes heroFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
        `}</style>
      </div>
    );
  }

  return (
    <div style={{ minHeight:"100vh", background:`radial-gradient(ellipse at 50% 0%,${ac}28 0%,#080014 60%)`, display:"flex", flexDirection:"column", fontFamily:"'Georgia',serif", color:"#f1f5f9", position:"relative", overflow:"hidden" }}>
      <div style={{ position:"fixed", inset:0, pointerEvents:"none", zIndex:0 }}>
        {Array.from({length:16}).map((_,i)=>(
          <div key={i} style={{ position:"absolute", width:4, height:4, borderRadius:"50%", background:ac, left:`${6+i*5.8}%`, top:`${8+((i*13)%42)}%`, opacity:0.15+((i*7)%5)*0.06, animation:`twinkle2 ${2+((i*3)%4)}s ${((i*1.1)%2.5)}s ease-in-out infinite alternate` }}/>
        ))}
      </div>
      <div style={{ position:"sticky", top:0, zIndex:20, background:"rgba(8,0,20,0.96)", borderBottom:`2px solid ${ac}44`, padding:"10px 14px", display:"flex", alignItems:"center", gap:10 }}>
        <button onClick={()=>setPhase("pick")} style={{ background:`${ac}22`, border:`2px solid ${ac}55`, borderRadius:100, color:ac, padding:"7px 16px", cursor:"pointer", fontSize:13, fontFamily:"inherit", fontWeight:800 }}>🔄 Change</button>
        <div style={{ flex:1, textAlign:"center" }}>
          <div style={{ fontSize:16, fontWeight:800, color:ac }}>{animal.emoji} {animal.name}!</div>
          <div style={{ fontSize:10, color:"rgba(255,255,255,0.3)" }}>Your magical friend</div>
        </div>
        <button onClick={onBack} style={{ background:"rgba(255,255,255,0.06)", border:"none", borderRadius:8, color:"#64748b", padding:"7px 11px", cursor:"pointer", fontSize:12, fontFamily:"inherit" }}>✕</button>
      </div>
      <div style={{ flex:1, overflowY:"auto", display:"flex", flexDirection:"column", alignItems:"center", padding:"12px 16px 180px", position:"relative", zIndex:1 }}>
        <div style={{ marginBottom:4, marginTop:4 }}>
          <KidAnimal id={animal.id} speaking={speaking} bouncing={bouncing} size={190}/>
        </div>
        {(bubbleWords || loading) && (
          <div style={{ background:"white", borderRadius:28, padding:"18px 22px", maxWidth:320, width:"90%", marginBottom:16, position:"relative", boxShadow:`0 12px 48px ${ac}55`, animation:"bubblePop 0.4s cubic-bezier(0.175,0.885,0.32,1.275)" }}>
            {loading && !bubbleWords
              ? <div style={{ display:"flex", gap:7, justifyContent:"center", padding:"6px 0" }}>
                  {[0,1,2].map(i=><div key={i} style={{ width:12, height:12, borderRadius:"50%", background:ac, animation:`bdot 1.2s ${i*0.2}s infinite` }}/>)}
                </div>
              : <p style={{ margin:0, fontSize:18, lineHeight:1.65, color:"#1e1b2e", fontWeight:600 }}>
                  {bubbleWords}
                  {speaking && bubbleWords!==reply && <span style={{ opacity:0.4, animation:"blink 0.7s infinite" }}>▌</span>}
                </p>
            }
            <div style={{ position:"absolute", top:-16, left:"50%", transform:"translateX(-50%)", width:0, height:0, borderLeft:"14px solid transparent", borderRight:"14px solid transparent", borderBottom:"18px solid white" }}/>
          </div>
        )}
        {history.length===0 && !loading && !bubbleWords && (
          <div style={{ textAlign:"center", marginBottom:12 }}>
            <div style={{ fontSize:22, color:ac, fontWeight:800, marginBottom:6 }}>Hi! I'm {animal.name}! {animal.emoji}</div>
            <div style={{ color:"rgba(255,255,255,0.4)", fontSize:15, lineHeight:1.6, maxWidth:260 }}>Press the big mic button and talk to me! I love making new friends! 🌟</div>
          </div>
        )}
        {history.length > 0 && (
          <div style={{ width:"100%", maxWidth:400 }}>
            {history.slice(-4).map((m,i)=>(
              <div key={i} style={{ display:"flex", justifyContent:m.role==="user"?"flex-end":"flex-start", marginBottom:8 }}>
                {m.role==="assistant" && <div style={{ width:30, height:30, borderRadius:"50%", background:`linear-gradient(135deg,${ac},${ac}88)`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:15, marginRight:8, flexShrink:0, marginTop:2 }}>{animal.emoji}</div>}
                <div style={{ maxWidth:"78%", background:m.role==="user"?`linear-gradient(135deg,${ac}44,${ac}66)`:`linear-gradient(135deg,${ac}18,${ac}08)`, border:`1px solid ${ac}44`, borderRadius:m.role==="user"?"18px 18px 4px 18px":"18px 18px 18px 4px", padding:"10px 14px", fontSize:14, lineHeight:1.65, color:"#f1f5f9" }}>{m.content}</div>
              </div>
            ))}
          </div>
        )}
        <div ref={chatEndRef}/>
      </div>
      <div style={{ position:"fixed", bottom:0, left:0, right:0, zIndex:20, background:`linear-gradient(to top,rgba(8,0,20,0.98) 75%,transparent)`, padding:"10px 16px 20px" }}>
        {micError && <div style={{ textAlign:"center", fontSize:14, color:"#fca5a5", marginBottom:8 }}>⚠️ {micError}</div>}
        {micPhase==="recording" && (
          <div style={{ marginBottom:8 }}>
            <div style={{ display:"flex", justifyContent:"center", alignItems:"center", gap:4, height:30, marginBottom:4 }}>
              {barLevels.map((l,i)=><div key={i} style={{ width:4, borderRadius:4, background:ac, height:`${Math.max(5,l*30)}px`, opacity:0.5+l*0.5, transition:"height 0.07s" }}/>)}
            </div>
            <div style={{ textAlign:"center", fontSize:14, color:ac, fontWeight:800 }}>🎙️ {animal.name} is listening! {String(Math.floor(micSec/60)).padStart(2,"0")}:{String(micSec%60).padStart(2,"0")}</div>
          </div>
        )}
        {micPhase==="processing" && <div style={{ textAlign:"center", fontSize:14, color:ac, fontWeight:800, marginBottom:6 }}>{animal.name} is thinking of something fun… ✨</div>}
        <div style={{ display:"flex", gap:10, alignItems:"flex-end", maxWidth:500, margin:"0 auto" }}>
          <button onClick={micPhase==="idle"?startMic:stopMic} disabled={micPhase==="processing"||loading} style={{ width:70, height:70, borderRadius:"50%", flexShrink:0, background:micPhase==="recording"?"linear-gradient(135deg,#EF4444,#DC2626)":`linear-gradient(135deg,${ac},${ac}dd)`, border:`4px solid ${micPhase==="recording"?"#ff6b6b":ac}`, cursor:micPhase==="processing"||loading?"not-allowed":"pointer", fontSize:28, display:"flex", alignItems:"center", justifyContent:"center", boxShadow:micPhase==="recording"?"0 0 36px rgba(239,68,68,0.8),0 0 0 10px rgba(239,68,68,0.12)":`0 0 28px ${ac}99,0 0 0 10px ${ac}22`, transition:"all 0.2s", animation:micPhase==="recording"?"bigMicPulse 1s ease-in-out infinite":"none" }}>
            {micPhase==="recording"?"⏹":"🎙️"}
          </button>
          <div style={{ flex:1, display:"flex", gap:8 }}>
            <textarea value={kidText} onChange={e=>setKidText(e.target.value)} onKeyDown={e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();sendToAnimal(kidText);setKidText("");}}} placeholder={`Say something to ${animal.name}...`} disabled={micPhase==="recording"||loading} rows={2} style={{ flex:1, background:`${ac}18`, border:`2px solid ${ac}66`, borderRadius:18, padding:"11px 14px", fontSize:15, color:"#f1f5f9", fontFamily:"inherit", resize:"none", outline:"none", lineHeight:1.5, opacity:micPhase==="recording"?0.4:1 }}/>
            <button onClick={()=>{sendToAnimal(kidText);setKidText("");}} disabled={!kidText.trim()||loading||micPhase!=="idle"} style={{ width:52, borderRadius:16, background:kidText.trim()&&!loading&&micPhase==="idle"?`linear-gradient(135deg,${ac},${ac}dd)`:"rgba(255,255,255,0.06)", border:"none", cursor:kidText.trim()&&!loading&&micPhase==="idle"?"pointer":"not-allowed", fontSize:22, color:"white", display:"flex", alignItems:"center", justifyContent:"center" }}>↑</button>
          </div>
        </div>
        <div style={{ textAlign:"center", fontSize:11, color:"rgba(255,255,255,0.18)", marginTop:6 }}>Tap 🎙️ to talk · Type and press ↑ to send</div>
      </div>
      <style>{`
        @keyframes kidFloat  {0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}
        @keyframes kidTalk   {0%,100%{transform:scaleY(1) translateY(0)}50%{transform:scaleY(1.05) translateY(-4px)}}
        @keyframes kidBounce {0%,100%{transform:translateY(0) scale(1)}35%{transform:translateY(-22px) scale(1.08)}65%{transform:translateY(-8px) scale(0.97)}}
        @keyframes bubblePop {0%{transform:scale(0.5) translateY(12px);opacity:0}100%{transform:scale(1) translateY(0);opacity:1}}
        @keyframes blink     {0%,100%{opacity:0.3}50%{opacity:1}}
        
        @keyframes bigMicPulse{0%,100%{box-shadow:0 0 36px rgba(239,68,68,0.8),0 0 0 10px rgba(239,68,68,0.12)}50%{box-shadow:0 0 56px rgba(239,68,68,1),0 0 0 20px rgba(239,68,68,0.06)}}
        @keyframes twinkle2  {from{opacity:0.1}to{opacity:0.6}}
      `}</style>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────
// MOM'S COMMAND CENTER
// ─────────────────────────────────────────────────────────────────

// ─────────────────────────────────────────────────────────────────
// MOM'S COMMAND CENTER
// ─────────────────────────────────────────────────────────────────
const ROUTINE_TAGS = [
  { id:"wake",   label:"Wake Up",     icon:"🌅", color:"#FBBF24" },
  { id:"feed",   label:"Feeding",     icon:"🍼", color:"#F97316" },
  { id:"school", label:"School",      icon:"🎒", color:"#3B82F6" },
  { id:"nap",    label:"Nap Time",    icon:"😴", color:"#8B5CF6" },
  { id:"play",   label:"Play",        icon:"🎮", color:"#22C55E" },
  { id:"bath",   label:"Bath Time",   icon:"🛁", color:"#06B6D4" },
  { id:"bed",    label:"Bedtime",     icon:"🌙", color:"#6366F1" },
  { id:"med",    label:"Medicine",    icon:"💊", color:"#EF4444" },
  { id:"appt",   label:"Appointment", icon:"🏥", color:"#EC4899" },
  { id:"other",  label:"Other",       icon:"📌", color:"#94A3B8" },
];

const ROUTINE_ADVICE = {
  1:  ["Feed 8-12 times/day — demand feeding is normal at this age","Nap 3-4x/day; newborns sleep 16-18 hrs total","Tummy time every wake window builds core strength","Bedtime routine: bath → feed → song → dark room"],
  2:  ["Consistent nap at same time prevents overtiredness","2-3 meals + 2 snacks; don't stress if they refuse","30-min wind-down before bed reduces tantrums","Morning picture chart builds independence fast"],
  3:  ["Quiet time works if nap is being resisted","Let them help choose breakfast — kills mealtime battles","Same 4-step bedtime sequence every night = faster sleep","Warn 5 minutes before transitions to prevent meltdowns"],
  4:  ["Screen time after outdoor play, never before","Give 2 real choices at each routine step","Sticker chart for morning routine completion works great","7pm bedtime optimal — overtired 4-yr-olds resist more"],
  5:  ["Morning checklist they check off themselves = game changer","Pack backpack the night before to eliminate AM stress","Reading before bed 15 min improves sleep quality","Sunday prep: lay out 5 outfits, saves 30 min daily"],
  6:  ["Same wake time on weekends keeps the week easier","Let them set their own homework time — but same time daily","After-school snack + outside time before homework","Limit screens to 1 hr on school nights"],
  7:  ["7-year-olds thrive on knowing the day's plan in advance","Let them pick one thing to look forward to each day","Dinner together 4+ nights/week improves grades & mood","They need 10-11 hrs sleep — protect that bedtime"],
  8:  ["Involve them in creating the weekly schedule","Morning routine should be fully independent by now","Limit after-school activities to avoid burnout","Regular 1-on-1 time — even 15 minutes — matters enormously"],
};
const DEFAULT_ADVICE = ["Consistent routines reduce anxiety in all ages","Write the schedule where your child can see it","Allow buffer time — everything takes longer with kids","Your own routine matters too — model what you want to see"];

function MomCommandCenter({ age }) {
  const today      = new Date();
  const [section,  setSection]  = useState("calendar");
  const [curMonth, setCurMonth] = useState(today.getMonth());
  const [curYear,  setCurYear]  = useState(today.getFullYear());
  const [selDate,  setSelDate]  = useState(today.toDateString());
  const [events,   setEvents]   = useState({});
  const [reminders,setReminders]= useState([]);
  const [ringing,  setRinging]  = useState(null);
  const [showEvt,  setShowEvt]  = useState(false);
  const [showRem,  setShowRem]  = useState(false);
  const [newEvt,   setNewEvt]   = useState({ title:"", tag:"other", note:"" });
  const [newRem,   setNewRem]   = useState({ label:"", time:"07:00", tag:"wake", repeat:"Every day" });
  const [aiTips,   setAiTips]   = useState([]);
  const [loadingAi,setLoadingAi]= useState(false);
  const alarmRef   = useRef(null);

  const yr = age?.yr;
  const ac = age?.color || "#A78BFA";

  // Alarm checker — every 30s
  useEffect(() => {
    alarmRef.current = setInterval(() => {
      const now  = new Date();
      const hhmm = `${String(now.getHours()).padStart(2,"0")}:${String(now.getMinutes()).padStart(2,"0")}`;
      setReminders(prev => {
        prev.forEach(r => {
          if (r.active && r.time === hhmm && ringing?.id !== r.id) {
            setRinging(r);
            playChime();
            setTimeout(() => setRinging(null), 55000);
          }
        });
        return prev;
      });
    }, 30000);
    return () => clearInterval(alarmRef.current);
  }, [ringing]);

  const playChime = () => {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      [[880,0],[1100,0.2],[1320,0.4],[1100,0.6],[880,0.8]].forEach(([f,t]) => {
        const o=ctx.createOscillator(), g=ctx.createGain();
        o.connect(g); g.connect(ctx.destination);
        o.frequency.value=f; o.type="sine";
        g.gain.setValueAtTime(0, ctx.currentTime+t);
        g.gain.linearRampToValueAtTime(0.25, ctx.currentTime+t+0.03);
        g.gain.linearRampToValueAtTime(0, ctx.currentTime+t+0.28);
        o.start(ctx.currentTime+t); o.stop(ctx.currentTime+t+0.3);
      });
      setTimeout(()=>{try{ctx.close();}catch(_){}},1500);
    } catch(_){}
  };

  // Calendar helpers
  const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  const DAYS   = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
  const daysInMonth = (m,y) => new Date(y,m+1,0).getDate();
  const firstDay    = (m,y) => new Date(y,m,1).getDay();
  const dKey = (d,m,y) => new Date(y,m,d).toDateString();
  const selEvents   = events[selDate] || [];

  const addEvt = () => {
    if (!newEvt.title.trim()) return;
    setEvents(p => ({ ...p, [selDate]: [...(p[selDate]||[]), { ...newEvt, id:Date.now() }] }));
    setNewEvt({ title:"", tag:"other", note:"" });
    setShowEvt(false);
  };
  const delEvt = id => setEvents(p => ({ ...p, [selDate]: (p[selDate]||[]).filter(e=>e.id!==id) }));

  const addRem = () => {
    if (!newRem.label.trim()) return;
    const tag = ROUTINE_TAGS.find(t=>t.id===newRem.tag);
    setReminders(p => [...p, { ...newRem, id:Date.now(), active:true, icon:tag?.icon||"📌", color:tag?.color||"#94A3B8" }]);
    setNewRem({ label:"", time:"07:00", tag:"wake", repeat:"Every day" });
    setShowRem(false);
  };
  const toggleRem = id => setReminders(p => p.map(r=>r.id===id?{...r,active:!r.active}:r));
  const delRem    = id => setReminders(p => p.filter(r=>r.id!==id));

  const fetchAiTips = async () => {
    setLoadingAi(true);
    try {
      const resp = await fetch("https://api.anthropic.com/v1/messages", {
        method:"POST", headers:{"Content-Type":"application/json"},
        body: JSON.stringify({
          model:"claude-sonnet-4-20250514", max_tokens:500,
          system:"You are a warm parenting coach. Reply ONLY with a valid JSON array of 5 short practical strings (no JSON fences, no preamble).",
          messages:[{role:"user",content:`Give 5 practical daily routine tips for a parent of a ${yr}-year-old. JSON array only.`}]
        })
      });
      const d   = await resp.json();
      const raw = d.content?.find(b=>b.type==="text")?.text?.trim()||"[]";
      const arr = JSON.parse(raw.replace(/^```json?/,"").replace(/```$/,"").trim());
      setAiTips(Array.isArray(arr)?arr:[]);
    } catch { setAiTips(ROUTINE_ADVICE[yr]||DEFAULT_ADVICE); }
    setLoadingAi(false);
  };

  const displayTips = aiTips.length ? aiTips : (ROUTINE_ADVICE[yr]||DEFAULT_ADVICE);

  const inputStyle = { width:"100%", background:"rgba(255,255,255,0.06)", border:`1px solid ${ac}55`, borderRadius:12, padding:"11px 14px", fontSize:14, color:"#f1f5f9", fontFamily:"'Georgia',serif", outline:"none", boxSizing:"border-box" };
  const tabBtn = (id,label) => (
    <button key={id} onClick={()=>setSection(id)} style={{
      flex:1, background:section===id?`${ac}25`:"rgba(255,255,255,0.04)",
      border:`1.5px solid ${section===id?ac:"rgba(255,255,255,0.08)"}`,
      borderRadius:100, padding:"9px 4px", fontSize:11, fontWeight:section===id?700:400,
      color:section===id?ac:"#64748b", cursor:"pointer", fontFamily:"'Georgia',serif",
      transition:"all 0.2s", whiteSpace:"nowrap",
    }}>{label}</button>
  );

  return (
    <div style={{ minHeight:"100%", fontFamily:"'Georgia',serif", color:"#f1f5f9" }}>

      {/* Ringing banner */}
      {ringing && (
        <div style={{ background:"linear-gradient(135deg,#EF4444,#DC2626)", padding:"14px 18px", display:"flex", alignItems:"center", gap:12, animation:"alarmPulse 0.6s ease-in-out infinite alternate" }}>
          <span style={{fontSize:28}}>{ringing.icon}</span>
          <div style={{flex:1}}>
            <div style={{fontWeight:800,fontSize:16}}>⏰ {ringing.label}</div>
            <div style={{fontSize:12,opacity:0.9,marginTop:2}}>{ROUTINE_TAGS.find(t=>t.id===ringing.tag)?.label} reminder!</div>
          </div>
          <button onClick={()=>setRinging(null)} style={{background:"rgba(255,255,255,0.25)",border:"none",borderRadius:100,padding:"8px 18px",color:"white",fontWeight:800,fontSize:13,cursor:"pointer",fontFamily:"inherit"}}>
            Got it! ✓
          </button>
        </div>
      )}

      {/* Section tabs */}
      <div style={{ display:"flex", gap:6, padding:"14px 14px 0" }}>
        {tabBtn("calendar","📅 Calendar")}
        {tabBtn("reminders","⏰ Reminders")}
        {tabBtn("advice","💡 Advice")}
      </div>

      {/* ═══ CALENDAR ═══ */}
      {section==="calendar" && (
        <div style={{padding:"16px 14px 40px"}}>

          {/* Month nav */}
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:16}}>
            <button onClick={()=>{if(curMonth===0){setCurMonth(11);setCurYear(y=>y-1);}else setCurMonth(m=>m-1);}}
              style={{background:"rgba(255,255,255,0.06)",border:"none",borderRadius:100,width:36,height:36,color:"#94a3b8",cursor:"pointer",fontSize:20,display:"flex",alignItems:"center",justifyContent:"center"}}>‹</button>
            <div style={{fontSize:17,fontWeight:700,color:ac}}>{MONTHS[curMonth]} {curYear}</div>
            <button onClick={()=>{if(curMonth===11){setCurMonth(0);setCurYear(y=>y+1);}else setCurMonth(m=>m+1);}}
              style={{background:"rgba(255,255,255,0.06)",border:"none",borderRadius:100,width:36,height:36,color:"#94a3b8",cursor:"pointer",fontSize:20,display:"flex",alignItems:"center",justifyContent:"center"}}>›</button>
          </div>

          {/* Day names */}
          <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:3,marginBottom:6}}>
            {DAYS.map(d=><div key={d} style={{textAlign:"center",fontSize:10,color:"#475569",fontWeight:700,padding:"3px 0"}}>{d}</div>)}
          </div>

          {/* Calendar grid */}
          <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:4,marginBottom:22}}>
            {Array.from({length:firstDay(curMonth,curYear)}).map((_,i)=><div key={`_${i}`}/>)}
            {Array.from({length:daysInMonth(curMonth,curYear)}).map((_,i)=>{
              const d=i+1, dk=dKey(d,curMonth,curYear);
              const isToday=dk===today.toDateString(), isSel=dk===selDate, hasEvt=(events[dk]||[]).length>0;
              return (
                <button key={d} onClick={()=>setSelDate(dk)} style={{
                  background:isSel?ac:isToday?`${ac}30`:"rgba(255,255,255,0.04)",
                  border:`1.5px solid ${isSel?ac:isToday?`${ac}88`:"rgba(255,255,255,0.07)"}`,
                  borderRadius:10,padding:"7px 2px",cursor:"pointer",fontFamily:"inherit",
                  display:"flex",flexDirection:"column",alignItems:"center",gap:3,transition:"all 0.15s",
                }}>
                  <span style={{fontSize:13,fontWeight:isSel||isToday?700:400,color:isSel?"white":"#e2e8f0"}}>{d}</span>
                  {hasEvt&&<div style={{width:5,height:5,borderRadius:"50%",background:isSel?"white":ac}}/>}
                </button>
              );
            })}
          </div>

          {/* Selected day */}
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:12}}>
            <div style={{fontSize:13,fontWeight:700,color:ac}}>
              {new Date(selDate).toLocaleDateString("en-US",{weekday:"long",month:"short",day:"numeric"})}
            </div>
            <button onClick={()=>setShowEvt(true)} style={{background:`linear-gradient(135deg,${ac},${ac}bb)`,border:"none",borderRadius:100,padding:"7px 16px",fontSize:12,fontWeight:700,color:"white",cursor:"pointer",fontFamily:"inherit"}}>
              + Add Event
            </button>
          </div>

          {selEvents.length===0
            ? <div style={{textAlign:"center",padding:"28px 0",color:"#334155",fontSize:13,lineHeight:1.7}}>
                No events for this day<br/>Tap <strong style={{color:ac}}>+ Add Event</strong> to plan something
              </div>
            : selEvents.map(ev=>{
                const tag=ROUTINE_TAGS.find(t=>t.id===ev.tag)||ROUTINE_TAGS[9];
                return (
                  <div key={ev.id} style={{background:`${tag.color}14`,border:`1.5px solid ${tag.color}44`,borderRadius:14,padding:"12px 14px",marginBottom:8,display:"flex",alignItems:"flex-start",gap:10}}>
                    <span style={{fontSize:22,flexShrink:0}}>{tag.icon}</span>
                    <div style={{flex:1}}>
                      <div style={{fontSize:14,fontWeight:700,color:"#f1f5f9"}}>{ev.title}</div>
                      {ev.note&&<div style={{fontSize:12,color:"#94a3b8",marginTop:3,lineHeight:1.5}}>{ev.note}</div>}
                      <div style={{fontSize:11,color:tag.color,marginTop:4,fontWeight:600}}>{tag.label}</div>
                    </div>
                    <button onClick={()=>delEvt(ev.id)} style={{background:"none",border:"none",color:"#475569",cursor:"pointer",fontSize:18,padding:"0 2px",lineHeight:1}}>×</button>
                  </div>
                );
              })
          }

          {/* Add event sheet */}
          {showEvt&&(
            <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.75)",zIndex:100,display:"flex",alignItems:"flex-end"}} onClick={()=>setShowEvt(false)}>
              <div style={{background:"#12101f",borderRadius:"24px 24px 0 0",padding:"24px 18px 36px",width:"100%",maxWidth:540,margin:"0 auto"}} onClick={e=>e.stopPropagation()}>
                <div style={{fontSize:16,fontWeight:700,color:ac,marginBottom:16}}>📅 New Event — {new Date(selDate).toLocaleDateString("en-US",{month:"short",day:"numeric"})}</div>
                <input value={newEvt.title} onChange={e=>setNewEvt(p=>({...p,title:e.target.value}))} placeholder="What's happening?" style={{...inputStyle,marginBottom:12}}/>
                <div style={{display:"flex",flexWrap:"wrap",gap:6,marginBottom:12}}>
                  {ROUTINE_TAGS.map(t=>(
                    <button key={t.id} onClick={()=>setNewEvt(p=>({...p,tag:t.id}))} style={{background:newEvt.tag===t.id?`${t.color}33`:"rgba(255,255,255,0.05)",border:`1.5px solid ${newEvt.tag===t.id?t.color:"rgba(255,255,255,0.1)"}`,borderRadius:100,padding:"5px 12px",fontSize:12,color:newEvt.tag===t.id?t.color:"#64748b",cursor:"pointer",fontFamily:"inherit"}}>{t.icon} {t.label}</button>
                  ))}
                </div>
                <textarea value={newEvt.note} onChange={e=>setNewEvt(p=>({...p,note:e.target.value}))} placeholder="Notes (optional)" rows={2} style={{...inputStyle,resize:"none",marginBottom:14}}/>
                <div style={{display:"flex",gap:8}}>
                  <button onClick={()=>setShowEvt(false)} style={{flex:1,background:"rgba(255,255,255,0.06)",border:"none",borderRadius:14,padding:"13px",fontSize:14,color:"#64748b",cursor:"pointer",fontFamily:"inherit"}}>Cancel</button>
                  <button onClick={addEvt} style={{flex:2,background:`linear-gradient(135deg,${ac},${ac}bb)`,border:"none",borderRadius:14,padding:"13px",fontSize:14,fontWeight:700,color:"white",cursor:"pointer",fontFamily:"inherit"}}>Save Event ✓</button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ═══ REMINDERS ═══ */}
      {section==="reminders"&&(
        <div style={{padding:"16px 14px 40px"}}>
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:16}}>
            <div>
              <div style={{fontSize:15,fontWeight:700,color:ac}}>Daily Reminders</div>
              <div style={{fontSize:11,color:"#475569",marginTop:2}}>Alarms that fire at set times</div>
            </div>
            <button onClick={()=>setShowRem(true)} style={{background:`linear-gradient(135deg,${ac},${ac}bb)`,border:"none",borderRadius:100,padding:"8px 16px",fontSize:12,fontWeight:700,color:"white",cursor:"pointer",fontFamily:"inherit"}}>+ Add</button>
          </div>

          {reminders.length===0&&(
            <div style={{textAlign:"center",padding:"40px 20px",color:"#334155",fontSize:13,lineHeight:1.8}}>
              No reminders yet.<br/>Tap <strong style={{color:ac}}>+ Add</strong> to set your first daily alarm.<br/>
              <span style={{fontSize:11,color:"#1e293b"}}>Alarms check every 30 seconds</span>
            </div>
          )}

          {[...reminders].sort((a,b)=>a.time.localeCompare(b.time)).map(r=>{
            const isRinging=ringing?.id===r.id;
            return (
              <div key={r.id} style={{background:isRinging?"rgba(239,68,68,0.15)":r.active?`${r.color}14`:"rgba(255,255,255,0.03)",border:`1.5px solid ${isRinging?"#EF4444":r.active?r.color:"rgba(255,255,255,0.06)"}`,borderRadius:16,padding:"14px 16px",marginBottom:10,display:"flex",alignItems:"center",gap:12,transition:"all 0.3s"}}>
                <span style={{fontSize:26}}>{r.icon}</span>
                <div style={{flex:1}}>
                  <div style={{fontSize:14,fontWeight:700,color:r.active?r.color:"#475569"}}>{r.label}</div>
                  <div style={{fontSize:12,color:"#64748b",marginTop:3}}>🕐 {r.time} · {ROUTINE_TAGS.find(t=>t.id===r.tag)?.label} · {r.repeat}</div>
                  {isRinging&&<div style={{fontSize:12,color:"#EF4444",fontWeight:800,marginTop:4}}>🔔 RINGING NOW!</div>}
                </div>
                <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:8}}>
                  {/* Toggle switch */}
                  <div onClick={()=>toggleRem(r.id)} style={{width:46,height:26,borderRadius:100,background:r.active?`linear-gradient(135deg,${r.color},${r.color}bb)`:"rgba(255,255,255,0.1)",cursor:"pointer",position:"relative",transition:"all 0.25s",flexShrink:0}}>
                    <div style={{position:"absolute",top:3,left:r.active?22:3,width:20,height:20,borderRadius:"50%",background:"white",transition:"left 0.25s",boxShadow:"0 1px 4px rgba(0,0,0,0.3)"}}/>
                  </div>
                  <button onClick={()=>delRem(r.id)} style={{background:"none",border:"none",color:"#475569",cursor:"pointer",fontSize:16,padding:0,lineHeight:1}}>🗑️</button>
                </div>
              </div>
            );
          })}

          {/* Add reminder sheet */}
          {showRem&&(
            <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.75)",zIndex:100,display:"flex",alignItems:"flex-end"}} onClick={()=>setShowRem(false)}>
              <div style={{background:"#12101f",borderRadius:"24px 24px 0 0",padding:"24px 18px 36px",width:"100%",maxWidth:540,margin:"0 auto"}} onClick={e=>e.stopPropagation()}>
                <div style={{fontSize:16,fontWeight:700,color:ac,marginBottom:16}}>⏰ New Daily Reminder</div>
                <input value={newRem.label} onChange={e=>setNewRem(p=>({...p,label:e.target.value}))} placeholder="What's the reminder?" style={{...inputStyle,marginBottom:12}}/>
                <div style={{display:"flex",gap:10,marginBottom:12}}>
                  <div style={{flex:1}}>
                    <div style={{fontSize:11,color:"#64748b",marginBottom:5,textTransform:"uppercase",letterSpacing:"0.1em"}}>Time</div>
                    <input type="time" value={newRem.time} onChange={e=>setNewRem(p=>({...p,time:e.target.value}))} style={{...inputStyle}}/>
                  </div>
                  <div style={{flex:1}}>
                    <div style={{fontSize:11,color:"#64748b",marginBottom:5,textTransform:"uppercase",letterSpacing:"0.1em"}}>Repeat</div>
                    <select value={newRem.repeat} onChange={e=>setNewRem(p=>({...p,repeat:e.target.value}))} style={{...inputStyle,background:"#12101f"}}>
                      {["Every day","Weekdays","Weekends","Mon/Wed/Fri","Tue/Thu"].map(v=><option key={v} value={v}>{v}</option>)}
                    </select>
                  </div>
                </div>
                <div style={{display:"flex",flexWrap:"wrap",gap:6,marginBottom:14}}>
                  {ROUTINE_TAGS.map(t=>(
                    <button key={t.id} onClick={()=>setNewRem(p=>({...p,tag:t.id}))} style={{background:newRem.tag===t.id?`${t.color}33`:"rgba(255,255,255,0.05)",border:`1.5px solid ${newRem.tag===t.id?t.color:"rgba(255,255,255,0.1)"}`,borderRadius:100,padding:"5px 12px",fontSize:11,color:newRem.tag===t.id?t.color:"#64748b",cursor:"pointer",fontFamily:"inherit"}}>{t.icon} {t.label}</button>
                  ))}
                </div>
                <div style={{display:"flex",gap:8}}>
                  <button onClick={()=>setShowRem(false)} style={{flex:1,background:"rgba(255,255,255,0.06)",border:"none",borderRadius:14,padding:"13px",fontSize:14,color:"#64748b",cursor:"pointer",fontFamily:"inherit"}}>Cancel</button>
                  <button onClick={addRem} style={{flex:2,background:`linear-gradient(135deg,${ac},${ac}bb)`,border:"none",borderRadius:14,padding:"13px",fontSize:14,fontWeight:700,color:"white",cursor:"pointer",fontFamily:"inherit"}}>Set Reminder ✓</button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ═══ ADVICE ═══ */}
      {section==="advice"&&(
        <div style={{padding:"16px 14px 40px"}}>

          {/* Hero */}
          <div style={{background:`linear-gradient(135deg,${ac}18,${ac}08)`,border:`1px solid ${ac}33`,borderRadius:18,padding:"16px",marginBottom:18,display:"flex",alignItems:"center",gap:14}}>
            <span style={{fontSize:36}}>💡</span>
            <div>
              <div style={{fontSize:14,fontWeight:700,color:ac,marginBottom:3}}>Routine Advice for {yr}-Year-Olds</div>
              <div style={{fontSize:12,color:"rgba(255,255,255,0.4)",lineHeight:1.55}}>Science-backed tips to make daily life smoother</div>
            </div>
          </div>

          {/* AI tips button */}
          <button onClick={fetchAiTips} disabled={loadingAi} style={{width:"100%",background:loadingAi?"rgba(255,255,255,0.06)":`linear-gradient(135deg,${ac},${ac}cc)`,border:"none",borderRadius:14,padding:"13px",fontSize:14,fontWeight:700,color:"white",cursor:loadingAi?"not-allowed":"pointer",fontFamily:"inherit",marginBottom:18,display:"flex",alignItems:"center",justifyContent:"center",gap:8}}>
            {loadingAi
              ? <><span style={{display:"inline-block",animation:"spin 1s linear infinite"}}>✨</span> Getting personalized tips…</>
              : "✨ Get AI Tips for My " + yr + "-Year-Old"}
          </button>

          {/* Tips list */}
          {displayTips.map((tip,i)=>(
            <div key={i} style={{background:"rgba(255,255,255,0.04)",border:"1px solid rgba(255,255,255,0.08)",borderRadius:14,padding:"14px 16px",marginBottom:10,display:"flex",gap:12,alignItems:"flex-start"}}>
              <div style={{width:26,height:26,borderRadius:"50%",background:`linear-gradient(135deg,${ac},${ac}cc)`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,fontWeight:800,color:"white",flexShrink:0}}>{i+1}</div>
              <div style={{fontSize:14,color:"#cbd5e1",lineHeight:1.7}}>{tip}</div>
            </div>
          ))}

          {/* Routine templates */}
          <div style={{marginTop:22}}>
            <div style={{fontSize:11,letterSpacing:"0.18em",textTransform:"uppercase",color:"#475569",marginBottom:12}}>Routine Templates</div>
            {[
              {icon:"🌅",title:"Morning Routine",color:"#FBBF24",body:"Same wake time → open blinds immediately → protein breakfast → get dressed before screens → 10-min buffer before leaving"},
              {icon:"🌙",title:"Bedtime Ritual",color:"#6366F1",body:"30 min before: screens off → bath or wash → pajamas → 2 books → same song or phrase → lights out at same time every night"},
              {icon:"🍽️",title:"Peaceful Mealtimes",color:"#22C55E",body:"You decide what & when. Child decides how much. Sit together, no phones. Same seats. Never force, never bribe."},
              {icon:"🎒",title:"School Day Prep",color:"#3B82F6",body:"Pack bag + lay out clothes Sunday night → morning checklist visible → snack packed → 10 min early departure always"},
            ].map((r,i)=>(
              <div key={i} style={{background:`${r.color}12`,border:`1px solid ${r.color}33`,borderRadius:14,padding:"14px 16px",marginBottom:10}}>
                <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:6}}>
                  <span style={{fontSize:20}}>{r.icon}</span>
                  <div style={{fontSize:14,fontWeight:700,color:r.color}}>{r.title}</div>
                </div>
                <div style={{fontSize:13,color:"#94a3b8",lineHeight:1.7}}>{r.body}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      <style>{`
        @keyframes alarmPulse{from{opacity:1}to{opacity:0.75}}
        @keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
      `}</style>
    </div>
  );
}

function AgeScreen({ age, onBack }) {
  const [tab, setTab]       = useState("coach");
  const [animal, setAnimal] = useState(ANIMALS[0]);
  const [kidsMode, setKidsMode] = useState(false);
  const trialCtx = useTrialContext();
  const { color, emoji, yr, theme } = age;

  if (kidsMode) {
    return <KidsTalkScreen age={age} onBack={() => setKidsMode(false)}/>;
  }

  return (
    <div style={{ minHeight:"100vh", background:`linear-gradient(160deg,#0a0a14 0%,${age.bg} 60%,#0a0a14 100%)`, display:"flex", flexDirection:"column", fontFamily:"'Georgia',serif", color:"#f1f5f9" }}>

      {/* Header */}
      <div style={{ background:"rgba(10,10,20,0.97)", borderBottom:`1px solid ${color}33`, padding:"11px 14px", display:"flex", alignItems:"center", gap:10, position:"sticky", top:0, zIndex:20 }}>
        <button onClick={onBack} style={{ background:"rgba(255,255,255,0.06)", border:"none", borderRadius:8, color:"#94a3b8", padding:"7px 12px", cursor:"pointer", fontSize:12, fontFamily:"inherit", whiteSpace:"nowrap" }}>← Ages</button>
        <div style={{ flex:1, textAlign:"center" }}>
          <div style={{ fontSize:17, fontWeight:700, color }}>{emoji} {yr} Year Old</div>
          <div style={{ fontSize:10, color:"rgba(255,255,255,0.28)", marginTop:1 }}>{theme}</div>
        </div>
        {/* Hand to kid button */}
        <button onClick={() => { const t = trialCtx; if (t && !t.consume("kidsMode")) return; setKidsMode(true); }} style={{ background:`linear-gradient(135deg,#a78bfa,#ec4899)`, border:"none", borderRadius:100, padding:"7px 12px", cursor:"pointer", fontSize:11, fontWeight:700, color:"white", fontFamily:"inherit", whiteSpace:"nowrap", boxShadow:"0 0 16px rgba(167,139,250,0.4)" }}>
          🌈 Kid's Corner
        </button>
      </div>

      {/* Tabs */}
      <div style={{ background:"rgba(10,10,20,0.85)", borderBottom:`1px solid ${color}22`, padding:"8px 14px", display:"flex", gap:8 }}>
        {[
          { id:"coach",   label:`${animal.emoji} Ask ${animal.name}` },
          { id:"toolkit", label:"📖 Parent Guide" },
          { id:"planner", label:"🗓️ Mom's Hub" },
        ].map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} style={{ flex:1, background: tab === t.id ? `${color}22` : "rgba(255,255,255,0.04)", border:`1.5px solid ${tab === t.id ? color : "rgba(255,255,255,0.08)"}`, borderRadius:100, padding:"8px 0", fontSize:12, fontWeight: tab === t.id ? 700 : 400, color: tab === t.id ? color : "#64748b", cursor:"pointer", fontFamily:"inherit", transition:"all 0.2s" }}>{t.label}</button>
        ))}
      </div>

      {/* Animal reveal banner — only shows after age is picked */}
      {tab === "coach" && (
        <div style={{
          background:`linear-gradient(135deg,${color}18,${color}08)`,
          borderBottom:`1px solid ${color}22`,
          padding:"14px 16px 10px",
          display:"flex", alignItems:"center", gap:14,
        }}>
          {/* Selected animal preview */}
          <div style={{ animation:"aFloat 4s ease-in-out infinite", flexShrink:0 }}>
            <AnimalSVG id={animal.id} color={animal.color} speaking={false} blinking={false} size={64}/>
          </div>
          <div style={{ flex:1, minWidth:0 }}>
            <div style={{ fontSize:14, fontWeight:700, color:animal.color }}>
              {animal.emoji} {animal.name} the {animal.species}
            </div>
            <div style={{ fontSize:11, color:"rgba(255,255,255,0.35)", marginTop:2, lineHeight:1.4 }}>
              Your guide for {yr}-year-olds · Tap below to change
            </div>
          </div>
          <style>{`@keyframes aFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}`}</style>
        </div>
      )}

      {/* Animal picker (coach tab only) */}
      {tab === "coach" && <AnimalPicker current={animal} onSelect={setAnimal}/>}

      {/* Content */}
      <div style={{ flex:1, display:"flex", flexDirection:"column", overflow:"hidden" }}>
        {tab === "coach"   && <Coach age={age} animal={animal}/>}
        {tab === "toolkit" && <div style={{ flex:1, overflowY:"auto" }}><Toolkit age={age} animal={animal}/></div>}
        {tab === "planner" && <div style={{ flex:1, overflowY:"auto" }}><MomCommandCenter age={age}/></div>}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────
// HOME
// ─────────────────────────────────────────────────────────────────
// ─────────────────────────────────────────────────────────────────
// TRADEMARK & IP PROTECTION DROPDOWN
// ─────────────────────────────────────────────────────────────────
function TrademarkDropdown() {
  const [open, setOpen] = useState(false);

  const sections = [
    {
      icon:"™️",
      heading:"Trademark Notice",
      body:"Understanding Your Child™ is a trademark of its respective owner. The name, logo, animal characters (Benny™, Koko™, Rex™, Pip™, Leo™, Axie™), app design, and all associated branding are proprietary and may not be used, copied, or imitated without express written permission.",
    },
    {
      icon:"©",
      heading:"Copyright Protection",
      body:"All content within this application — including but not limited to text, AI-generated responses, artwork, SVG character illustrations, sound designs, song lyrics presentations, UI layout, and code — is protected under United States Copyright Law (Title 17, U.S. Code) and applicable international copyright treaties.",
    },
    {
      icon:"🚫",
      heading:"What is strictly prohibited",
      body:"You may NOT: copy, reproduce, distribute, modify, reverse engineer, decompile, create derivative works from, sell, sublicense, or transfer any part of this application or its content without prior written authorization from the owner.",
    },
    {
      icon:"💻",
      heading:"No unauthorized redistribution",
      body:"This application may not be repackaged, rebranded, resold, or deployed as your own product. Hosting a modified or unmodified version of this app without permission constitutes copyright infringement and may result in legal action.",
    },
    {
      icon:"🤖",
      heading:"AI-generated content ownership",
      body:"AI-generated content produced within this app in response to user input is session-based and not stored. The prompts, system design, character personalities, and app architecture that produce such content remain the intellectual property of the app owner.",
    },
    {
      icon:"⚖️",
      heading:"Legal action",
      body:"Unauthorized use, theft, or modification of this application or its intellectual property may result in civil and/or criminal penalties under applicable U.S. and international law, including the Digital Millennium Copyright Act (DMCA).",
    },
  ];

  return (
    <div style={{
      maxWidth:480, margin:"10px auto 0",
      borderRadius:16, overflow:"hidden",
      border:`1.5px solid ${open ? "#8B5CF688" : "rgba(255,255,255,0.08)"}`,
      transition:"border-color 0.3s",
    }}>
      {/* Toggle */}
      <button
        onClick={() => setOpen(o => !o)}
        style={{
          width:"100%",
          background: open ? "rgba(139,92,246,0.08)" : "rgba(255,255,255,0.04)",
          border:"none", padding:"13px 18px", cursor:"pointer",
          display:"flex", alignItems:"center", justifyContent:"space-between", gap:10,
          fontFamily:"inherit", transition:"background 0.3s",
        }}
      >
        <div style={{ display:"flex", alignItems:"center", gap:8 }}>
          <span style={{ fontSize:18 }}>™️</span>
          <span style={{
            fontSize:12, fontWeight:700,
            color: open ? "#8B5CF6" : "#64748b",
            letterSpacing:"0.06em", textTransform:"uppercase",
            transition:"color 0.3s",
          }}>
            Trademark &amp; Intellectual Property Rights
          </span>
        </div>
        <div style={{
          width:22, height:22, borderRadius:"50%",
          background: open ? "rgba(139,92,246,0.15)" : "rgba(255,255,255,0.06)",
          border:`1px solid ${open ? "#8B5CF666" : "rgba(255,255,255,0.1)"}`,
          display:"flex", alignItems:"center", justifyContent:"center",
          transition:"all 0.3s", flexShrink:0,
        }}>
          <span style={{
            fontSize:12, color: open ? "#8B5CF6" : "#64748b",
            display:"inline-block",
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
            transition:"transform 0.3s", lineHeight:1,
          }}>▼</span>
        </div>
      </button>

      {/* Content */}
      <div style={{
        maxHeight: open ? "1000px" : "0px",
        overflow:"hidden",
        transition:"max-height 0.5s cubic-bezier(0.4,0,0.2,1)",
      }}>
        <div style={{
          padding:"4px 18px 18px",
          background:"rgba(0,0,0,0.2)",
          borderTop:"1px solid rgba(255,255,255,0.05)",
        }}>
          {/* Accent bar */}
          <div style={{
            width:40, height:2, borderRadius:2,
            background:"linear-gradient(90deg,#8B5CF6,#EC4899)",
            margin:"12px 0 14px",
          }}/>

          {/* Law badge */}
          <div style={{
            background:"rgba(139,92,246,0.10)",
            border:"1px solid rgba(139,92,246,0.25)",
            borderRadius:12, padding:"10px 14px", marginBottom:14,
            display:"flex", alignItems:"center", gap:10,
          }}>
            <span style={{fontSize:20}}>⚖️</span>
            <div>
              <div style={{fontSize:12, fontWeight:700, color:"#8B5CF6"}}>
                Protected Under U.S. &amp; International Law
              </div>
              <div style={{fontSize:11, color:"#64748b", lineHeight:1.5, marginTop:2}}>
                Title 17 U.S. Code · DMCA · Lanham Act (Trademarks) · WIPO Treaties
              </div>
            </div>
          </div>

          {sections.map((item, i) => (
            <div key={i} style={{
              display:"flex", gap:12, marginBottom:14, alignItems:"flex-start",
              animation: open ? `disclaimerFadeIn 0.4s ${i*0.06}s both` : "none",
            }}>
              <div style={{
                width:32, height:32, borderRadius:10, flexShrink:0,
                background:"rgba(139,92,246,0.10)",
                border:"1px solid rgba(139,92,246,0.22)",
                display:"flex", alignItems:"center", justifyContent:"center",
                fontSize:15,
              }}>
                {item.icon}
              </div>
              <div>
                <div style={{fontSize:12, fontWeight:700, color:"#94a3b8", marginBottom:3}}>
                  {item.heading}
                </div>
                <div style={{fontSize:12, color:"#475569", lineHeight:1.75}}>
                  {item.body}
                </div>
              </div>
            </div>
          ))}

          {/* Core statement */}
          <div style={{
            background:"rgba(139,92,246,0.08)",
            border:"1px solid rgba(139,92,246,0.2)",
            borderRadius:12, padding:"12px 14px", marginBottom:14,
          }}>
            <div style={{fontSize:12, fontWeight:700, color:"#8B5CF6", marginBottom:4}}>
              ™️ Understanding Your Child™ — All Rights Reserved
            </div>
            <div style={{fontSize:12, color:"#64748b", lineHeight:1.7}}>
              © 2025 Understanding Your Child™. Unauthorized copying, modification, reverse engineering, redistribution, or commercial use of this application or any of its components is strictly prohibited and may result in legal action.
            </div>
          </div>

          {/* Close */}
          <button
            onClick={() => setOpen(false)}
            style={{
              width:"100%",
              background:"linear-gradient(135deg,#8B5CF6,#EC4899)",
              border:"none", borderRadius:12,
              padding:"11px", fontSize:13, fontWeight:700,
              color:"white", cursor:"pointer", fontFamily:"inherit",
              boxShadow:"0 0 20px rgba(139,92,246,0.35)",
            }}
          >
            ✓ Acknowledged — Close
          </button>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────
// COPPA COMPLIANCE DROPDOWN
// ─────────────────────────────────────────────────────────────────
function CoppaDropdown() {
  const [open, setOpen] = useState(false);

  const sections = [
    {
      icon:"👶",
      heading:"Who is COPPA?",
      body:"COPPA stands for the Children's Online Privacy Protection Act — a United States federal law enforced by the Federal Trade Commission (FTC). It protects the online privacy of children under the age of 13.",
    },
    {
      icon:"📋",
      heading:"What information we collect",
      body:"This app does NOT collect, store, or share any personal information from children. No accounts are created. No names, emails, addresses, or photos are collected. Conversations with AI animal characters are not stored or transmitted beyond the immediate session.",
    },
    {
      icon:"🎤",
      heading:"Microphone use",
      body:"The microphone is used ONLY when a parent or child actively taps the mic button to speak. Audio is processed in real time to generate a response and is never recorded, stored, saved, or shared with any third party.",
    },
    {
      icon:"👨‍👩‍👧",
      heading:"Parental consent & control",
      body:"This app is designed to be used by parents WITH their children — not by children independently. Parents are present during all interactions. No child should use this app without a parent or guardian present.",
    },
    {
      icon:"🤖",
      heading:"AI interactions",
      body:"AI-generated responses are produced by Anthropic's Claude. Conversation content is sent to Anthropic's API to generate replies but is subject to Anthropic's own privacy policy. We do not retain or log conversation data on our end.",
    },
    {
      icon:"📧",
      heading:"Contact for privacy concerns",
      body:"If you have questions about this app's data practices or COPPA compliance, please contact us. Parents may request information about what data (if any) has been collected and request deletion at any time.",
    },
  ];

  return (
    <div style={{
      maxWidth:480, margin:"10px auto 0",
      borderRadius:16, overflow:"hidden",
      border:`1.5px solid ${open ? "#F9731688" : "rgba(255,255,255,0.08)"}`,
      transition:"border-color 0.3s",
    }}>
      {/* Toggle */}
      <button
        onClick={() => setOpen(o => !o)}
        style={{
          width:"100%",
          background: open ? "rgba(249,115,22,0.08)" : "rgba(255,255,255,0.04)",
          border:"none", padding:"13px 18px", cursor:"pointer",
          display:"flex", alignItems:"center", justifyContent:"space-between", gap:10,
          fontFamily:"inherit", transition:"background 0.3s",
        }}
      >
        <div style={{ display:"flex", alignItems:"center", gap:8 }}>
          <span style={{ fontSize:18 }}>🛡️</span>
          <span style={{
            fontSize:12, fontWeight:700,
            color: open ? "#F97316" : "#64748b",
            letterSpacing:"0.06em", textTransform:"uppercase",
            transition:"color 0.3s",
          }}>
            COPPA Privacy Policy &amp; Compliance
          </span>
        </div>
        <div style={{
          width:22, height:22, borderRadius:"50%",
          background: open ? "rgba(249,115,22,0.15)" : "rgba(255,255,255,0.06)",
          border:`1px solid ${open ? "#F9731666" : "rgba(255,255,255,0.1)"}`,
          display:"flex", alignItems:"center", justifyContent:"center",
          transition:"all 0.3s", flexShrink:0,
        }}>
          <span style={{
            fontSize:12, color: open ? "#F97316" : "#64748b",
            display:"inline-block",
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
            transition:"transform 0.3s", lineHeight:1,
          }}>▼</span>
        </div>
      </button>

      {/* Content */}
      <div style={{
        maxHeight: open ? "900px" : "0px",
        overflow:"hidden",
        transition:"max-height 0.5s cubic-bezier(0.4,0,0.2,1)",
      }}>
        <div style={{
          padding:"4px 18px 18px",
          background:"rgba(0,0,0,0.2)",
          borderTop:"1px solid rgba(255,255,255,0.05)",
        }}>
          {/* Accent bar */}
          <div style={{
            width:40, height:2, borderRadius:2,
            background:"linear-gradient(90deg,#F97316,#FBBF24)",
            margin:"12px 0 14px",
          }}/>

          {/* FTC badge */}
          <div style={{
            background:"rgba(249,115,22,0.10)",
            border:"1px solid rgba(249,115,22,0.25)",
            borderRadius:12, padding:"10px 14px", marginBottom:14,
            display:"flex", alignItems:"center", gap:10,
          }}>
            <span style={{fontSize:20}}>🇺🇸</span>
            <div>
              <div style={{fontSize:12,fontWeight:700,color:"#F97316"}}>
                Federal Trade Commission (FTC) — COPPA
              </div>
              <div style={{fontSize:11,color:"#64748b",lineHeight:1.5,marginTop:2}}>
                Children's Online Privacy Protection Act · 15 U.S.C. §§ 6501–6506
              </div>
            </div>
          </div>

          {sections.map((item, i) => (
            <div key={i} style={{
              display:"flex", gap:12, marginBottom:14, alignItems:"flex-start",
              animation: open ? `disclaimerFadeIn 0.4s ${i*0.06}s both` : "none",
            }}>
              <div style={{
                width:32, height:32, borderRadius:10, flexShrink:0,
                background:"rgba(249,115,22,0.10)",
                border:"1px solid rgba(249,115,22,0.22)",
                display:"flex", alignItems:"center", justifyContent:"center",
                fontSize:15,
              }}>
                {item.icon}
              </div>
              <div>
                <div style={{fontSize:12, fontWeight:700, color:"#94a3b8", marginBottom:3}}>
                  {item.heading}
                </div>
                <div style={{fontSize:12, color:"#475569", lineHeight:1.75}}>
                  {item.body}
                </div>
              </div>
            </div>
          ))}

          {/* Key statement */}
          <div style={{
            background:"rgba(34,197,94,0.08)",
            border:"1px solid rgba(34,197,94,0.2)",
            borderRadius:12, padding:"12px 14px", marginBottom:14,
          }}>
            <div style={{fontSize:12,fontWeight:700,color:"#22C55E",marginBottom:4}}>
              ✅ Our core commitment
            </div>
            <div style={{fontSize:12,color:"#64748b",lineHeight:1.7}}>
              We do not collect personal information from children under 13. We do not sell, share, or monetize any user data. This app contains no ads, no tracking, and no third-party analytics.
            </div>
          </div>

          {/* Close button */}
          <button
            onClick={() => setOpen(false)}
            style={{
              width:"100%",
              background:"linear-gradient(135deg,#F97316,#FBBF24)",
              border:"none", borderRadius:12,
              padding:"11px", fontSize:13, fontWeight:700,
              color:"white", cursor:"pointer", fontFamily:"inherit",
              boxShadow:"0 0 20px rgba(249,115,22,0.3)",
            }}
          >
            ✓ Understood — Close
          </button>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────
// DISCLAIMER DROPDOWN
// ─────────────────────────────────────────────────────────────────
function DisclaimerDropdown() {
  const [open, setOpen] = useState(false);

  return (
    <div style={{
      maxWidth:480, margin:"16px auto 0",
      borderRadius:16,
      overflow:"hidden",
      border:`1.5px solid ${open ? "#F59E0B88" : "rgba(255,255,255,0.08)"}`,
      transition:"border-color 0.3s",
    }}>

      {/* Toggle button — always visible */}
      <button
        onClick={() => setOpen(o => !o)}
        style={{
          width:"100%",
          background: open
            ? "linear-gradient(135deg,#1a120000,#2a1a0088)"
            : "rgba(255,255,255,0.04)",
          border:"none",
          padding:"13px 18px",
          cursor:"pointer",
          display:"flex",
          alignItems:"center",
          justifyContent:"space-between",
          gap:10,
          fontFamily:"inherit",
          transition:"background 0.3s",
        }}
      >
        <div style={{ display:"flex", alignItems:"center", gap:8 }}>
          <span style={{ fontSize:18 }}>⚠️</span>
          <span style={{
            fontSize:12, fontWeight:700,
            color: open ? "#F59E0B" : "#64748b",
            letterSpacing:"0.06em", textTransform:"uppercase",
            transition:"color 0.3s",
          }}>
            AI Disclaimer &amp; Liability Notice
          </span>
        </div>
        <div style={{
          width:22, height:22, borderRadius:"50%",
          background: open ? "#F59E0B22" : "rgba(255,255,255,0.06)",
          border:`1px solid ${open ? "#F59E0B66" : "rgba(255,255,255,0.1)"}`,
          display:"flex", alignItems:"center", justifyContent:"center",
          transition:"all 0.3s",
          flexShrink:0,
        }}>
          <span style={{
            fontSize:12, color: open ? "#F59E0B" : "#64748b",
            display:"inline-block",
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
            transition:"transform 0.3s",
            lineHeight:1,
          }}>▼</span>
        </div>
      </button>

      {/* Collapsible content */}
      <div style={{
        maxHeight: open ? "600px" : "0px",
        overflow:"hidden",
        transition:"max-height 0.45s cubic-bezier(0.4,0,0.2,1)",
      }}>
        <div style={{
          padding:"4px 18px 18px",
          background:"rgba(0,0,0,0.2)",
          borderTop:"1px solid rgba(255,255,255,0.05)",
        }}>
          {/* Divider accent */}
          <div style={{
            width:40, height:2, borderRadius:2,
            background:"linear-gradient(90deg,#F59E0B,#EC4899)",
            margin:"12px 0 14px",
          }}/>

          {[
            {
              icon:"🤖",
              heading:"This app is AI-generated",
              body:"All content, advice, coaching responses, animal character interactions, and recommendations are produced by artificial intelligence (Claude by Anthropic) and are provided for informational and entertainment purposes only.",
            },
            {
              icon:"⚠️",
              heading:"AI can make mistakes",
              body:"The information provided may be inaccurate, incomplete, or not applicable to your specific situation. Child development, health, and parenting are complex topics that vary greatly by individual circumstance.",
            },
            {
              icon:"🚫",
              heading:"We are not liable",
              body:"We are not responsible for any decisions made, actions taken, or outcomes resulting from use of this application. Use of this app is entirely at your own risk.",
            },
            {
              icon:"🏥",
              heading:"Not a substitute for professional advice",
              body:"This app does not provide medical, psychological, or mental health advice, diagnosis, or treatment. Always consult a qualified healthcare provider, pediatrician, or licensed mental health professional for concerns about your child's health, development, or wellbeing.",
            },
          ].map((item, i) => (
            <div key={i} style={{
              display:"flex", gap:12, marginBottom:14,
              alignItems:"flex-start",
              animation: open ? `disclaimerFadeIn 0.4s ${i*0.07}s both` : "none",
            }}>
              <div style={{
                width:32, height:32, borderRadius:10, flexShrink:0,
                background:"rgba(245,158,11,0.12)",
                border:"1px solid rgba(245,158,11,0.25)",
                display:"flex", alignItems:"center", justifyContent:"center",
                fontSize:15,
              }}>
                {item.icon}
              </div>
              <div>
                <div style={{ fontSize:12, fontWeight:700, color:"#94a3b8", marginBottom:3 }}>
                  {item.heading}
                </div>
                <div style={{ fontSize:12, color:"#475569", lineHeight:1.75 }}>
                  {item.body}
                </div>
              </div>
            </div>
          ))}

          {/* Agree button */}
          <button
            onClick={() => setOpen(false)}
            style={{
              width:"100%", marginTop:4,
              background:"linear-gradient(135deg,#F59E0B,#EC4899)",
              border:"none", borderRadius:12,
              padding:"11px", fontSize:13, fontWeight:700,
              color:"white", cursor:"pointer", fontFamily:"inherit",
              boxShadow:"0 0 20px rgba(245,158,11,0.3)",
            }}
          >
            ✓ I Understand — Close
          </button>
        </div>
      </div>

      <style>{`
        @keyframes disclaimerFadeIn {
          from { opacity:0; transform:translateY(6px); }
          to   { opacity:1; transform:translateY(0); }
        }
      `}</style>
    </div>
  );
}

function HomeScreen({ onSelectAge }) {
  return (
    <div style={{ minHeight:"100vh", background:"linear-gradient(160deg,#0a0a14 0%,#0f0a1e 50%,#0a0a14 100%)", fontFamily:"'Georgia',serif", color:"#f1f5f9" }}>
      <div style={{ maxWidth:640, margin:"0 auto", padding:"44px 16px 40px" }}>

        <div style={{ textAlign:"center", marginBottom:32 }}>
          <div style={{ fontSize:11, letterSpacing:"0.3em", textTransform:"uppercase", color:"#475569", marginBottom:10 }}>
            Your parenting companion
          </div>
          <h1 style={{ fontSize:"clamp(1.9rem,6vw,2.8rem)", fontWeight:400, lineHeight:1.15, margin:"0 0 12px", background:"linear-gradient(135deg,#fbbf24,#f97316,#ec4899)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>
            Understanding<br/>Your Child™
          </h1>
          <p style={{ color:"#64748b", maxWidth:320, margin:"0 auto", fontSize:13, lineHeight:1.65 }}>
            Pick your child's age to meet their animal guide and get expert coaching — just for that age.
          </p>
        </div>

        <div style={{ fontSize:11, letterSpacing:"0.2em", textTransform:"uppercase", color:"#475569", textAlign:"center", marginBottom:12 }}>My child is…</div>

        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(110px,1fr))", gap:9 }}>
          {AGES.map(age => (
            <button key={age.yr} onClick={() => onSelectAge(age)}
              style={{ background:`linear-gradient(135deg,${age.color}18,${age.color}08)`, border:`1.5px solid ${age.color}44`, borderRadius:14, padding:"13px 10px", cursor:"pointer", textAlign:"left", transition:"all 0.18s", color:"#f1f5f9", fontFamily:"inherit" }}
              onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.05)"; e.currentTarget.style.borderColor = age.color; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.borderColor = `${age.color}44`; }}
            >
              <div style={{ fontSize:22, marginBottom:4 }}>{age.emoji}</div>
              <div style={{ fontWeight:700, fontSize:16, color:age.color }}>{age.yr} <span style={{ fontSize:11, fontWeight:400, color:"#94a3b8" }}>yr</span></div>
              <div style={{ fontSize:10, color:"#64748b", marginTop:2, lineHeight:1.4 }}>{age.theme.split(",")[0]}</div>
            </button>
          ))}
        </div>

        {/* Footer badge */}
        <div style={{
          marginTop:28, borderTop:"1px solid rgba(255,255,255,0.05)", paddingTop:20,
          textAlign:"center",
        }}>
          {/* Badge row */}
          <div style={{ display:"flex", justifyContent:"center", gap:8, flexWrap:"wrap", marginBottom:12 }}>
            {[
              { icon:"✅", label:"Kid Safe",           color:"#22C55E" },
              { icon:"💛", label:"Parent Approved",    color:"#FBBF24" },
              { icon:"🤖", label:"AI Powered",          color:"#A78BFA" },
              { icon:"🔒", label:"Private & Secure",    color:"#3B82F6" },
              { icon:"🛡️", label:"COPPA Aware",         color:"#F97316" },
              { icon:"™️",  label:"Trademarked",          color:"#8B5CF6" },
            ].map(b => (
              <div key={b.label} style={{
                display:"inline-flex", alignItems:"center", gap:6,
                background:`${b.color}18`,
                border:`1.5px solid ${b.color}44`,
                borderRadius:100, padding:"7px 16px",
              }}>
                <span style={{ fontSize:16 }}>{b.icon}</span>
                <span style={{ fontSize:12, fontWeight:700, color:b.color, letterSpacing:"0.05em" }}>{b.label}</span>
              </div>
            ))}
          </div>

          {/* Tagline */}
          <div style={{ fontSize:13, color:"#475569", lineHeight:1.7, maxWidth:360, margin:"0 auto 8px" }}>
            Designed to be safe, fun, and educational for children and parents alike — powered by AI to give real, personalized guidance every time.
          </div>

          {/* Collapsible Disclaimer */}
          <DisclaimerDropdown />

          {/* Trademark & IP */}
          <TrademarkDropdown />

          {/* COPPA Compliance */}
          <CoppaDropdown />

          {/* Small print */}
          <div style={{ fontSize:10, color:"#1e293b", lineHeight:1.6, textAlign:"center", marginTop:14 }}>
            Understanding Your Child™ · © 2025 · All Rights Reserved · Unauthorized copying, modification, or redistribution strictly prohibited.
          </div>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────
// FREE TRIAL SYSTEM
// ─────────────────────────────────────────────────────────────────
const TRIAL_LIMITS = {
  aiMessages:   5,   // free AI coach/animal chat replies
  ageScreens:   3,   // free age screens they can explore
  songPlays:    3,   // free song sing-alongs
  kidsMode:     2,   // free Kids Corner sessions
};

// Trial context — shared across the whole app
const TrialContext = React.createContext(null);

function useTrialContext() {
  return React.useContext(TrialContext);
}

// Trial gate — shows upgrade wall when limit hit
function TrialGate({ feature, children, fallback }) {
  const trial = useTrialContext();
  if (!trial) return children;
  const { canUse } = trial;
  return canUse(feature) ? children : (fallback || null);
}

// Upgrade wall modal
function UpgradeWall({ feature, onClose }) {
  const featureLabels = {
    aiMessages:  { icon:"🐻", label:"AI Coaching Messages",  desc:"You've used your 5 free AI responses. Upgrade to chat with the animal coaches unlimited!" },
    ageScreens:  { icon:"📅", label:"Age Screens",           desc:"You've explored 3 ages for free. Upgrade to access all 18 age guides!" },
    songPlays:   { icon:"🎵", label:"Sing-Along Songs",      desc:"You've used your 3 free song sing-alongs. Upgrade to unlock all songs!" },
    kidsMode:    { icon:"🌈", label:"Kid's Corner",          desc:"You've used your 2 free Kids Corner sessions. Upgrade for unlimited animal chats!" },
  };
  const info = featureLabels[feature] || { icon:"⭐", label:"Premium Feature", desc:"Upgrade to unlock full access!" };

  return (
    <div style={{
      position:"fixed", inset:0, zIndex:1000,
      background:"rgba(0,0,0,0.85)",
      display:"flex", alignItems:"center", justifyContent:"center",
      padding:"20px", fontFamily:"'Georgia',serif",
    }}>
      <div style={{
        background:"linear-gradient(160deg,#12101f,#1a1535)",
        border:"1.5px solid rgba(167,139,250,0.4)",
        borderRadius:24, padding:"32px 24px",
        maxWidth:380, width:"100%", textAlign:"center",
        boxShadow:"0 0 60px rgba(167,139,250,0.25)",
        animation:"popIn 0.4s cubic-bezier(0.175,0.885,0.32,1.275)",
      }}>
        {/* Icon */}
        <div style={{ fontSize:52, marginBottom:12 }}>{info.icon}</div>

        {/* Trial used badge */}
        <div style={{
          display:"inline-flex", alignItems:"center", gap:6,
          background:"rgba(239,68,68,0.15)", border:"1px solid rgba(239,68,68,0.3)",
          borderRadius:100, padding:"5px 14px", marginBottom:16,
        }}>
          <span style={{fontSize:12, color:"#fca5a5", fontWeight:700}}>🔒 Free Trial Limit Reached</span>
        </div>

        <h2 style={{
          fontSize:20, fontWeight:700, margin:"0 0 10px",
          background:"linear-gradient(135deg,#fbbf24,#ec4899,#a78bfa)",
          WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent",
        }}>
          Unlock Full Access
        </h2>

        <p style={{ fontSize:13, color:"#64748b", lineHeight:1.7, marginBottom:20 }}>
          {info.desc}
        </p>

        {/* What's included */}
        <div style={{
          background:"rgba(255,255,255,0.04)",
          border:"1px solid rgba(255,255,255,0.08)",
          borderRadius:16, padding:"14px 16px", marginBottom:20, textAlign:"left",
        }}>
          <div style={{fontSize:11, fontWeight:700, color:"#a78bfa", letterSpacing:"0.1em", textTransform:"uppercase", marginBottom:10}}>
            Full version includes
          </div>
          {[
            "🐻 Unlimited AI coaching for all 18 ages",
            "🌈 Unlimited Kids Corner animal chats",
            "🎵 All sing-along songs unlocked",
            "📅 Full calendar & reminder system",
            "💡 AI-powered routine advice",
            "🛠️ Complete parent toolkit",
            "™️ Understanding Your Child™ — all features",
          ].map((item, i) => (
            <div key={i} style={{display:"flex", alignItems:"center", gap:8, marginBottom:7}}>
              <div style={{width:5, height:5, borderRadius:"50%", background:"#a78bfa", flexShrink:0}}/>
              <span style={{fontSize:12, color:"#94a3b8"}}>{item}</span>
            </div>
          ))}
        </div>

        {/* CTA buttons */}
        <button style={{
          width:"100%", marginBottom:10,
          background:"linear-gradient(135deg,#f97316,#ec4899)",
          border:"none", borderRadius:14, padding:"15px",
          fontSize:16, fontWeight:800, color:"white",
          cursor:"pointer", fontFamily:"inherit",
          boxShadow:"0 0 30px rgba(249,115,22,0.4)",
          animation:"ctaPulse 2s ease-in-out infinite",
        }}>
          🚀 Get Full Access — Try Free
        </button>

        <button style={{
          width:"100%", marginBottom:14,
          background:"rgba(255,255,255,0.06)",
          border:"1px solid rgba(255,255,255,0.1)",
          borderRadius:14, padding:"12px",
          fontSize:13, color:"#64748b",
          cursor:"pointer", fontFamily:"inherit",
        }}>
          📧 Join Waitlist for Early Access
        </button>

        {/* Continue with trial */}
        <button onClick={onClose} style={{
          background:"none", border:"none",
          fontSize:12, color:"#334155",
          cursor:"pointer", fontFamily:"inherit",
          textDecoration:"underline",
        }}>
          Continue with limited trial
        </button>

        {/* Trial counter reminder */}
        <div style={{marginTop:14, fontSize:11, color:"#1e293b"}}>
          Understanding Your Child™ · Free Trial
        </div>
      </div>

      <style>{`
        @keyframes popIn { from{transform:scale(0.8);opacity:0} to{transform:scale(1);opacity:1} }
        @keyframes ctaPulse { 0%,100%{box-shadow:0 0 30px rgba(249,115,22,0.4)} 50%{box-shadow:0 0 50px rgba(249,115,22,0.7)} }
      `}</style>
    </div>
  );
}

// Trial banner — always visible at top showing usage
function TrialBanner() {
  const trial = useTrialContext();
  if (!trial) return null;
  const { usage, isFullAccess } = trial;
  if (isFullAccess) return null;

  const remaining = TRIAL_LIMITS.aiMessages - usage.aiMessages;
  const pct = Math.max(0, remaining / TRIAL_LIMITS.aiMessages);

  return (
    <div style={{
      background:"linear-gradient(90deg,rgba(249,115,22,0.15),rgba(167,139,250,0.15))",
      borderBottom:"1px solid rgba(249,115,22,0.25)",
      padding:"8px 16px",
      display:"flex", alignItems:"center", gap:10,
      zIndex:15,
    }}>
      <span style={{fontSize:14}}>⭐</span>
      <div style={{flex:1}}>
        <div style={{display:"flex", justifyContent:"space-between", marginBottom:3}}>
          <span style={{fontSize:11, color:"#94a3b8", fontWeight:600}}>Free Trial</span>
          <span style={{fontSize:11, color: remaining <= 1 ? "#EF4444" : "#F97316", fontWeight:700}}>
            {remaining} AI {remaining === 1 ? "reply" : "replies"} left
          </span>
        </div>
        {/* Progress bar */}
        <div style={{height:3, background:"rgba(255,255,255,0.08)", borderRadius:2, overflow:"hidden"}}>
          <div style={{
            height:"100%", borderRadius:2,
            width:`${pct * 100}%`,
            background: pct > 0.4 ? "linear-gradient(90deg,#F97316,#FBBF24)" : "linear-gradient(90deg,#EF4444,#F97316)",
            transition:"width 0.4s ease",
          }}/>
        </div>
      </div>
      <button style={{
        background:"linear-gradient(135deg,#f97316,#ec4899)",
        border:"none", borderRadius:100, padding:"5px 12px",
        fontSize:11, fontWeight:700, color:"white",
        cursor:"pointer", fontFamily:"inherit", whiteSpace:"nowrap",
      }}>
        Upgrade ✨
      </button>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────
// ROOT WITH TRIAL PROVIDER
// ─────────────────────────────────────────────────────────────────
export default function App() {
  const [selectedAge,   setSelectedAge]   = useState(null);
  const [upgradeWall,   setUpgradeWall]   = useState(null);  // feature key or null
  const [isFullAccess,  setIsFullAccess]  = useState(false);
  const [usage, setUsage] = useState({
    aiMessages:  0,
    ageScreens:  0,
    songPlays:   0,
    kidsMode:    0,
    agesVisited: new Set(),
  });

  // Check if a feature can be used, and track it
  const canUse = (feature, id = null) => {
    if (isFullAccess) return true;
    if (feature === "ageScreens") {
      // Each unique age only counts once
      if (usage.agesVisited.has(id)) return true;
      return usage.ageScreens < TRIAL_LIMITS.ageScreens;
    }
    return usage[feature] < TRIAL_LIMITS[feature];
  };

  const consume = (feature, id = null) => {
    if (isFullAccess) return true;
    if (!canUse(feature, id)) {
      setUpgradeWall(feature);
      return false;
    }
    setUsage(prev => {
      const next = { ...prev };
      if (feature === "ageScreens" && id && !prev.agesVisited.has(id)) {
        next.agesVisited = new Set([...prev.agesVisited, id]);
        next.ageScreens = prev.ageScreens + 1;
      } else {
        next[feature] = (prev[feature] || 0) + 1;
      }
      return next;
    });
    return true;
  };

  const trialValue = { canUse, consume, usage, isFullAccess, setUpgradeWall };

  const handleSelectAge = (age) => {
    if (consume("ageScreens", age.yr)) {
      setSelectedAge(age);
    }
  };

  return (
    <TrialContext.Provider value={trialValue}>
      {/* Upgrade wall overlay */}
      {upgradeWall && (
        <UpgradeWall feature={upgradeWall} onClose={() => setUpgradeWall(null)}/>
      )}

      {/* Trial banner */}
      <TrialBanner />

      {/* App content */}
      {selectedAge
        ? <AgeScreen age={selectedAge} onBack={() => setSelectedAge(null)}/>
        : <HomeScreen onSelectAge={handleSelectAge}/>
      }
    </TrialContext.Provider>
  );
}

