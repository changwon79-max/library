/* ============================================================
   Amen Christian School Library — static content
   Everything here ships with the app; no network is needed.
   ============================================================ */
window.AMEN = window.AMEN || {};

AMEN.APP_VERSION = "1.5.11";
AMEN.SCHOOL = "Amen Christian School";
AMEN.CATEGORIES = ["KG–P2", "P3–P5", "P6–P7", "Reference"];
AMEN.LOAN_DAYS = 14;

/* ---------- starter paper-book collection ---------- */
AMEN.SEED_BOOKS = [
  { id: "ACS-0001", title: "The Very Hungry Caterpillar", author: "Eric Carle", category: "KG–P2", copies: 3 },
  { id: "ACS-0002", title: "Goodnight Moon", author: "Margaret Wise Brown", category: "KG–P2", copies: 2 },
  { id: "ACS-0003", title: "The Tale of Peter Rabbit", author: "Beatrix Potter", category: "KG–P2", copies: 2 },
  { id: "ACS-0004", title: "Charlotte's Web", author: "E. B. White", category: "P3–P5", copies: 3 },
  { id: "ACS-0005", title: "Charlie and the Chocolate Factory", author: "Roald Dahl", category: "P3–P5", copies: 2 },
  { id: "ACS-0006", title: "The Lion, the Witch and the Wardrobe", author: "C. S. Lewis", category: "P6–P7", copies: 2 },
  { id: "ACS-0007", title: "Number the Stars", author: "Lois Lowry", category: "P6–P7", copies: 2 },
  { id: "ACS-0008", title: "A Long Walk to Water", author: "Linda Sue Park", category: "P6–P7", copies: 1 },
  { id: "ACS-0009", title: "Oxford First Dictionary", author: "Oxford University Press", category: "Reference", copies: 4 },
  { id: "ACS-0010", title: "Children's Illustrated Bible Atlas", author: "Tim Dowley", category: "Reference", copies: 1 }
];

/* ---------- starter students (admission_no is the key) ---------- */
AMEN.SEED_STUDENTS = [
  { admission_no: "ACS-2026-001", name: "Aisha Nakato", grade: "P3" },
  { admission_no: "ACS-2026-002", name: "Daniel Okello", grade: "P6" },
  { admission_no: "ACS-2026-003", name: "Grace Achieng", grade: "KG" },
  { admission_no: "ACS-2026-004", name: "Joshua Mwanga", grade: "P4" },
  { admission_no: "ACS-2026-005", name: "Mercy Nabirye", grade: "P7" },
  { admission_no: "ACS-2026-006", name: "Peter Ssemakula", grade: "P1" }
];

AMEN.SEED_CHALLENGE = {
  badge: "⭐ Super Reader",
  goal: 5,
  title: "Read 5 books this month",
  note: "Finish 5 different books before the month ends."
};

/* ============================================================
   E-BOOKS — six original English stories written for this pilot.
   Every page is real story text, and every quiz question is
   answerable from the text on these pages.
   ============================================================ */
AMEN.EBOOKS = [
  {
    id: "eb-001",
    title: "Nia and the Little Seed",
    author: "Amen Library Original",
    level: "KG–P2",
    emoji: "🌱",
    color: "#3f7d4e",
    blurb: "A tiny seed, a hungry goat, and a girl who does not give up.",
    summary: [
      "Nia finds a small seed under a mango tree.",
      "She plants it in a tin can and waters it every morning.",
      "A goat eats the first leaf, but Nia keeps the plant safe on a stone.",
      "In the end the plant has five new leaves."
    ],
    vocab: [
      { word: "seed", meaning: "the small part of a plant that can grow into a new plant" },
      { word: "soil", meaning: "the soft earth where plants grow" },
      { word: "care", meaning: "looking after someone or something" }
    ],
    askSuggestions: [
      "Where does Nia find the seed?",
      "Who eats the leaf?",
      "Why is Nia sad?",
      "What does Nia's mother say?"
    ],
    pages: [
      { art: "🥭", text: ["Nia finds a small brown seed under the mango tree. “This seed is sleeping,” she says. She puts it in her pocket and walks home."] },
      { art: "🪴", text: ["Nia puts the seed in a tin can with soft soil. Every morning she gives it water. She puts the can near the window so the sun can find it."] },
      { art: "🌿", text: ["One week later, a tiny green leaf comes out of the soil. Nia claps her hands. Her little brother Kofi laughs and claps too."] },
      { art: "🐐", text: ["A goat walks into the yard and eats the leaf. Nia is very sad. She puts the can higher, on a big stone."] },
      { art: "🌳", text: ["Two weeks later, the plant is tall and green. It has five new leaves. Nia shows it to her mother. “Small things grow with care,” her mother says."] }
    ],
    quiz: [
      { q: "Where does Nia find the seed?", options: ["Under the mango tree", "Inside the house", "Near the river", "On a big stone"], answer: 0, level: 1, concept: "setting", hint: "Look at the first page. What tree is Nia near?", explain: "Page 1 says, “Nia finds a small brown seed under the mango tree.”" },
      { q: "What does Nia put the seed in?", options: ["A paper bag", "A tin can with soft soil", "A bowl of water", "A basket"], answer: 1, level: 1, concept: "action", hint: "Nia plants it on page 2.", explain: "Page 2 says, “Nia puts the seed in a tin can with soft soil.”" },
      { q: "Who eats the leaf?", options: ["Kofi", "Nia's mother", "A goat", "A bird"], answer: 2, level: 2, concept: "problem", hint: "It walks into the yard.", explain: "Page 4 says, “A goat walks into the yard and eats the leaf.”" },
      { q: "What does Nia do after the goat eats the leaf?", options: ["She plants a new seed", "She puts the can higher on a stone", "She runs to her mother", "She gives the goat water"], answer: 1, level: 2, concept: "problem", hint: "She wants to keep the plant safe.", explain: "Page 4 says, “She puts the can higher, on a big stone.”" },
      { q: "What does Nia's mother say?", options: ["“Goats are hungry.”", "“Small things grow with care.”", "“The sun is hot today.”", "“Seeds are sleeping.”"], answer: 1, level: 3, concept: "lesson", hint: "It is the last sentence of the story.", explain: "On page 5 her mother says, “Small things grow with care.”" }
    ]
  },
  {
    id: "eb-002",
    title: "The Moon Boat",
    author: "Amen Library Original",
    level: "KG–P2",
    emoji: "🌙",
    color: "#41518f",
    blurb: "Ali cannot sleep, so he makes a little boat for the moon.",
    summary: [
      "Ali cannot sleep because the moon is too bright.",
      "He makes a paper boat with the moon on its sail.",
      "The boat floats in a bowl of water and Ali falls asleep.",
      "In the morning the boat is soft and wet, but Ali is happy."
    ],
    vocab: [
      { word: "float", meaning: "to stay on top of water" },
      { word: "sail", meaning: "the cloth or paper that catches the wind on a boat" },
      { word: "heavy", meaning: "hard to lift or move" }
    ],
    askSuggestions: [
      "What does the moon look like?",
      "What does Ali make the boat from?",
      "Where does Ali put the boat?",
      "What happens to the boat in the morning?"
    ],
    pages: [
      { art: "🌕", text: ["Ali cannot sleep. The moon is big and round like a silver boat in the sky. He looks at it for a long time."] },
      { art: "⛵", text: ["Ali makes a little boat from paper. He draws the moon on the sail. Then he puts the boat in a bowl of water."] },
      { art: "💧", text: ["The boat floats. The water moves it slowly from one side of the bowl to the other. Ali watches it and his eyes grow heavy."] },
      { art: "🌅", text: ["In the morning, the sun is up. The paper boat is soft and wet. Ali smiles and says, “The moon boat took me to sleep.”"] }
    ],
    quiz: [
      { q: "What does the moon look like?", options: ["A silver boat", "A big ball", "A white bird", "A round lamp"], answer: 0, level: 1, concept: "setting", hint: "Read the first page again.", explain: "Page 1 says, “The moon is big and round like a silver boat in the sky.”" },
      { q: "What does Ali make the boat from?", options: ["Wood", "Paper", "Cloth", "Leaves"], answer: 1, level: 1, concept: "action", hint: "It is something you can fold.", explain: "Page 2 says, “Ali makes a little boat from paper.”" },
      { q: "Where does Ali put the boat?", options: ["In the river", "On his bed", "In a bowl of water", "Under the window"], answer: 2, level: 1, concept: "action", hint: "It is inside the house.", explain: "Page 2 says, “Then he puts the boat in a bowl of water.”" },
      { q: "What happens to the paper boat by morning?", options: ["It sails away", "It is soft and wet", "It is lost", "It turns into a real boat"], answer: 1, level: 2, concept: "ending", hint: "Paper and water do not stay dry.", explain: "Page 4 says, “The paper boat is soft and wet.”" },
      { q: "Why does Ali make the boat?", options: ["To play with his friends", "To help himself fall asleep", "To give it to his mother", "To wash it"], answer: 1, level: 3, concept: "lesson", hint: "He makes it at night, in bed.", explain: "Ali cannot sleep, and at the end he says, “The moon boat took me to sleep.”" }
    ]
  },
  {
    id: "eb-003",
    title: "Kato and the Lost Goat",
    author: "Amen Library Original",
    level: "P3–P5",
    emoji: "🐐",
    color: "#8a5a2b",
    blurb: "One rainy evening Speckle the goat disappears. Kato must think like a goat to find her.",
    summary: [
      "Kato brings his family's three goats home every evening.",
      "One rainy Friday the smallest goat, Speckle, does not come back.",
      "Grandmother tells him that goats follow food, so Kato looks for tall grass.",
      "He finds Speckle under a guava tree and leads her home.",
      "At home he fixes the gate so the goats cannot leave again."
    ],
    vocab: [
      { word: "shepherd", meaning: "a person who takes care of sheep or goats" },
      { word: "bell", meaning: "a small metal thing that makes a ringing sound" },
      { word: "channel", meaning: "a small path dug for water to run through" }
    ],
    askSuggestions: [
      "Why is the goat called Speckle?",
      "What advice does Grandmother give?",
      "Where does Kato find Speckle?",
      "What does Kato do so the goats cannot leave again?"
    ],
    pages: [
      { art: "🐐", text: ["Kato's family keeps three goats. The smallest one is called Speckle because of the white spots on her back. Every evening Kato brings the goats home from the field."] },
      { art: "🌧️", text: ["One Friday, Speckle does not come back. Kato looks behind the banana trees and near the dry river bed, but she is not there. The sky turns grey and rain begins to fall."] },
      { art: "👵", text: ["Kato's grandmother says, “Goats follow food. Look where the grass is tall.” Kato remembers a green field beyond the school fence. He puts on his jacket and walks out into the rain."] },
      { art: "🌳", text: ["He walks to the field. The grass is wet and tall. He hears a small bell. Speckle is standing under a guava tree, eating grass, with her bell around her neck."] },
      { art: "🌂", text: ["Kato ties a rope to the bell and leads Speckle home. On the way, he covers her with his jacket because the rain is cold. Speckle walks close beside him."] },
      { art: "🥛", text: ["At home, Grandmother laughs and gives Kato a cup of warm milk. “A good shepherd knows where to look,” she says. After dinner, Kato fixes the gate so the goats cannot leave again."] }
    ],
    quiz: [
      { q: "Why is the goat called Speckle?", options: ["She is very small", "She has white spots on her back", "She has a loud bell", "She likes guavas"], answer: 1, level: 1, concept: "character", hint: "Look at the name: a speck is a small mark.", explain: "Page 1 says she is called Speckle “because of the white spots on her back.”" },
      { q: "When does Kato notice that Speckle is missing?", options: ["On a Friday evening", "On Sunday morning", "At school", "After dinner"], answer: 0, level: 1, concept: "setting", hint: "It is the day the rain begins.", explain: "Page 2 says, “One Friday, Speckle does not come back.”" },
      { q: "What advice does Grandmother give?", options: ["Go to the police", "Wait until morning", "Look where the grass is tall", "Call the school"], answer: 2, level: 2, concept: "advice", hint: "She says goats follow food.", explain: "Page 3 says, “Goats follow food. Look where the grass is tall.”" },
      { q: "Where does Kato find Speckle?", options: ["Near the river bed", "Under a guava tree", "Behind the school", "In the banana trees"], answer: 1, level: 2, concept: "problem", hint: "He hears a small bell in a field.", explain: "Page 4 says Speckle is “standing under a guava tree, eating grass.”" },
      { q: "What does Kato do so the goats cannot leave again?", options: ["He buys a new bell", "He builds a new house", "He fixes the gate", "He ties all the goats to a tree"], answer: 2, level: 3, concept: "lesson", hint: "It is the last thing he does that night.", explain: "Page 6 says, “Kato fixes the gate so the goats cannot leave again.”" }
    ]
  },
  {
    id: "eb-004",
    title: "The Rain Drum",
    author: "Amen Library Original",
    level: "P3–P5",
    emoji: "🥁",
    color: "#a3542f",
    blurb: "The village is waiting for rain. Mama Zuri's drum cannot make water — but it can make people move.",
    summary: [
      "The village of Buke is waiting for rain and the maize is short.",
      "The chief asks Mama Zuri to play the rain drum.",
      "She says the drum does not make rain; it makes people work together.",
      "The people carry water from the well to the young maize.",
      "Two days later the rain comes, and the maize is saved."
    ],
    vocab: [
      { word: "harvest", meaning: "the time when crops are gathered" },
      { word: "maize", meaning: "a tall plant with yellow seeds that people cook and grind into flour" },
      { word: "council", meaning: "a group of people who make decisions for a place" }
    ],
    askSuggestions: [
      "What is the drum made of?",
      "Where does the drum live?",
      "What does Mama Zuri say the drum does?",
      "How do the people save the maize?"
    ],
    pages: [
      { art: "🥁", text: ["In the village of Buke, people say that a drum can call the rain. The drum belongs to old Mama Zuri. It is tall and made of wood and cow skin, and it lives in a round hut near the market."] },
      { art: "🌾", text: ["This year the rain is late. The maize is short and the river is low. The village chief asks Mama Zuri to play the rain drum for the village."] },
      { art: "👵🏿", text: ["Mama Zuri says, “The drum does not make rain. It makes people remember to work together.” That evening she plays slowly: boom, boom, boom. People come out of their homes and stand in the market."] },
      { art: "🪣", text: ["The people carry water from the well to the young maize. They dig small channels so the water reaches every plant. They work until the moon is high and the children are asleep."] },
      { art: "🌧️", text: ["Two days later, dark clouds gather and rain falls on Buke. Mama Zuri smiles. “The drum called you,” she says, “and you saved the maize.”"] }
    ],
    quiz: [
      { q: "What is the drum made of?", options: ["Wood and cow skin", "Clay and rope", "Metal and cloth", "Bamboo and paper"], answer: 0, level: 1, concept: "detail", hint: "Look at the description on page 1.", explain: "Page 1 says the drum is “tall and made of wood and cow skin.”" },
      { q: "Where does the drum live?", options: ["In the school", "In a round hut near the market", "By the river", "In Mama Zuri's field"], answer: 1, level: 1, concept: "setting", hint: "It is near the place where people buy and sell.", explain: "Page 1 says it “lives in a round hut near the market.”" },
      { q: "Why is the village worried?", options: ["The market is closed", "The rain is late and the maize is short", "The drum is broken", "The children are sick"], answer: 1, level: 2, concept: "problem", hint: "Read page 2.", explain: "Page 2 says, “This year the rain is late. The maize is short and the river is low.”" },
      { q: "What does Mama Zuri say the drum does?", options: ["It makes rain fall", "It calls the chief", "It makes people work together", "It scares the birds"], answer: 2, level: 2, concept: "lesson", hint: "She says it does not make rain.", explain: "Page 3 says, “The drum does not make rain. It makes people remember to work together.”" },
      { q: "How do the people save the maize?", options: ["They build a fence", "They carry water from the well and dig channels", "They cut the maize early", "They pray in the hut"], answer: 2, level: 3, concept: "action", hint: "They do something with water.", explain: "Page 4 says they “carry water from the well to the young maize” and “dig small channels.”" }
    ]
  },
  {
    id: "eb-005",
    title: "The Lantern Keeper",
    author: "Amen Library Original",
    level: "P6–P7",
    emoji: "🏮",
    color: "#2f5d70",
    blurb: "Daniel's old lantern is going to be switched off — until a dark night shows why it still matters.",
    summary: [
      "Daniel keeps the old harbour lantern that his father and grandfather kept before him.",
      "The council plans a new electric lighthouse and will switch the lantern off in March.",
      "On the first dark night, a fishing boat hits the rocks.",
      "Daniel shows the council his father's logbook, and they keep the old lantern for foggy nights.",
      "Daniel teaches two young people to keep it."
    ],
    vocab: [
      { word: "lantern", meaning: "a light with a cover that keeps it safe from wind and rain" },
      { word: "harbour", meaning: "a safe place in the water where boats stay" },
      { word: "logbook", meaning: "a book where someone writes down what happens each day" }
    ],
    askSuggestions: [
      "What does Daniel do every evening?",
      "Why will the old lantern be switched off?",
      "What does Daniel show the council?",
      "What does Daniel say a light is?"
    ],
    pages: [
      { art: "🏮", text: ["Every evening, Daniel climbs the hill above the harbour and lights the old lantern. Its beam sweeps across the water, and the fishing boats follow it home. His father was the lantern keeper before him, and his father's father before that."] },
      { art: "📜", text: ["This winter the council decides to build a new electric lighthouse on the other side of the bay. The old lantern will be switched off in March. Daniel reads the letter twice and puts it in his pocket."] },
      { art: "🌑", text: ["On the first night without the lantern, the harbour is dark. A small boat comes in late, and its captain, a woman named Akello, cannot see the rocks. She runs aground, but no one is hurt."] },
      { art: "📓", text: ["The next morning Daniel walks to the council meeting. He shows them his father's logbook: fifty years of weather, boats, and names. “The new light is good,” Daniel says, “but it does not know this harbour.”"] },
      { art: "🕯️", text: ["The council agrees to keep the old lantern as a second light for foggy nights. Daniel will teach two young people to keep it. “A light is not just a tower,” he tells them. “It is a promise that someone is watching.”"] },
      { art: "⛵", text: ["In March the electric lighthouse shines, and beside it the old lantern burns too. Daniel stands on the hill and counts the boats. Every one comes home."] }
    ],
    quiz: [
      { q: "What does Daniel do every evening?", options: ["He fishes in the harbour", "He lights the old lantern", "He writes to the council", "He cleans the lighthouse"], answer: 1, level: 1, concept: "detail", hint: "The story begins with his evening job.", explain: "Page 1 says, “Every evening, Daniel climbs the hill above the harbour and lights the old lantern.”" },
      { q: "Why will the old lantern be switched off?", options: ["It is broken", "The council is building a new electric lighthouse", "Daniel is leaving", "The harbour is closing"], answer: 1, level: 1, concept: "problem", hint: "Read the letter on page 2.", explain: "Page 2 says the council “decides to build a new electric lighthouse,” so the lantern will be switched off in March." },
      { q: "What happens on the first night without the lantern?", options: ["A boat runs aground on the rocks", "The harbour catches fire", "A storm breaks the tower", "Daniel loses the logbook"], answer: 0, level: 2, concept: "problem", hint: "Captain Akello cannot see something.", explain: "Page 3 says Akello “cannot see the rocks. She runs aground, but no one is hurt.”" },
      { q: "What does Daniel show the council?", options: ["A photo of the harbour", "His father's logbook", "The new lighthouse plans", "A letter from Akello"], answer: 1, level: 2, concept: "action", hint: "It has fifty years of weather, boats, and names.", explain: "Page 4 says, “He shows them his father's logbook: fifty years of weather, boats, and names.”" },
      { q: "What does Daniel say a light is?", options: ["A tower on a hill", "A promise that someone is watching", "A guide for fishermen", "A job for one family"], answer: 1, level: 3, concept: "lesson", hint: "He says it is not just a tower.", explain: "Page 5 says, “A light is not just a tower. It is a promise that someone is watching.”" }
    ]
  },
  {
    id: "eb-006",
    title: "A Letter to the River",
    author: "Amen Library Original",
    level: "P6–P7",
    emoji: "💌",
    color: "#2f7a72",
    blurb: "Sarah writes a letter she cannot send. Her class turns it into a plan.",
    summary: [
      "Sarah sees plastic bottles and bags caught in the reeds near her school.",
      "She writes a letter to the river, but she does not send it.",
      "She reads it to her class, and they decide to clean the river bank every Saturday.",
      "More students and a fisherman join, and the market starts selling cloth bags.",
      "Sarah writes a second letter and floats it downstream in a paper boat."
    ],
    vocab: [
      { word: "reeds", meaning: "tall grass that grows in or near water" },
      { word: "current", meaning: "the movement of water in a river or sea" },
      { word: "downstream", meaning: "in the direction the river is flowing" }
    ],
    askSuggestions: [
      "What does Sarah see in the reeds?",
      "Who does Sarah read the letter to?",
      "What does Mr Opio say a letter can be?",
      "What changes at the market?"
    ],
    pages: [
      { art: "🌊", text: ["Every year, the river carries plastic from the city to the lake. Sarah, who is twelve, sees bottles and bags caught in the reeds near her school. The fish market smells of old plastic."] },
      { art: "✉️", text: ["Sarah writes a letter to the river. “Dear River,” she writes, “I am sorry that we throw things into you. Please tell me what to do.” She reads it twice and puts down her pen."] },
      { art: "🏫", text: ["She does not send the letter. Instead, she reads it to her class. Her teacher, Mr Opio, says, “A letter can be a plan.” The class decides to clean one kilometre of the bank every Saturday."] },
      { art: "🧤", text: ["At first only eight students come. They fill twelve sacks in one morning. A fisherman named Otim joins them and shows them where the current hides the bottles. By the end of the term, forty students come, and the market sells cloth bags instead of plastic ones."] },
      { art: "⛵", text: ["Sarah writes a second letter. “Dear River,” she writes, “we are still learning, but we are listening.” She folds the letter into a paper boat and lets it float downstream."] }
    ],
    quiz: [
      { q: "What does Sarah see in the reeds?", options: ["Fish and birds", "Plastic bottles and bags", "Paper boats", "Cloth bags"], answer: 1, level: 1, concept: "detail", hint: "Read the first page.", explain: "Page 1 says she “sees bottles and bags caught in the reeds near her school.”" },
      { q: "Who does Sarah read the letter to?", options: ["The river", "Her class", "The fish market", "The council"], answer: 1, level: 1, concept: "action", hint: "She is at school.", explain: "Page 3 says, “Instead, she reads it to her class.”" },
      { q: "What does Mr Opio say a letter can be?", options: ["A poem", "A plan", "A secret", "A story"], answer: 1, level: 2, concept: "lesson", hint: "It is one short sentence.", explain: "Page 3 says Mr Opio tells the class, “A letter can be a plan.”" },
      { q: "How often do the students clean the river bank?", options: ["Every day", "Every Saturday", "Once a month", "Every term"], answer: 1, level: 2, concept: "detail", hint: "It is a day of the week.", explain: "Page 3 says the class decides to clean one kilometre of the bank “every Saturday.”" },
      { q: "What changes at the market?", options: ["It stops selling fish", "It sells cloth bags instead of plastic ones", "It moves to the school", "It closes early"], answer: 1, level: 3, concept: "ending", hint: "Look at the end of page 4.", explain: "Page 4 says “the market sells cloth bags instead of plastic ones.”" }
    ]
  }
];
