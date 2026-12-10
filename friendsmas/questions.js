// TCC's Friendsmas 2026 Quiz: questions. c = index of the correct option (0-3).
// img = picture-question images (first one that loads is used).
const WM = f => "https://commons.wikimedia.org/wiki/Special:FilePath/" + encodeURIComponent(f) + "?width=1600";
const QUESTIONS = [
  {q: "Which country started the tradition of bringing a Christmas tree indoors?",
   o: ["Norway", "Germany", "Britain", "USA"], c: 1,
   x: "German families decorated fir trees from the 1500s. Queen Victoria's German husband, Prince Albert, made it popular in Britain."},
  {q: "In Japan, millions of people eat what for Christmas dinner?",
   o: ["Sushi", "Turkey ramen", "KFC", "Pizza"], c: 2,
   x: "A 1974 advertising campaign, “Kentucky for Christmas!”, stuck. Families order their buckets weeks in advance."},
  {q: "In Home Alone, where is Kevin's family flying to when they leave him behind?",
   o: ["Paris", "London", "Rome", "Florida"], c: 0,
   x: "His mum realises he's missing mid-flight, and Kevin takes on the Wet Bandits alone."},
  {q: "Which pop star was born on 13 December 1989?",
   o: ["Beyoncé", "Adele", "Rihanna", "Taylor Swift"], c: 3,
   x: "Taylor Swift. Her album 1989 is named after her birth year."},
  {q: "Which city's famous Christmas tree is this?", pic: true,
   img: [WM("Christmas_Tree_at_Rockefeller_Center_IV.jpg"), WM("Rockefeller_Center_Christmas_Tree_03.jpg"), WM("Rockefeller_Centre_christmas_tree_cropped.jpg")],
   o: ["Chicago", "New York", "Toronto", "Washington, D.C."], c: 1,
   x: "New York's Rockefeller Center. A tree has gone up there every year since the 1930s."},
  {q: "Who is famously blamed for banning Christmas in England in the 1640s and 1650s?",
   o: ["Henry VIII", "Elizabeth I", "Oliver Cromwell", "Charles II"], c: 2,
   x: "Cromwell's Puritan Parliament saw Christmas as a drunken, pagan festival and banned it. Charles II brought it back in 1660."},
  {q: "Which film's hero lists “candy, candy canes, candy corns and syrup” as the four main food groups?",
   o: ["Elf", "The Grinch", "Jingle All the Way", "The Santa Clause"], c: 0,
   x: "Will Ferrell plays Buddy, a human raised by elves at the North Pole."},
  {q: "In Austria, who punishes naughty children alongside St Nicholas?",
   o: ["The Grinch", "Belsnickel", "Jack Frost", "Krampus"], c: 3,
   x: "Krampus is a horned, half-goat demon. On 5 December, people dress as him and run through the streets."},
  {q: "Which famous scientist was born on Christmas Day?",
   o: ["Galileo", "Isaac Newton", "Charles Darwin", "Albert Einstein"], c: 1,
   x: "Isaac Newton, on 25 December 1642 by the old Julian calendar. On today's calendar it would be 4 January 1643."},
  {q: "Which country gifts this tree to London every year?", pic: true,
   img: [WM("Trafalgar_Square_Christmas_tree8.jpg"), WM("Trafalgar_Square_Christmas_Carols_-_Dec_2006.jpg")],
   o: ["Sweden", "Denmark", "Norway", "Germany"], c: 2,
   x: "Norway has sent the Trafalgar Square tree every year since 1947, as thanks for Britain's support in World War II."},
  {q: "In It's a Wonderful Life, what happens every time a bell rings?",
   o: ["An angel gets its wings", "A child gets a present", "Santa leaves the North Pole", "A star falls"], c: 0,
   x: "“Every time a bell rings, an angel gets his wings.” Clarence the angel finally earns his at the end of the 1946 classic."},
  {q: "In Catalonia, what odd figure is hidden in the nativity scene?",
   o: ["A man drinking", "A man singing", "A man sleeping", "A man pooing"], c: 3,
   x: "The caganer, a crouching man doing his business. He's said to bring luck by fertilising the earth."},
  {q: "Why is Boxing Day called Boxing Day?",
   o: ["Boxing matches", "Christmas boxes given to servants", "Packing away decorations", "Boxes of leftovers"], c: 1,
   x: "Servants and tradespeople got gifts or money in a “Christmas box” on the day after Christmas."},
  {q: "In A Christmas Carol, what is Scrooge's first name?",
   o: ["Jacob", "Bartholomew", "Ebenezer", "Edmund"], c: 2,
   x: "Ebenezer Scrooge. Jacob Marley is his dead business partner, who comes back as a ghost to warn him."},
  {q: "When did Coca-Cola's “Holidays Are Coming” truck advert first air?", pic: true,
   img: [WM("Coca_Cola_Lorry_All_Lit_Up_(23658692015).jpg"), WM("Coca-Cola_Christmas_Truck_J1.jpg"), WM("Coca-cola_truck.jpg")],
   o: ["1993", "1995", "1997", "1999"], c: 1,
   x: "1995. The glowing red trucks have announced Christmas on TV almost every year since."},
  {q: "On Christmas Eve, Norwegians traditionally hide what?",
   o: ["Their shoes", "Their brooms", "The presents"], c: 1,
   x: "Folklore says witches and evil spirits come out on Christmas Eve looking for something to ride."},
  {q: "Which rapper was born on 4 December 1969?",
   o: ["Kanye West", "Drake", "Eminem", "Jay-Z"], c: 3,
   x: "Jay-Z is a December baby. Beyoncé was born in September."},
  {q: "In Die Hard, which building do the terrorists take over on Christmas Eve?",
   o: ["Trump Tower", "Nakatomi Plaza", "Empire State Building", "Wayne Tower"], c: 1,
   x: "Nakatomi Plaza. Whether Die Hard counts as a Christmas film is still argued over every December."},
  {q: "During the 1914 Christmas truce, what did British and German soldiers play in no man's land?",
   o: ["Cricket", "Cards", "Football", "Rugby"], c: 2,
   x: "Football. Both sides stopped fighting, swapped gifts and sang carols before the war resumed."},
  {q: "When did this singer release “All I Want for Christmas Is You”?", pic: true,
   img: [WM("Mariah_Carey11_Edwards_Dec_1998.jpg"), WM("Mariah_Carey_@_2010_Academy_Awards.jpg")],
   o: ["1989", "1994", "1999", "2004"], c: 1,
   x: "Mariah Carey released it in 1994. It took 25 years to reach US number 1, finally getting there in 2019."}
];
const TIME_LIMIT = 20;          // seconds per question
const SHAPES = ["▲", "◆", "●", "■"];   // ▲ ◆ ● ■
// Correct answers score 500–1000: faster = more
function points(qi, choice, ms){ if (choice !== QUESTIONS[qi].c || ms == null || ms > (TIME_LIMIT + 2) * 1000) return 0;
  return Math.round(1000 - 500 * Math.min(1, Math.max(0, ms) / (TIME_LIMIT * 1000))); }
// Totals: {player_id: score}. a.ms is set by the database (time since the question started).
function totals(answers, upto){ const t = {};
  for (const a of answers){ if (upto != null && a.q > upto) continue; t[a.player_id] = (t[a.player_id] || 0) + points(a.q, a.choice, a.ms); }
  return t; }

// WhatInTheWorld Games shout-out (intro screen + end screen)
const PLUG = {url: "https://whatintheworldgames.com", show: "whatintheworldgames.com", game: "more free games"};
