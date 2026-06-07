const idioms = [
  {
    id: 1,
    idiom: "Break the ice",
    meaning: "To initiate conversation in a social setting, reducing tension or awkwardness",
    origin: "From the age of sailing ships. Ice would form around harbors, and smaller 'icebreaker' ships would break the ice to clear a path for larger vessels — metaphorically paving the way for smoother interaction.",
    example: "At the team retreat, Sarah told a funny story to break the ice with the new colleagues.",
    options: [
      "To initiate conversation in a social setting",
      "To physically break frozen water",
      "To end a relationship abruptly",
      "To smash something valuable"
    ],
    correct: 0,
    emoji: "🧊"
  },
  {
    id: 2,
    idiom: "Bite the bullet",
    meaning: "To endure a painful or unpleasant situation with courage",
    origin: "In the 1800s, battlefield surgeons would give wounded soldiers a bullet to bite on during surgery without anesthesia — the soft lead would take the pressure of their teeth and distract from the pain.",
    example: "I hate going to the dentist, but I'll have to bite the bullet and make an appointment.",
    options: [
      "To eat something very spicy",
      "To endure a painful situation with courage",
      "To destroy a weapon",
      "To speak angrily at someone"
    ],
    correct: 1,
    emoji: "💪"
  },
  {
    id: 3,
    idiom: "Let the cat out of the bag",
    meaning: "To reveal a secret unintentionally or prematurely",
    origin: "At medieval markets, dishonest sellers would replace a piglet with a cat in a sack. If a curious customer opened the bag, the cat would leap out — revealing the trick.",
    example: "Mom let the cat out of the bag about the surprise birthday party.",
    options: [
      "To adopt a new pet",
      "To rescue an animal",
      "To reveal a secret unintentionally",
      "To set a trap"
    ],
    correct: 2,
    emoji: "🐱"
  },
  {
    id: 4,
    idiom: "Spill the beans",
    meaning: "To disclose information that was meant to be kept secret",
    origin: "Ancient Greek voting system used beans — white for yes, dark for no. If someone accidentally knocked over the jar, the beans would spill and reveal the votes before the official count.",
    example: "Come on, spill the beans! What did they say about the promotion?",
    options: [
      "To drop food on the floor",
      "To make a cooking mess",
      "To disclose a secret",
      "To fail at a simple task"
    ],
    correct: 2,
    emoji: "🫘"
  },
  {
    id: 5,
    idiom: "Hit the nail on the head",
    meaning: "To describe exactly what is causing a situation or problem",
    origin: "A straightforward metaphor from carpentry — striking the nail squarely drives it perfectly into place, just as an accurate observation addresses the issue directly.",
    example: "When you said the issue was poor communication, you really hit the nail on the head.",
    options: [
      "To use excessive force",
      "To describe exactly what is causing a problem",
      "To make a loud noise",
      "To complete a construction project"
    ],
    correct: 1,
    emoji: "🔨"
  },
  {
    id: 6,
    idiom: "Once in a blue moon",
    meaning: "Something that happens very rarely",
    origin: "A 'blue moon' is the second full moon in a calendar month — an event that occurs approximately every 2.5 years. The phrase dates back to 16th-century England.",
    example: "My brother lives abroad, so I only see him once in a blue moon.",
    options: [
      "Every month",
      "Very rarely",
      "At night",
      "During winter"
    ],
    correct: 1,
    emoji: "🌕"
  },
  {
    id: 7,
    idiom: "Piece of cake",
    meaning: "Something extremely easy to do",
    origin: "In the early 20th century, 'cake' was associated with something pleasant or easy. African American communities in the US used 'cakewalk' — a competition with a cake as prize — to describe an effortlessly won contest.",
    example: "After all that practice, the exam was a piece of cake.",
    options: [
      "A delicious dessert",
      "Something extremely easy",
      "A small portion of food",
      "A celebration"
    ],
    correct: 1,
    emoji: "🍰"
  },
  {
    id: 8,
    idiom: "When pigs fly",
    meaning: "Something that will never happen; impossible",
    origin: "This sarcastic phrase dates back to at least the 17th century. Scottish writer John Withyall noted 'pigs fly in the ayre with their tayles turned downward' — an absurd impossibility. The idea spans cultures: 'when cows fly' in Russian, 'when frogs grow hair' in Japanese.",
    example: "He'll clean his room when pigs fly — you know how messy he is.",
    options: [
      "Something unlikely but possible",
      "Something that will never happen",
      "A strange weather phenomenon",
      "An event that happens in winter"
    ],
    correct: 1,
    emoji: "🐷"
  },
  {
    id: 9,
    idiom: "Under the weather",
    meaning: "Feeling ill or unwell",
    origin: "Sailors who felt seasick would be sent below deck to recover — literally 'under the weather' — away from the harsh elements on deck. The phrase entered everyday English in the 19th century.",
    example: "I'm feeling a bit under the weather today, so I'll work from home.",
    options: [
      "To be caught in a storm",
      "Feeling ill or unwell",
      "To be very happy",
      "To be confused about something"
    ],
    correct: 1,
    emoji: "🤒"
  },
  {
    id: 10,
    idiom: "The ball is in your court",
    meaning: "It is now your turn to take action or make a decision",
    origin: "From tennis and other racket sports — once the ball lands in your court, it's your turn to hit it back. The metaphor entered business and everyday language in the mid-20th century.",
    example: "I've made my offer. The ball is in your court now.",
    options: [
      "You are in trouble",
      "It's your turn to take action",
      "The game is over",
      "You are winning"
    ],
    correct: 1,
    emoji: "🎾"
  },
  {
    id: 11,
    idiom: "Burn the midnight oil",
    meaning: "To work late into the night",
    origin: "Before electric lighting, people used oil lamps to see at night. Burning oil late meant working or studying when others were asleep. The phrase appears in English literature as early as the 17th century.",
    example: "She burned the midnight oil to finish her thesis before the deadline.",
    options: [
      "To waste fuel",
      "To work late into the night",
      "To start a fire accidentally",
      "To be very angry"
    ],
    correct: 1,
    emoji: "🪔"
  },
  {
    id: 12,
    idiom: "Caught between a rock and a hard place",
    meaning: "Faced with two equally difficult choices",
    origin: "This quintessentially American idiom emerged in the early 20th century, possibly from mining or farming communities where workers literally found themselves in tight spots between unyielding rock and dangerous machinery.",
    example: "I'm caught between a rock and a hard place — if I quit, I lose income, but if I stay, I'm miserable.",
    options: [
      "To be physically trapped",
      "To have two equally difficult choices",
      "To be very strong",
      "To be indecisive about small things"
    ],
    correct: 1,
    emoji: "🪨"
  },
  {
    id: 13,
    idiom: "Kill two birds with one stone",
    meaning: "To accomplish two tasks with a single action",
    origin: "This idiom appears in English as early as the 1650s. While the imagery is vivid, its popularity stems from its practical wisdom — efficiency through combining tasks. Gentler modern versions include 'feed two birds with one seed.'",
    example: "Walking to work kills two birds with one stone — I get exercise and save on bus fare.",
    options: [
      "To be very violent",
      "To accomplish two tasks with one action",
      "To hunt poorly",
      "To make a mistake repeatedly"
    ],
    correct: 1,
    emoji: "🎯"
  },
  {
    id: 14,
    idiom: "Steal someone's thunder",
    meaning: "To take attention away from someone's achievement or moment of glory",
    origin: "In the early 1700s, playwright John Dennis invented a machine to create thunder sound effects for his play. The play failed, but later his thunder machine was used for another production. Dennis reportedly exclaimed, 'They will not let my play run, but they steal my thunder!'",
    example: "I was about to announce my promotion, but my sister stole my thunder with her engagement news.",
    options: [
      "To literally steal a storm",
      "To take attention from someone's moment",
      "To copy someone's work",
      "To commit a weather-related crime"
    ],
    correct: 1,
    emoji: "⛈️"
  },
  {
    id: 15,
    idiom: "The elephant in the room",
    meaning: "An obvious problem or awkward topic that everyone avoids discussing",
    origin: "The phrase originated in 20th-century America. An elephant is too large to ignore, just like a big, uncomfortable issue. Russian writer Ivan Krylov wrote a similar fable in 1814 about an 'inquisitive man' who notices everything except the elephant.",
    example: "Nobody mentioned the layoffs during the meeting — it was the elephant in the room.",
    options: [
      "An actual elephant indoors",
      "An obvious problem everyone avoids discussing",
      "A very large piece of furniture",
      "An uninvited guest"
    ],
    correct: 1,
    emoji: "🐘"
  },
  {
    id: 16,
    idiom: "Cost an arm and a leg",
    meaning: "To be extremely expensive",
    origin: "One theory connects this to 18th-century portrait painting — charging more for including arms and legs in a portrait (vs. just a head-and-shoulders). Another traces it to post-WWII America, where veterans who lost limbs were described as having paid a 'high price.'",
    example: "The wedding reception cost an arm and a leg, but it was worth it.",
    options: [
      "To have a medical emergency",
      "To be moderately priced",
      "To be extremely expensive",
      "To be a good bargain"
    ],
    correct: 2,
    emoji: "💸"
  },
  {
    id: 17,
    idiom: "Barking up the wrong tree",
    meaning: "Pursuing a mistaken or misguided line of thought or action",
    origin: "From raccoon hunting in 19th-century America. When hunting dogs chased a raccoon up a tree, they would stand at the base barking. If the raccoon had escaped to another tree without the dog noticing, the dog would be 'barking up the wrong tree.'",
    example: "If you think I took your pen, you're barking up the wrong tree — I have my own.",
    options: [
      "To annoy a neighbor",
      "To pursue a mistaken line of thought",
      "To be a noisy animal",
      "To choose the wrong profession"
    ],
    correct: 1,
    emoji: "🌳"
  },
  {
    id: 18,
    idiom: "Curiosity killed the cat",
    meaning: "Being too inquisitive can lead to trouble or danger",
    origin: "The original 16th-century version was 'care killed the cat' (care meaning worry), but by the 20th century it had transformed into 'curiosity.' Shakespeare's Much Ado About Nothing mentions 'what a pretty thing man is when he goes in his doublet and hose and leaves off his wit!' — similar caution about overreaching.",
    example: "I know you want to know what's in the box, but curiosity killed the cat!",
    options: [
      "Cats are dangerous animals",
      "Being too inquisitive can lead to trouble",
      "Curious people live longer",
      "Cats have nine lives"
    ],
    correct: 1,
    emoji: "🙀"
  },
  {
    id: 19,
    idiom: "Don't count your chickens before they hatch",
    meaning: "Don't assume something will happen before it actually does",
    origin: "This advice appears across cultures and centuries. Aesop's fables (circa 600 BCE) tell of a milkmaid who counts her future chickens and eggs, only to have her plans disrupted. The English version was recorded in Thomas Howell's 1570 collection of proverbs.",
    example: "He's already planning how to spend his bonus — I told him not to count his chickens before they hatch.",
    options: [
      "Always count your livestock",
      "Don't assume something will happen before it does",
      "Hatching eggs is unpredictable",
      "Plan carefully for the future"
    ],
    correct: 1,
    emoji: "🐣"
  },
  {
    id: 20,
    idiom: "A penny for your thoughts",
    meaning: "A way to ask someone what they're thinking about",
    origin: "The phrase dates back to 1522 when English writer Sir Thomas More used it in his work. A penny was a substantial sum in Tudor England, making this a generous offer for someone's introspection. The modern equivalent might be 'a dollar for your thoughts.'",
    example: "You've been staring out the window for ages — a penny for your thoughts?",
    options: [
      "You owe me money",
      "Tell me what you're thinking about",
      "Stop daydreaming",
      "Your thoughts are cheap"
    ],
    correct: 1,
    emoji: "💭"
  },
  {
    id: 21,
    idiom: "Bite off more than you can chew",
    meaning: "To take on more responsibility than you can handle",
    origin: "This American idiom from the late 1800s compares taking excessive tasks to filling your mouth with more food than you can physically chew. Mark Twain used it in his writings, helping popularize the expression.",
    example: "Taking on three jobs was biting off more than he could chew — he burned out in a month.",
    options: [
      "To eat very quickly",
      "To take on more than you can handle",
      "To be hungry all the time",
      "To refuse to share food"
    ],
    correct: 1,
    emoji: "🤯"
  },
  {
    id: 22,
    idiom: "Throw in the towel",
    meaning: "To give up or admit defeat",
    origin: "From boxing — a trainer would literally throw a towel into the ring to signal their fighter could no longer continue, conceding the match. The gesture was a visual signal that couldn't be ignored, even in the chaos of a fight.",
    example: "After three hours of trying to fix the code, I threw in the towel and asked for help.",
    options: [
      "To clean up a mess",
      "To take a break",
      "To give up or admit defeat",
      "To start a fight"
    ],
    correct: 2,
    emoji: "🛟"
  },
  {
    id: 23,
    idiom: "Hit the sack",
    meaning: "To go to bed or go to sleep",
    origin: "In early 20th-century America, simple beds were often sacks filled with straw or hay. Soldiers and laborers would 'hit the sack' — literally dropping onto their makeshift bedding after a long day.",
    example: "I'm exhausted — time to hit the sack.",
    options: [
      "To punch a bag",
      "To go to sleep",
      "To pack for a trip",
      "To quit a job"
    ],
    correct: 1,
    emoji: "🛌"
  },
  {
    id: 24,
    idiom: "Raining cats and dogs",
    meaning: "To rain very heavily",
    origin: "This theatrical phrase dates back to 17th-century England. One theory ties it to Norse mythology where cats symbolized rain and dogs symbolized wind. Another more practical theory: during heavy storms, stray animals would fall from thatched roofs where they'd been sleeping.",
    example: "Don't forget your umbrella — it's raining cats and dogs out there!",
    options: [
      "Pets falling from the sky",
      "To rain very heavily",
      "A type of weather forecast",
      "An animal parade"
    ],
    correct: 1,
    emoji: "🌧️"
  },
  {
    id: 25,
    idiom: "Jump on the bandwagon",
    meaning: "To join a popular trend or activity that many others are already doing",
    origin: "In 19th-century America, political parades featured a wagon carrying a band. Candidates would literally 'jump on the bandwagon' to show public support. The phrase became a political insult — implying someone joined a movement for popularity, not conviction.",
    example: "After the app went viral, everyone jumped on the bandwagon and downloaded it.",
    options: [
      "To start a music group",
      "To join a popular trend",
      "To ride a parade float",
      "To follow a parade route"
    ],
    correct: 1,
    emoji: "🎠"
  },
  {
    id: 26,
    idiom: "Beat around the bush",
    meaning: "To avoid the main topic or delay addressing an issue directly",
    origin: "In medieval hunting, beaters would shake bushes to flush out birds or game. But they'd beat 'around' the bush rather than directly into it to avoid startling the animals too early. The phrase shifted from hunting strategy to conversational evasion.",
    example: "Stop beating around the bush and tell me what you really think.",
    options: [
      "To hunt for animals",
      "To avoid addressing the main topic",
      "To exercise vigorously",
      "To clean a garden"
    ],
    correct: 1,
    emoji: "🌿"
  },
  {
    id: 27,
    idiom: "The best of both worlds",
    meaning: "A situation where you can enjoy two different advantages simultaneously",
    origin: "This phrase gained popularity in the 20th century but its concept is ancient — the idea of having both the benefits of two opposites without their drawbacks. In Roman mythology, Janus the two-faced god could see both worlds at once.",
    example: "Working from home gives me the best of both worlds — family time and career growth.",
    options: [
      "Traveling between countries",
      "Enjoying two advantages simultaneously",
      "Choosing between two options",
      "Living in two places at once"
    ],
    correct: 1,
    emoji: "🌍"
  },
  {
    id: 28,
    idiom: "Cut corners",
    meaning: "To do something poorly or cheaply to save time or money",
    origin: "From horse-drawn carriage days — drivers would literally cut across corners of streets to shorten their route, often causing damage to property. By the early 20th century, the phrase expanded to mean any kind of cost-cutting shortcut.",
    example: "The contractor cut corners on materials, and now the roof leaks.",
    options: [
      "To drive dangerously",
      "To save money by reducing quality",
      "To take a shorter route",
      "To be very efficient"
    ],
    correct: 1,
    emoji: "📐"
  },
  {
    id: 29,
    idiom: "Let sleeping dogs lie",
    meaning: "To avoid restarting an old argument or interfering in a settled situation",
    origin: "This wise proverb dates back to the 14th century — waking a sleeping dog might get you bitten. Chaucer wrote a version in 1387, and Sir Robert Walpole, Britain's first Prime Minister, famously said 'Let sleeping dogs lie' to advise against reopening political disputes.",
    example: "I wanted to ask about the old argument, but my friend advised me to let sleeping dogs lie.",
    options: [
      "To let pets rest",
      "To avoid restarting an old argument",
      "To be lazy all day",
      "To ignore barking dogs"
    ],
    correct: 1,
    emoji: "🐕"
  },
  {
    id: 30,
    idiom: "Put all your eggs in one basket",
    meaning: "To risk everything by concentrating all your resources in one place",
    origin: "The advice against putting all eggs in one basket dates back to the 17th century. Miguel de Cervantes used a version in Don Quixote (1615). The wisdom is simple: if you drop the basket, you lose everything. Spread the risk.",
    example: "Investing all your savings in one stock is putting all your eggs in one basket.",
    options: [
      "To gather eggs carefully",
      "To concentrate all resources in one place",
      "To count your belongings",
      "To cook everything at once"
    ],
    correct: 1,
    emoji: "🧺"
  },
  {
    id: 31,
    idiom: "A blessing in disguise",
    meaning: "Something that seems bad at first but turns out to be good",
    origin: "This phrase appears in English literature from the 18th century. The word 'disguise' hints at the idea that the blessing is hidden — you can't see it until later. One early printed use was in James Hervey's 1746 'Reflections on a Flower-Garden.'",
    example: "Missing the bus was a blessing in disguise — I met my future business partner on the next one.",
    options: [
      "A fake good deed",
      "Something bad that becomes good",
      "A hidden treasure",
      "A magical spell"
    ],
    correct: 1,
    emoji: "🎭"
  },
  {
    id: 32,
    idiom: "Actions speak louder than words",
    meaning: "What someone actually does is more important than what they say",
    origin: "This proverb appears in English as early as 1628. It gained widespread popularity in the 19th century, appearing in political speeches and literature. The idea transcends cultures — almost every language has its own version of this wisdom.",
    example: "He promised to help, but never showed up — actions speak louder than words.",
    options: [
      "Shouting is more effective",
      "What you do matters more than what you say",
      "Silence is better than talking",
      "Loud people are more trustworthy"
    ],
    correct: 1,
    emoji: "💬"
  },
  {
    id: 33,
    idiom: "Add insult to injury",
    meaning: "To make a bad situation even worse",
    origin: "This phrase appears in the fable 'The Bald Man and the Fly' from ancient Rome (circa 1st century CE). A fly bites a bald man's head. He tries to swat it, misses, and the fly says: 'You wanted to kill me for a mere touch — what will you do if I add insult to injury?'",
    example: "First they canceled my flight, then to add insult to injury, they lost my luggage.",
    options: [
      "To physically hurt someone",
      "To make a bad situation worse",
      "To apologize after a mistake",
      "To fight back when attacked"
    ],
    correct: 1,
    emoji: "😤"
  },
  {
    id: 34,
    idiom: "At the drop of a hat",
    meaning: "To do something immediately, without hesitation",
    origin: "In the 19th century, dropping a hat or handkerchief was a common way to signal the start of a race, fight, or performance. Anyone ready to compete would need to react instantly — at the very moment the hat dropped.",
    example: "She's always ready to travel at the drop of a hat.",
    options: [
      "When someone gives a signal",
      "Immediately without hesitation",
      "When something falls",
      "During a formal event"
    ],
    correct: 1,
    emoji: "🎩"
  },
  {
    id: 35,
    idiom: "Back to the drawing board",
    meaning: "To start over after a plan or idea has failed",
    origin: "Drawing boards were essential tools for architects and engineers in the pre-computer era. When a prototype failed or a design was rejected, the team had to 'go back to the drawing board' and start fresh. The phrase gained popularity after a 1941 New Yorker cartoon.",
    example: "The prototype failed the safety test, so it's back to the drawing board.",
    options: [
      "Return to school",
      "Start over after failure",
      "Improve a drawing",
      "Finish what you started"
    ],
    correct: 1,
    emoji: "📋"
  },
  {
    id: 36,
    idiom: "Bury the hatchet",
    meaning: "To end a conflict or make peace with someone",
    origin: "A literal Native American practice where warring tribes would bury their weapons in the ground as a peace ceremony. European settlers recorded this custom in the 17th century, and the phrase entered English as a powerful metaphor for reconciliation.",
    example: "After years of rivalry, the two companies decided to bury the hatchet and collaborate.",
    options: [
      "To hide evidence",
      "To end a conflict and make peace",
      "To dig in the ground",
      "To start a construction project"
    ],
    correct: 1,
    emoji: "🕊️"
  },
  {
    id: 37,
    idiom: "The early bird catches the worm",
    meaning: "Those who act promptly get the best opportunities",
    origin: "This proverb appears in John Ray's 1670 collection of English proverbs. The imagery is agricultural — birds that wake early find food before others. Its opposite, 'the second mouse gets the cheese,' reminds us that timing isn't everything.",
    example: "I got the best deals at the sale because I arrived at 5 AM — the early bird catches the worm!",
    options: [
      "Birds eat worms for breakfast",
      "Waking early is unhealthy",
      "Acting promptly gets the best opportunities",
      "Slow and steady wins the race"
    ],
    correct: 2,
    emoji: "🐦"
  },
  {
    id: 38,
    idiom: "Burning the candle at both ends",
    meaning: "To overwork yourself by doing too many things, leading to exhaustion",
    origin: "The phrase appears in Edna St. Vincent Millay's 1920 poem: 'My candle burns at both ends; it will not last the night.' A candle burning from both sides consumes itself twice as fast — a vivid metaphor for overcommitment.",
    example: "Between work and night classes, she's been burning the candle at both ends.",
    options: [
      "To be very wasteful",
      "To overwork to the point of exhaustion",
      "To create beautiful light",
      "To celebrate excessively"
    ],
    correct: 1,
    emoji: "🕯️"
  },
  {
    id: 39,
    idiom: "By the skin of your teeth",
    meaning: "To barely manage to do something or narrowly avoid disaster",
    origin: "This phrase appears in the King James Bible (Job 19:20): 'I am escaped with the skin of my teeth.' Since teeth don't have skin, the image is of an escape so narrow it's almost impossible — like having just the thinnest possible margin.",
    example: "I passed the exam by the skin of my teeth — I got exactly 60%.",
    options: [
      "To have healthy teeth",
      "To barely manage to do something",
      "To lose something valuable",
      "To escape without any effort"
    ],
    correct: 1,
    emoji: "🦷"
  },
  {
    id: 40,
    idiom: "Don't cry over spilled milk",
    meaning: "Don't be upset about something that has already happened and can't be changed",
    origin: "This proverb dates back to 17th-century England. If milk has spilled, crying won't put it back in the jug. The practical farm wisdom reminds us to focus on what can be fixed, not what's already lost.",
    example: "Yes, you made a mistake, but don't cry over spilled milk — let's fix it.",
    options: [
      "Always clean up messes",
      "Don't waste dairy products",
      "Don't be upset about things that can't be changed",
      "Be more careful with groceries"
    ],
    correct: 2,
    emoji: "🥛"
  },
  {
    id: 41,
    idiom: "Every cloud has a silver lining",
    meaning: "Every bad situation has some good aspect to it",
    origin: "John Milton coined this phrase in his 1637 poem 'Comus': 'Was I deceived, or did a sable cloud turn forth her silver lining on the night?' The image is of sunlight breaking through the edge of a dark cloud — hope visible at the edges of hardship.",
    example: "Losing that job was tough, but every cloud has a silver lining — I found my true passion.",
    options: [
      "Clouds are made of silver",
      "Weather can be unpredictable",
      "Every bad situation has some good aspect",
      "Always look at the sky"
    ],
    correct: 2,
    emoji: "☁️"
  },
  {
    id: 42,
    idiom: "Fish out of water",
    meaning: "Someone who feels uncomfortable or out of place in a new situation",
    origin: "This ancient analogy dates back to the 14th century. A fish is perfectly adapted to water — remove it, and it's helpless. Chaucer used a version in The Canterbury Tales. The image is instantly understandable across nearly every culture.",
    example: "At the tech conference, I felt like a fish out of water — I didn't understand any of the jargon.",
    options: [
      "A literal fish that jumped out",
      "Someone in their natural environment",
      "Someone who feels out of place",
      "A very good swimmer"
    ],
    correct: 2,
    emoji: "🐟"
  },
  {
    id: 43,
    idiom: "Get your act together",
    meaning: "To organize yourself and start behaving more effectively",
    origin: "From 20th-century theater and vaudeville. Performers who were disorganized or unprepared would be told to 'get their act together' — meaning their performance routine needed structure. The phrase moved into everyday language post-1950s.",
    example: "If you want to pass this class, you need to get your act together and start studying.",
    options: [
      "To prepare for a performance",
      "To organize yourself and behave effectively",
      "To gather your belongings",
      "To start a new hobby"
    ],
    correct: 1,
    emoji: "🎪"
  },
  {
    id: 44,
    idiom: "Give someone the cold shoulder",
    meaning: "To intentionally ignore or treat someone coldly",
    origin: "In medieval England, a host would serve a cold shoulder of meat to an unwanted guest who had overstayed their welcome — instead of the warm meal they'd offer a valued visitor. By the 19th century, it became purely metaphorical.",
    example: "After our argument, she gave me the cold shoulder at the party.",
    options: [
      "To give someone a coat",
      "To intentionally ignore someone",
      "To serve a cold meal",
      "To feel cold physically"
    ],
    correct: 1,
    emoji: "❄️"
  },
  {
    id: 45,
    idiom: "Go the extra mile",
    meaning: "To make more effort than required to achieve something",
    origin: "From the Bible (Matthew 5:41): Roman soldiers could compel civilians to carry their equipment for one mile. Jesus taught to 'go with him twain' — voluntarily carrying it a second mile, exceeding what was demanded. The phrase now means exceeding expectations.",
    example: "The hotel staff went the extra mile by decorating our room for our anniversary.",
    options: [
      "To travel farther than planned",
      "To make more effort than required",
      "To run a marathon",
      "To get lost while driving"
    ],
    correct: 1,
    emoji: "🏃"
  },
  {
    id: 46,
    idiom: "In the same boat",
    meaning: "To be in the same unfortunate situation as others",
    origin: "A straightforward nautical metaphor — passengers on a boat share the same fate; if it sinks, everyone gets wet. The phrase appears in 19th-century American literature and remains a perfect image for shared circumstances.",
    example: "We're all in the same boat with this deadline — let's help each other finish.",
    options: [
      "To go sailing together",
      "To be in the same unfortunate situation",
      "To agree on everything",
      "To travel as a group"
    ],
    correct: 1,
    emoji: "🚤"
  },
  {
    id: 47,
    idiom: "Make a long story short",
    meaning: "To get to the point without unnecessary details",
    origin: "This phrase has been used since the 1800s as a conversational shortcut. It signals that the speaker is about to summarize a complex narrative, sparing the listener from a lengthy explanation. Classic British understatement.",
    example: "To make a long story short, I missed the train, met a fascinating person, and got a job offer.",
    options: [
      "To write briefly",
      "To skip to the conclusion without details",
      "To tell a boring story",
      "To read quickly"
    ],
    correct: 1,
    emoji: "📖"
  },
  {
    id: 48,
    idiom: "On cloud nine",
    meaning: "To be extremely happy or elated",
    origin: "The US Weather Bureau in the 1950s classified clouds by number, with 'cloud nine' being the cumulonimbus — the tallest, fluffiest cloud. Being 'on cloud nine' meant floating above all troubles. The phrase replaced an earlier version, 'on cloud seven.'",
    example: "She's been on cloud nine ever since she got engaged.",
    options: [
      "To be very high up",
      "To be extremely happy",
      "To be daydreaming",
      "To be lost in thought"
    ],
    correct: 1,
    emoji: "☁️"
  },
  {
    id: 49,
    idiom: "Out of the frying pan into the fire",
    meaning: "To go from a bad situation to an even worse one",
    origin: "This vivid image appears in ancient Greek literature and was preserved in Latin by the Roman writer Erasmus. The notion is simple: escaping one danger only to land in a greater one. It appears in English by the 16th century.",
    example: "I left my stressful job for a new one, but it was out of the frying pan into the fire.",
    options: [
      "To cook two things at once",
      "To move from bad to even worse",
      "To escape danger completely",
      "To take an unnecessary risk"
    ],
    correct: 1,
    emoji: "🔥"
  },
  {
    id: 50,
    idiom: "Play it by ear",
    meaning: "To proceed without a fixed plan, adapting as the situation develops",
    origin: "From music — musicians who 'play by ear' perform without sheet music, relying on their ability to hear and adapt to the melody. The phrase entered everyday language in the mid-20th century as a flexible approach to planning.",
    example: "We don't have a fixed itinerary — let's just play it by ear when we get there.",
    options: [
      "To play a musical instrument",
      "To listen very carefully",
      "To proceed without a fixed plan",
      "To pretend not to hear something"
    ],
    correct: 2,
    emoji: "🎵"
  },
  {
    id: 51,
    idiom: "Save face",
    meaning: "To preserve one's dignity or avoid embarrassment",
    origin: "This phrase entered English from Chinese culture, where 'face' (面子 / miànzi) represents social standing and honor. The concept dates back thousands of years in Chinese society. English speakers adopted the phrase in the late 19th century.",
    example: "He apologized not because he was sorry, but to save face in front of his colleagues.",
    options: [
      "To protect your skin",
      "To preserve your dignity",
      "To hide your emotions",
      "To avoid a conversation"
    ],
    correct: 1,
    emoji: "🎭"
  },
  {
    id: 52,
    idiom: "Sit on the fence",
    meaning: "To avoid making a choice or taking a side in a disagreement",
    origin: "This rural metaphor dates back to the 14th century. Someone sitting on a fence hasn't committed to either side — they're literally straddling the boundary. The phrase gained political weight in the 19th century as a criticism of indecisive politicians.",
    example: "Stop sitting on the fence — do you support the proposal or not?",
    options: [
      "To rest outdoors",
      "To avoid making a choice",
      "To watch an argument",
      "To balance carefully"
    ],
    correct: 1,
    emoji: "🧱"
  },
  {
    id: 53,
    idiom: "Straight from the horse's mouth",
    meaning: "Information obtained directly from the most reliable source",
    origin: "From horse racing in the early 20th century. Bettors would try to get insider information about a horse's condition from the people closest to the animal — ideally, as the joke went, 'straight from the horse's mouth.'",
    example: "I heard it straight from the horse's mouth — the CEO confirmed the merger.",
    options: [
      "From a veterinarian",
      "From the absolute most reliable source",
      "By eavesdropping on animals",
      "From an anonymous letter"
    ],
    correct: 1,
    emoji: "🐴"
  },
  {
    id: 54,
    idiom: "Take it with a grain of salt",
    meaning: "To view something skeptically rather than accepting it at face value",
    origin: "From ancient Roman naturalist Pliny the Elder (77 CE), who claimed poison could be made harmless if taken with a grain of salt. The medieval version became 'cum grano salis' in Latin, later translated into English as a metaphor for skeptical acceptance.",
    example: "Take his promises with a grain of salt — he tends to exaggerate.",
    options: [
      "To add seasoning to food",
      "To view something skeptically",
      "To follow instructions exactly",
      "To take medicine correctly"
    ],
    correct: 1,
    emoji: "🧂"
  },
  {
    id: 55,
    idiom: "Through thick and thin",
    meaning: "To stay loyal regardless of circumstances, good or bad",
    origin: "Old English phrase 'through thicket and thin wood' — describing someone traveling through both dense forest (thick) and open woodland (thin). By the 14th century, it had become a metaphor for enduring all obstacles together.",
    example: "My best friend has stood by me through thick and thin for over 20 years.",
    options: [
      "To travel through forests",
      "To stay loyal through all circumstances",
      "To be very flexible",
      "To change frequently"
    ],
    correct: 1,
    emoji: "🤝"
  },
  {
    id: 56,
    idiom: "Turn a blind eye",
    meaning: "To deliberately ignore something you know is wrong",
    origin: "During the 1801 Battle of Copenhagen, Admiral Horatio Nelson was signaled to withdraw by his superior. Raising his telescope to his blind eye, he famously said 'I have a right to be blind sometimes' and continued the attack. He won the battle.",
    example: "The teacher turned a blind eye to the students whispering because it was the last day of school.",
    options: [
      "To lose your vision",
      "To deliberately ignore wrongdoing",
      "To wink at someone",
      "To look the other way while driving"
    ],
    correct: 1,
    emoji: "🧿"
  },
  {
    id: 57,
    idiom: "Up in the air",
    meaning: "Uncertain, not yet decided or resolved",
    origin: "From the early 20th century — if your plans are 'up in the air,' they haven't landed on solid ground yet. The phrase gained popularity with the advent of aviation, but the core metaphor of floating uncertainty is much older.",
    example: "Our travel plans are still up in the air — we haven't decided on a destination.",
    options: [
      "To be flying",
      "To be uncertain or undecided",
      "To be very high",
      "To be impossible"
    ],
    correct: 1,
    emoji: "🎈"
  },
  {
    id: 58,
    idiom: "What goes around comes around",
    meaning: "Your actions, especially negative ones, will eventually affect you",
    origin: "This modern proverb expresses the universal concept of cosmic justice — similar to the ancient idea of karma from Hinduism and Buddhism. The exact English phrasing became popular in the 1960s–70s, appearing in songs and everyday speech.",
    example: "He cheated his way to the top, but what goes around comes around — he got caught eventually.",
    options: [
      "The earth rotates",
      "Your actions will eventually affect you",
      "Everything returns to its origin",
      "Bad people always win"
    ],
    correct: 1,
    emoji: "🔄"
  },
  {
    id: 59,
    idiom: "You can't judge a book by its cover",
    meaning: "Don't judge something or someone based solely on outward appearance",
    origin: "This 20th-century American proverb replaced an older English version: 'don't judge a book by its binding.' It reminds us that appearances can be misleading — an unimpressive exterior may hide remarkable content, and vice versa.",
    example: "He looks scruffy, but he's a brilliant scientist — you can't judge a book by its cover.",
    options: [
      "Always read before buying",
      "Don't judge based on appearance alone",
      "Libraries have many books",
      "Covers protect books from damage"
    ],
    correct: 1,
    emoji: "📚"
  },
  {
    id: 60,
    idiom: "Bite the hand that feeds you",
    meaning: "To harm or be ungrateful toward someone who helps or supports you",
    origin: "This ancient warning appears in Aesop's fables (circa 600 BCE) about a snake that bites the farmer who saved it. The English version was recorded by Edmund Burke in the 18th century, warning against ingratitude toward one's benefactors.",
    example: "Criticizing your boss during the annual review is biting the hand that feeds you.",
    options: [
      "To be very hungry",
      "To fight with a friend",
      "To harm someone who helps you",
      "To protest unfair treatment"
    ],
    correct: 2,
    emoji: "🐍"
  },
]

export default idioms
