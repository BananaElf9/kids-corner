// Explore: our own little encyclopedia. Each topic has an "easy" version
// (younger readers) and a "more" version (older readers). [[id|text]] links
// to another topic on this site — there are no links out to the internet.

export const CATEGORIES = [
  { id: "space", name: "Space", emoji: "🚀", colour: "#3a0ca3" },
  { id: "earth", name: "Our Earth", emoji: "🌋", colour: "#e76f51" },
  { id: "animals", name: "Animals", emoji: "🦘", colour: "#2a9d8f" },
  { id: "body", name: "My Body", emoji: "❤️", colour: "#ef476f" },
  { id: "world", name: "The World", emoji: "🗾", colour: "#f4a261" },
  { id: "science", name: "How Things Work", emoji: "🧲", colour: "#4361ee" },
  { id: "faith", name: "Bahá'í Stories", emoji: "🌟", colour: "#06a77d" },
];

export const TOPICS = [
  // ───────── SPACE ─────────
  {
    id: "solar-system", cat: "space", title: "The Sun and Planets", emoji: "☀️",
    easy: [
      "The Sun is a star. It is a giant ball of very hot gas.",
      "Eight planets go around the Sun. We live on planet Earth.",
      "The planets are Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus and Neptune.",
      "Jupiter is the biggest planet. Saturn has beautiful rings.",
    ],
    more: [
      "The Sun is a star — a gigantic ball of glowing gas, mostly hydrogen and helium. It is so big that about a million Earths could fit inside it. Its light takes about 8 minutes to reach us.",
      "Eight planets travel around (orbit) the Sun. In order from the Sun they are Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus and Neptune. A trick to remember them: \"My Very Easy Method Just Speeds Up Naming.\"",
      "The first four are small rocky planets. The last four are giants made mostly of gas and ice. Jupiter is the biggest, and Saturn has the most famous rings, made of chunks of ice and rock.",
      "Earth is the only planet we know of with living things. It is just the right distance from the Sun — not too hot and not too cold — so there is liquid water. Our nearest neighbour in space is the [[moon|Moon]].",
    ],
    facts: [
      "A day on Venus is longer than its year!",
      "Mars looks red because its dust has rust in it.",
      "Jupiter has a storm called the Great Red Spot that is bigger than Earth.",
    ],
    quiz: [
      { q: "What is the Sun?", options: ["A planet", "A star", "A moon"], a: 1 },
      { q: "Which planet is the biggest?", options: ["Jupiter", "Earth", "Mars"], a: 0 },
      { q: "How many planets go around the Sun?", options: ["Five", "Eight", "Twelve"], a: 1 },
    ],
  },
  {
    id: "moon", cat: "space", title: "The Moon", emoji: "🌙",
    easy: [
      "The Moon goes around the Earth.",
      "The Moon does not make its own light. It shines because the Sun lights it up.",
      "The Moon looks like it changes shape. These shapes are called phases.",
      "Astronauts have walked on the Moon!",
    ],
    more: [
      "The Moon is Earth's natural satellite. It takes about 27 days to travel once around the Earth. It is about a quarter as wide as Earth.",
      "The Moon has no light of its own. We see it because sunlight bounces off it. As it moves around us we see different amounts of its sunny side — full moon, half moon, crescent. These are the phases of the Moon, and they repeat about every 29 and a half days.",
      "The Moon has no air and no weather, so footprints left by astronauts can stay there for millions of years. The first people walked on the Moon in 1969.",
      "The Moon's pull helps make the tides in the ocean rise and fall. Find out more about the [[solar-system|Sun and planets]].",
    ],
    facts: [
      "We always see the same side of the Moon.",
      "The dark patches on the Moon are old lava plains.",
      "You would weigh much less on the Moon — you could jump really high!",
    ],
    quiz: [
      { q: "Why does the Moon shine?", options: ["It is on fire", "Sunlight bounces off it", "It has lamps"], a: 1 },
      { q: "What are the Moon's changing shapes called?", options: ["Phases", "Faces", "Seasons"], a: 0 },
      { q: "What does the Moon help make in the sea?", options: ["Waves of fish", "Tides", "Salt"], a: 1 },
    ],
  },
  // ───────── EARTH ─────────
  {
    id: "volcanoes", cat: "earth", title: "Volcanoes", emoji: "🌋",
    easy: [
      "A volcano is a mountain that can let out hot, melted rock.",
      "Melted rock under the ground is called magma. When it comes out, it is called lava.",
      "Lava is super hot and glows red and orange.",
      "When lava cools down, it turns into new rock.",
    ],
    more: [
      "Deep under the ground it is so hot that some rock melts into a thick liquid called magma. A volcano is an opening in the Earth's crust where magma, gas and ash can escape.",
      "When magma reaches the surface it is called lava. Lava can be over 1,000°C — hot enough to melt metal. Some volcanoes ooze lava gently, like the ones in Hawaii. Others explode and blast ash high into the sky.",
      "When lava cools it hardens into new rock. Many islands, such as Hawaii and parts of [[japan|Japan]], were built by volcanoes over a very long time.",
      "Scientists who study volcanoes are called volcanologists. They watch for small earthquakes and gases that warn an eruption may be coming.",
    ],
    facts: [
      "Mount Fuji in Japan is a volcano.",
      "There are volcanoes under the sea too.",
      "Volcanic soil is very good for growing food.",
    ],
    quiz: [
      { q: "What is melted rock called when it comes out of a volcano?", options: ["Magma", "Lava", "Sand"], a: 1 },
      { q: "What happens when lava cools?", options: ["It turns into rock", "It turns into water", "It disappears"], a: 0 },
      { q: "Which famous mountain in Japan is a volcano?", options: ["Mount Everest", "Mount Fuji", "Uluru"], a: 1 },
    ],
  },
  {
    id: "water-cycle", cat: "earth", title: "Where Rain Comes From", emoji: "🌧️",
    easy: [
      "The Sun warms up water in the sea, lakes and puddles.",
      "The water turns into an invisible gas and floats up into the sky.",
      "Up high it cools down and makes clouds.",
      "When the clouds get heavy, the water falls as rain. Then it all starts again!",
    ],
    more: [
      "The water on Earth is always moving in a big loop called the water cycle. The same water has been going around and around for millions of years — the water you drink may once have been drunk by a dinosaur!",
      "1. Evaporation: the Sun heats water in oceans, rivers and lakes, and it turns into water vapour, an invisible gas that rises into the air.",
      "2. Condensation: high up the air is cold, so the vapour cools and turns into tiny droplets. Billions of droplets together make a cloud.",
      "3. Precipitation: when the droplets join up and get too heavy, they fall as rain, hail or snow. 4. Collection: the water runs into rivers, soaks into the ground or flows back to the sea — and the cycle begins again. A rainbow appears when sunlight shines through raindrops — see [[rainbows|Light and Rainbows]].",
    ],
    facts: [
      "A cloud can weigh as much as 100 elephants.",
      "Most of Earth's water is salty sea water.",
      "Snowflakes almost always have six sides.",
    ],
    quiz: [
      { q: "What heats up the water so it rises?", options: ["The Moon", "The Sun", "The wind"], a: 1 },
      { q: "What are clouds made of?", options: ["Tiny water droplets", "Cotton", "Smoke"], a: 0 },
      { q: "What is it called when water falls from clouds?", options: ["Evaporation", "Precipitation", "Collection"], a: 1 },
    ],
  },
  // ───────── ANIMALS ─────────
  {
    id: "dinosaurs", cat: "animals", title: "Dinosaurs", emoji: "🦖",
    easy: [
      "Dinosaurs lived a very, very long time ago, before there were any people.",
      "Some dinosaurs ate plants. Some ate meat.",
      "Tyrannosaurus rex had huge teeth. Stegosaurus had plates on its back.",
      "We know about dinosaurs from their bones, called fossils.",
    ],
    more: [
      "Dinosaurs were reptiles that lived on Earth for about 165 million years. The last big dinosaurs died out about 66 million years ago, most likely after a giant space rock (an asteroid) hit the Earth. People did not appear until millions of years later.",
      "Some dinosaurs were plant-eaters, like the long-necked Brachiosaurus and the spiky Stegosaurus. Others were meat-eaters, like Tyrannosaurus rex, which had teeth as long as bananas.",
      "We learn about dinosaurs from fossils — bones, teeth, eggs and footprints that turned to stone over millions of years. Scientists who study fossils are called palaeontologists. Australia has dinosaur fossils too, and some dinosaur footprints can be seen in Queensland.",
      "Here is an amazing thing: birds are living relatives of dinosaurs! A chicken is more closely related to T. rex than a crocodile is.",
    ],
    facts: [
      "Some dinosaurs had feathers.",
      "The word dinosaur means 'terrible lizard'.",
      "Argentinosaurus was one of the biggest — as long as three buses.",
    ],
    quiz: [
      { q: "What are dinosaur bones turned to stone called?", options: ["Crystals", "Fossils", "Pebbles"], a: 1 },
      { q: "Which animals today are related to dinosaurs?", options: ["Birds", "Cats", "Fish"], a: 0 },
      { q: "Which dinosaur had plates on its back?", options: ["T. rex", "Stegosaurus", "Brachiosaurus"], a: 1 },
    ],
  },
  {
    id: "aussie-animals", cat: "animals", title: "Australian Animals", emoji: "🦘",
    easy: [
      "Australia has animals you can't find anywhere else in the wild.",
      "Kangaroos and koalas carry their babies in a pouch.",
      "A baby kangaroo is called a joey.",
      "The platypus has a duck bill and lays eggs!",
    ],
    more: [
      "Australia has been an island for a very long time, so many of its animals are found nowhere else in the wild.",
      "Kangaroos, koalas and wombats are marsupials. Their babies, called joeys, are born tiny — about the size of a jellybean — and grow inside their mother's pouch. A wombat's pouch faces backwards so it doesn't fill with dirt while she digs!",
      "The platypus and the echidna are monotremes: mammals that lay eggs. The platypus has a bill like a duck, a tail like a beaver and webbed feet. It finds food underwater by sensing tiny electric signals.",
      "Koalas eat eucalyptus (gum) leaves and sleep up to 20 hours a day. Kangaroos can't walk backwards easily, which is one reason they are on Australia's coat of arms — a country moving forward. Want something older? Visit the [[dinosaurs|dinosaurs]].",
    ],
    facts: [
      "Wombat poo is cube-shaped!",
      "A red kangaroo can jump about 8 metres in one hop.",
      "Kookaburras sound like they are laughing.",
    ],
    quiz: [
      { q: "What is a baby kangaroo called?", options: ["A cub", "A joey", "A kit"], a: 1 },
      { q: "Which animal lays eggs?", options: ["Platypus", "Koala", "Kangaroo"], a: 0 },
      { q: "What do koalas eat?", options: ["Fish", "Gum leaves", "Grass seeds"], a: 1 },
    ],
  },
  {
    id: "bees", cat: "animals", title: "Busy Bees", emoji: "🐝",
    easy: [
      "Bees fly from flower to flower to drink nectar.",
      "They make honey from the nectar.",
      "Bees help flowers make seeds so new plants can grow.",
      "Honeybees live together in a hive with a queen bee.",
    ],
    more: [
      "Bees drink a sweet juice from flowers called nectar. Honeybees carry it back to their hive and turn it into honey, which they store in wax cells shaped like hexagons.",
      "As a bee visits flowers, yellow powder called pollen sticks to its fuzzy body and gets carried to the next flower. This is called pollination, and it helps plants make fruit and seeds. About a third of the food we eat depends on pollinators like bees.",
      "A honeybee hive can have tens of thousands of bees. There is one queen, who lays the eggs. The worker bees are all female; they clean, build, guard and collect food. The male bees are called drones.",
      "Bees talk to each other by dancing! A 'waggle dance' tells the other bees which direction and how far away the flowers are. Plants need water too — find out [[water-cycle|where rain comes from]].",
    ],
    facts: [
      "Australia has over 1,500 kinds of native bees.",
      "Some native bees have no sting at all.",
      "Honey found in ancient Egyptian tombs was still good to eat!",
    ],
    quiz: [
      { q: "What do bees make honey from?", options: ["Nectar", "Leaves", "Water"], a: 0 },
      { q: "Who lays the eggs in a hive?", options: ["The drones", "The queen", "The workers"], a: 1 },
      { q: "How do bees tell each other where flowers are?", options: ["They sing", "They dance", "They draw maps"], a: 1 },
    ],
  },
  {
    id: "octopus", cat: "animals", title: "The Clever Octopus", emoji: "🐙",
    easy: [
      "An octopus has eight arms.",
      "It can change colour to hide.",
      "If it gets scared, it squirts ink and swims away.",
      "Octopuses are very clever. They can solve puzzles!",
    ],
    more: [
      "The octopus lives in the ocean and has eight arms covered in suckers. Each sucker can taste and feel what it touches.",
      "An octopus has three hearts and blue blood. It has no bones at all, so it can squeeze through any gap bigger than its beak.",
      "Special cells in its skin let it change colour and pattern in less than a second, so it can blend in with rocks, sand or coral. If danger comes, it squirts a cloud of dark ink and jets away.",
      "Octopuses are some of the smartest animals in the sea. They can open jars, find their way through mazes and even play. Another clever creature on land: [[bees|the bee]].",
    ],
    facts: [
      "An octopus has three hearts.",
      "The blue-ringed octopus lives in Australian rock pools — never touch one!",
      "Octopuses have a beak like a parrot.",
    ],
    quiz: [
      { q: "How many arms does an octopus have?", options: ["Six", "Eight", "Ten"], a: 1 },
      { q: "How many hearts does an octopus have?", options: ["One", "Two", "Three"], a: 2 },
      { q: "What does an octopus squirt when scared?", options: ["Ink", "Bubbles", "Sand"], a: 0 },
    ],
  },
  // ───────── BODY ─────────
  {
    id: "heart", cat: "body", title: "Your Amazing Heart", emoji: "❤️",
    easy: [
      "Your heart is a muscle in your chest.",
      "It pumps blood all around your body.",
      "Your heart beats all day and all night, even when you sleep.",
      "Running and playing make your heart strong.",
    ],
    more: [
      "Your heart is a muscle about the size of your fist. It sits in your chest, a little to the left. It is a pump that pushes blood through tubes called blood vessels to every part of your body.",
      "Blood carries oxygen from your lungs and goodness from your food to all your cells. Then it comes back to the heart to be sent out again. Blood goes all the way around your body in under a minute!",
      "Each 'lub-dub' sound is your heart's valves closing, like little doors. A child's heart beats about 80 to 100 times a minute when resting — and faster when you run.",
      "You can feel your pulse on your wrist or neck. Exercise, good food and sleep keep your heart healthy. The heart is also a symbol of love — like the quote you can learn in Memorise: 'In the garden of thy heart plant naught but the rose of love.'",
    ],
    facts: [
      "Your heart beats about 100,000 times a day.",
      "If you laid out all your blood vessels, they would go around the Earth twice.",
      "A blue whale's heart is as big as a small car.",
    ],
    quiz: [
      { q: "What does your heart pump?", options: ["Air", "Blood", "Water"], a: 1 },
      { q: "About how big is your heart?", options: ["Your fist", "A football", "A pea"], a: 0 },
      { q: "What makes your heart strong?", options: ["Exercise", "Lollies", "Staying up late"], a: 0 },
    ],
  },
  // ───────── WORLD ─────────
  {
    id: "japan", cat: "world", title: "Japan", emoji: "🗾",
    easy: [
      "Japan is a country made of islands in Asia.",
      "Its biggest city is Tokyo.",
      "People in Japan often eat rice, fish and noodles with chopsticks.",
      "In spring, the cherry trees are covered in pink flowers.",
    ],
    more: [
      "Japan is an island country in East Asia. It has four main islands and thousands of small ones. Its capital, Tokyo, is one of the biggest cities in the world.",
      "Japan has many mountains and [[volcanoes|volcanoes]]; the tallest is Mount Fuji. It also has lots of earthquakes, so buildings are made to sway safely.",
      "Japanese food includes rice, sushi, ramen noodles and miso soup. People say 'itadakimasu' before eating, a way of saying thank you for the food. Bowing is a polite way to say hello.",
      "Japan is famous for bullet trains (Shinkansen) that go over 300 km/h, for cherry blossom (sakura) in spring, and for long traditions such as sumo wrestling and the samurai warriors of old.",
    ],
    facts: [
      "Japanese uses three kinds of writing: hiragana, katakana and kanji.",
      "Some Japanese vending machines sell hot corn soup!",
      "Japan's name in Japanese, Nihon, means 'origin of the sun'.",
    ],
    quiz: [
      { q: "What is the capital of Japan?", options: ["Tokyo", "Osaka", "Kyoto"], a: 0 },
      { q: "What are Japan's fast trains called?", options: ["Shinkansen", "Sushi", "Sakura"], a: 0 },
      { q: "What does 'sakura' mean?", options: ["Volcano", "Cherry blossom", "Noodles"], a: 1 },
    ],
  },
  {
    id: "egypt", cat: "world", title: "Ancient Egypt", emoji: "🏺",
    easy: [
      "Long ago, people in Egypt built huge pyramids.",
      "Their kings were called pharaohs.",
      "They wrote with little pictures called hieroglyphs.",
      "The River Nile gave them water to grow food in the desert.",
    ],
    more: [
      "Ancient Egypt was one of the world's first great civilisations. It began about 5,000 years ago along the River Nile in northern Africa. Every year the Nile flooded and left rich mud behind, so farmers could grow wheat and other crops in the middle of the desert.",
      "Egypt was ruled by kings called pharaohs. The Great Pyramid of Giza was built as a tomb for the pharaoh Khufu. It took about 20 years and around 2.3 million giant stone blocks, and for almost 4,000 years it was the tallest building on Earth.",
      "Egyptians wrote using hieroglyphs — pictures that stood for sounds and ideas. They wrote on paper made from the papyrus plant. Nobody could read hieroglyphs for a long time, until the Rosetta Stone helped scholars crack the code.",
      "Egyptians also invented a kind of calendar with 365 days, and they loved board games. Their honey could last for thousands of years — read about [[bees|bees]].",
    ],
    facts: [
      "Egyptians made mummies to preserve bodies.",
      "Cats were very special in ancient Egypt.",
      "The pyramids were built by skilled workers, not slaves, say most experts today.",
    ],
    quiz: [
      { q: "What were Egyptian kings called?", options: ["Emperors", "Pharaohs", "Sultans"], a: 1 },
      { q: "What river did ancient Egypt grow up along?", options: ["The Nile", "The Murray", "The Amazon"], a: 0 },
      { q: "What is picture writing called?", options: ["Hieroglyphs", "Emojis", "Letters"], a: 0 },
    ],
  },
  // ───────── SCIENCE ─────────
  {
    id: "rainbows", cat: "science", title: "Light and Rainbows", emoji: "🌈",
    easy: [
      "Sunlight looks white, but it is really made of many colours.",
      "When sunlight shines through raindrops, the colours split apart.",
      "That makes a rainbow!",
      "Rainbow colours are red, orange, yellow, green, blue, indigo and violet.",
    ],
    more: [
      "Light from the Sun looks white, but it is actually a mixture of all the colours. In the 1660s the scientist Isaac Newton showed this by shining sunlight through a glass prism, which spread it into a band of colours.",
      "Raindrops act like tiny prisms. When sunlight enters a drop it bends, bounces off the back of the drop and bends again on the way out. Each colour bends by a slightly different amount, so the colours fan out — red on the outside of the bow, violet on the inside.",
      "To see a rainbow, the Sun must be behind you and rain in front of you. That's why rainbows often appear in the late afternoon after a shower. Sometimes there is a fainter second rainbow with the colours the other way round.",
      "Remember the colours with the name ROY G BIV: Red, Orange, Yellow, Green, Blue, Indigo, Violet. Rainbows need rain — learn [[water-cycle|where rain comes from]].",
    ],
    facts: [
      "From an aeroplane you can sometimes see a rainbow as a full circle.",
      "No two people see exactly the same rainbow.",
      "You can make a rainbow with a garden hose on a sunny day.",
    ],
    quiz: [
      { q: "What is white sunlight made of?", options: ["Only yellow", "All the colours", "Nothing"], a: 1 },
      { q: "Where must the Sun be to see a rainbow?", options: ["Behind you", "In front of you", "Under you"], a: 0 },
      { q: "Which colour is on the outside of a rainbow?", options: ["Violet", "Green", "Red"], a: 2 },
    ],
  },
  {
    id: "magnets", cat: "science", title: "Magnets", emoji: "🧲",
    easy: [
      "A magnet can pull some metal things towards it.",
      "Magnets stick to iron and steel, like paper clips.",
      "Every magnet has two ends called poles: north and south.",
      "Two different poles pull together. Two the same push apart!",
    ],
    more: [
      "A magnet makes an invisible force that can pull, or attract, things made of iron, nickel and cobalt — and steel, which contains iron. It won't attract wood, plastic, paper, or metals such as aluminium and copper.",
      "Every magnet has a north pole and a south pole. Opposite poles attract (north pulls south), and like poles repel (north pushes north away). Try it with two fridge magnets!",
      "The whole Earth is a giant magnet, because of the hot, moving iron deep in its core. A compass has a tiny magnetic needle that lines up with Earth's magnetism, so it points north. Sailors and explorers used compasses to find their way.",
      "Magnets are inside lots of things: speakers, motors, fridge doors and even some trains, which float above the track using magnets. Find out about the hot inside of the Earth at [[volcanoes|volcanoes]].",
    ],
    facts: [
      "Some birds may use Earth's magnetism to find their way.",
      "If you cut a magnet in half, you get two magnets!",
      "Maglev trains float on magnets and can go over 400 km/h.",
    ],
    quiz: [
      { q: "Which will a magnet pick up?", options: ["A paper clip", "A pencil", "A rubber"], a: 0 },
      { q: "What happens with two north poles?", options: ["They pull together", "They push apart", "Nothing"], a: 1 },
      { q: "Which way does a compass needle point?", options: ["North", "Up", "To the Sun"], a: 0 },
    ],
  },
  // ───────── FAITH ─────────
  {
    id: "the-bab", cat: "faith", title: "The Báb", emoji: "🌅",
    easy: [
      "The Báb was a Messenger of God. He lived in Persia, which is now Iran.",
      "'The Báb' means 'the Gate'.",
      "He told people that another great Messenger of God was coming very soon.",
      "Even as a child, the Báb was kind, wise and always truthful.",
    ],
    more: [
      "The Báb was born in the city of Shiraz, in Persia (now Iran), in 1819. His name was Siyyid 'Alí-Muhammad. Even as a boy He was known for His wisdom, gentleness and goodness, and His teacher was amazed by how much He understood.",
      "In 1844 He announced that He was a Messenger of God. He took the title 'the Báb', which means 'the Gate', because He came to open the way for another Messenger who would soon appear — [[bahaullah|Bahá'u'lláh]].",
      "Many people loved His teachings and followed Him. They were called Bábís. But the leaders of the country were afraid of His message, so He was put in prison, and in 1850 He was martyred in the city of Tabriz.",
      "Today His resting place is a beautiful golden-domed Shrine on Mount Carmel in Haifa, surrounded by gardens and terraces. Bahá'ís celebrate the Declaration of the Báb on 23 May and His Birth as one of the Twin Holy Birthdays.",
    ],
    facts: [
      "The Báb's Declaration was on the evening of 22 May 1844.",
      "His Shrine in Haifa has a golden dome.",
      "The Twin Holy Birthdays celebrate the Báb and Bahá'u'lláh together.",
    ],
    quiz: [
      { q: "What does 'the Báb' mean?", options: ["The Gate", "The King", "The Light"], a: 0 },
      { q: "Which city was the Báb born in?", options: ["Tehran", "Shiraz", "Haifa"], a: 1 },
      { q: "Who did the Báb say was coming?", options: ["A new king", "Another Messenger of God", "A great teacher of maths"], a: 1 },
    ],
  },
  {
    id: "bahaullah", cat: "faith", title: "Bahá'u'lláh", emoji: "☀️",
    easy: [
      "Bahá'u'lláh is the Messenger of God for today.",
      "His name means 'the Glory of God'.",
      "He taught that all people are one family.",
      "He wrote many beautiful prayers and Writings, like the Hidden Words.",
    ],
    more: [
      "Bahá'u'lláh was born in Tehran, Persia, in 1817. His family was rich and important, but He was known as 'the Father of the Poor' because He was so generous to people in need.",
      "He followed [[the-bab|the Báb]], and because of this He was thrown into a terrible underground prison called the Síyáh-Chál, the Black Pit. There, in 1852, God revealed to Him that He was the Messenger the Báb had promised.",
      "Bahá'u'lláh was sent away from His home again and again — to Baghdad, Constantinople, Adrianople and finally the prison-city of 'Akká in the Holy Land. In 1863, in the Garden of Ridván in Baghdad, He announced His mission, which Bahá'ís celebrate every year at the Festival of Ridván.",
      "He taught that there is one God, that all religions come from God, and that all people are one family who should live in unity and peace. Many of the quotes you memorise come from His Writings. After Him, His son [[abdul-baha|'Abdu'l-Bahá]] led the Bahá'ís.",
    ],
    facts: [
      "'Bahá' means 'Glory'.",
      "Ridván lasts 12 days and means 'Paradise'.",
      "His Shrine at Bahjí, near 'Akká, is the holiest place on Earth for Bahá'ís.",
    ],
    quiz: [
      { q: "What does Bahá'u'lláh mean?", options: ["The Glory of God", "The Gate", "The Servant"], a: 0 },
      { q: "What was He called because He helped the poor?", options: ["Father of the Poor", "King of Kindness", "The Teacher"], a: 0 },
      { q: "What did Bahá'u'lláh teach about all people?", options: ["They are one family", "Some are better", "They should stay apart"], a: 0 },
    ],
  },
  {
    id: "abdul-baha", cat: "faith", title: "'Abdu'l-Bahá", emoji: "🤲",
    easy: [
      "'Abdu'l-Bahá was the eldest son of Bahá'u'lláh.",
      "His name means 'Servant of Bahá'.",
      "He was the perfect example of how to live — always kind and loving.",
      "He gave His things to the poor and loved children very much.",
    ],
    more: [
      "'Abdu'l-Bahá was born in 1844 — on the very same night that [[the-bab|the Báb]] declared His mission. He was the eldest son of [[bahaullah|Bahá'u'lláh]], and He shared His Father's exiles and imprisonment from the time He was a young boy.",
      "Bahá'u'lláh appointed Him to lead the Bahá'ís and explain the Writings. He chose the name 'Abdu'l-Bahá, which means 'Servant of Bahá', because He wanted to be a servant to everyone.",
      "Many stories show His kindness. He gave away His own coat to a poor man, made sure the poor of 'Akká had food each week, and visited the sick. When He was finally free, He travelled to Egypt, Europe and North America, speaking about the oneness of humanity and peace.",
      "Bahá'ís call Him 'the Master' and 'the perfect Exemplar' — the best example of how to live the teachings. Many of the quotes you memorise, like 'Truthfulness is the foundation of all human virtues', are His words.",
    ],
    facts: [
      "He was knighted by the British for preventing famine in the Holy Land.",
      "He loved flowers and often gave them to visitors.",
      "He travelled to the West in 1911–1913.",
    ],
    quiz: [
      { q: "What does 'Abdu'l-Bahá mean?", options: ["Servant of Bahá", "Son of the King", "The Gate"], a: 0 },
      { q: "Whose son was 'Abdu'l-Bahá?", options: ["The Báb's", "Bahá'u'lláh's", "A shopkeeper's"], a: 1 },
      { q: "What is 'Abdu'l-Bahá called because He showed how to live?", options: ["The perfect Exemplar", "The Builder", "The Explorer"], a: 0 },
    ],
  },
];

export function topic(id) { return TOPICS.find((t) => t.id === id); }
export function category(id) { return CATEGORIES.find((c) => c.id === id); }
