// Recall: Christmas · Advent Puzzle. One grid per day, 1 to 24 December.
// Each puzzle: four groups, easiest first: green, gold, red, black (wordplay).
// Every tile must belong to exactly one group, and no tile repeats within a puzzle.
const ADVENT_YEAR = 2026;
const G = (name, tiles) => ({name, tiles});
const ADVENT = [
  {day: 1, fact: "Tchaikovsky's ballet The Nutcracker premiered in St Petersburg in 1892.", groups: [
    G("Santa's reindeer", ["Dasher", "Dancer", "Prancer", "Comet"]),
    G("On the Christmas tree", ["Bauble", "Tinsel", "Star", "Lights"]),
    G("Christmas films", ["Elf", "Klaus", "Scrooged", "Gremlins"]),
    G("___cracker", ["Fire", "Nut", "Safe", "Wise"])]},
  {day: 2, fact: "The Spice Girls had three UK Christmas number ones in a row, from 1996 to 1998.", groups: [
    G("Christmas dinner", ["Turkey", "Stuffing", "Sprouts", "Gravy"]),
    G("In a Christmas stocking", ["Satsuma", "Chocolate coins", "Socks", "Toothbrush"]),
    G("Had a UK Christmas number one", ["Slade", "LadBaby", "Wham!", "Spice Girls"]),
    G("Family ___", ["Tree", "Fortunes", "Guy", "Man"])]},
  {day: 3, fact: "Charles Dickens wrote A Christmas Carol in about six weeks, in the autumn of 1843.", groups: [
    G("Snowy things", ["Snowman", "Snowball", "Snowflake", "Snowdrift"]),
    G("First word of a carol", ["Silent", "Away", "Jingle", "Deck"]),
    G("A Christmas Carol characters", ["Scrooge", "Marley", "Tiny Tim", "Fezziwig"]),
    G("___ pudding", ["Black", "Yorkshire", "Rice", "Bread"])]},
  {day: 4, fact: "London sweet-maker Tom Smith invented the Christmas cracker in the 1840s.", groups: [
    G("Inside a cracker", ["Paper hat", "Joke", "Toy", "Snap"]),
    G("Santa around the world", ["Joulupukki", "Sinterklaas", "Père Noël", "Babbo Natale"]),
    G("Home Alone characters", ["Kevin", "Marv", "Harry", "Buzz"]),
    G("___ box", ["Gift", "Post", "Lunch", "Juke"])]},
  {day: 5, fact: "Holly and ivy decorated homes in winter long before Christmas, because they stay green when everything else dies back.", groups: [
    G("Birds in The Twelve Days of Christmas", ["Partridge", "Turtle dove", "French hen", "Calling bird"]),
    G("Christmas plants", ["Holly", "Ivy", "Mistletoe", "Poinsettia"]),
    G("Christmas Day TV favourites", ["Doctor Who", "Gavin & Stacey", "Strictly", "Call the Midwife"]),
    G("Red ___", ["Nose", "Carpet", "Velvet", "Card"])]},
  {day: 6, fact: "6 December is St Nicholas Day. In much of Europe, children leave their shoes out the night before for him to fill.", groups: [
    G("Santa's essentials", ["Sleigh", "Sack", "Elves", "Reindeer"]),
    G("“Christmas” in other languages", ["Noël", "Navidad", "Natale", "Weihnachten"]),
    G("Christmas visitors around the world", ["Krampus", "La Befana", "Yule Lads", "Sinterklaas"]),
    G("Boxing ___", ["Day", "Gloves", "Ring", "Clever"])]},
  {day: 7, fact: "Yule comes from an ancient midwinter festival celebrated by Germanic peoples long before Christianity arrived.", groups: [
    G("Christmas treats", ["Candy cane", "Mince pie", "Yule log", "Gingerbread"]),
    G("New York at Christmas", ["Rockefeller", "Macy's", "Central Park", "Times Square"]),
    G("Christmas singers (first names)", ["Mariah", "Bing", "Ariana", "Brenda"]),
    G("___tide", ["Yule", "Easter", "Rip", "Noon"])]},
  {day: 8, fact: "Pizza Hut launched the stuffed crust pizza in 1995.", groups: [
    G("Wrap up warm", ["Scarf", "Gloves", "Hat", "Jumper"]),
    G("In the nativity", ["Manger", "Shepherds", "Donkey", "Star"]),
    G("Dickens novels", ["Bleak House", "Hard Times", "Little Dorrit", "Great Expectations"]),
    G("Stuffed ___", ["Turkey", "Shirt", "Animal", "Crust"])]},
  {day: 9, fact: "Jingle Bells was first published in 1857, under the title One Horse Open Sleigh.", groups: [
    G("Winter sports", ["Skiing", "Sledging", "Ice skating", "Snowboarding"]),
    G("Famous Christmas markets", ["Cologne", "Vienna", "Strasbourg", "Nuremberg"]),
    G("In Love Actually", ["Hugh Grant", "Emma Thompson", "Keira Knightley", "Bill Nighy"]),
    G("___bell", ["Jingle", "Door", "Dumb", "Blue"])]},
  {day: 10, fact: "Pantomime dames have been played by men since the 1800s.", groups: [
    G("Christmas drinks", ["Mulled wine", "Eggnog", "Hot chocolate", "Sherry"]),
    G("Pantomimes", ["Cinderella", "Aladdin", "Peter Pan", "Jack and the Beanstalk"]),
    G("Wrapping presents", ["Sellotape", "Ribbon", "Gift tag", "Scissors"]),
    G("Famous Dames (first names)", ["Judi", "Edna", "Shirley", "Helen"])]},
  {day: 11, fact: "The Nordmann fir is the UK's most popular real Christmas tree, partly because it drops fewer needles.", groups: [
    G("Christmas trees", ["Norway spruce", "Nordmann fir", "Scots pine", "Blue spruce"]),
    G("On a Christmas jumper", ["Reindeer", "Snowflake", "Pudding", "Penguin"]),
    G("Characters in Elf", ["Buddy", "Jovie", "Walter", "Papa Elf"]),
    G("Snow ___", ["Drop", "Plough", "Patrol", "Globe"])]},
  {day: 12, fact: "The first printed Advent calendars were made in Germany in the early 1900s.", groups: [
    G("At a carol service", ["Choir", "Organ", "Hymn sheet", "Collection"]),
    G("Advent ___", ["Calendar", "Wreath", "Candle", "Sunday"]),
    G("The office party", ["Secret Santa", "Christmas jumper", "Raffle", "Buffet"]),
    G("Things you can pull", ["Cracker", "Pint", "Muscle", "Sickie"])]},
  {day: 13, fact: "13 December is St Lucia's Day. In Sweden, girls lead processions wearing a crown of candles.", groups: [
    G("Christmas colours", ["Red", "Green", "Gold", "Silver"]),
    G("Christmas in Sweden", ["Lucia", "Glögg", "Straw goat", "Saffron buns"]),
    G("Frozen characters", ["Elsa", "Anna", "Olaf", "Kristoff"]),
    G("Famous Snows (first names)", ["Jon", "Dan", "Peter", "Brittany"])]},
  {day: 14, fact: "Quality Street was launched in 1936 by Mackintosh's in Halifax.", groups: [
    G("Christmas board games", ["Monopoly", "Scrabble", "Cluedo", "Trivial Pursuit"]),
    G("Chocolate tins", ["Quality Street", "Celebrations", "Roses", "Heroes"]),
    G("Strictly judges", ["Shirley", "Motsi", "Anton", "Craig"]),
    G("___ bag", ["Goody", "Sleeping", "Tea", "Lucky"])]},
  {day: 15, fact: "Aldi's Kevin the Carrot first appeared in its Christmas advert in 2016.", groups: [
    G("On the Christmas dinner plate", ["Roast potatoes", "Parsnips", "Cranberry sauce", "Bread sauce"]),
    G("Carols", ["O Holy Night", "The First Noel", "Hark the Herald", "Once in Royal David's City"]),
    G("Famous for Christmas adverts", ["John Lewis", "Coca-Cola", "Aldi", "Sainsbury's"]),
    G("Famous Kevins", ["McCallister", "Bacon", "Hart", "The Carrot"])]},
  {day: 16, fact: "Chris Van Allsburg's book The Polar Express was published in 1985.", groups: [
    G("At the North Pole", ["Workshop", "Elves", "Sleigh", "Toys"]),
    G("Christmas in Australia", ["Beach", "Barbecue", "Prawns", "Sunscreen"]),
    G("The Polar Express", ["Conductor", "Train", "Bell", "Hot chocolate"]),
    G("Hidden “elf”", ["Shelf", "Herself", "Twelfth", "Delft"])]},
  {day: 17, fact: "Bing Crosby's White Christmas is the best-selling single of all time, with over 50 million copies.", groups: [
    G("Left out for Santa", ["Mince pie", "Sherry", "Carrot", "Milk"]),
    G("In the nativity story", ["Mary", "Joseph", "Gabriel", "Herod"]),
    G("Christmas singers (surnames)", ["Carey", "Crosby", "Bublé", "Lee"]),
    G("Mary ___", ["Berry", "Poppins", "Shelley", "Rose"])]},
  {day: 18, fact: "Hamleys opened in 1760 and is one of the oldest toy shops in the world.", groups: [
    G("Christmas characters", ["Rudolph", "Frosty", "Grinch", "Scrooge"]),
    G("Christmas desserts", ["Trifle", "Christmas pudding", "Yule log", "Pavlova"]),
    G("London's festive shops", ["Harrods", "Selfridges", "Liberty", "Hamleys"]),
    G("___ pie", ["Pork", "Humble", "Cottage", "American"])]},
  {day: 19, fact: "Raymond Briggs' The Snowman, published in 1978, has no words at all.", groups: [
    G("Wintry weather", ["Frost", "Snow", "Sleet", "Hail"]),
    G("In a Christmas pudding", ["Suet", "Raisins", "Brandy", "Sixpence"]),
    G("The Snowman", ["Father Christmas", "Snowman", "Snowdog", "James"]),
    G("Brain ___", ["Freeze", "Storm", "Wave", "Teaser"])]},
  {day: 20, fact: "Kiribati's Line Islands are the first place on Earth to reach Christmas Day, 14 hours ahead of the UK.", groups: [
    G("Christmas presents", ["Socks", "Perfume", "Candle", "Vouchers"]),
    G("Among the first to reach Christmas Day", ["Kiribati", "Tonga", "Samoa", "New Zealand"]),
    G("Die Hard", ["McClane", "Gruber", "Nakatomi", "Argyle"]),
    G("___worm", ["Book", "Glow", "Silk", "Earth"])]},
  {day: 21, fact: "The winter solstice, around 21 December, is the shortest day of the year in the northern hemisphere.", groups: [
    G("Things you hang", ["Stocking", "Wreath", "Bauble", "Mistletoe"]),
    G("Classic sitcom Christmas specials", ["Only Fools and Horses", "Gavin & Stacey", "The Royle Family", "Vicar of Dibley"]),
    G("Planets in Holst's The Planets", ["Venus", "Jupiter", "Saturn", "Neptune"]),
    G("Space-themed chocolate", ["Mars", "Galaxy", "Milky Way", "Starbar"])]},
  {day: 22, fact: "Robert Burns wrote down Auld Lang Syne in 1788, from an old Scottish song.", groups: [
    G("On top of the tree", ["Star", "Fairy", "Bow", "Snowflake"]),
    G("Animals in the nativity", ["Donkey", "Ox", "Sheep", "Camel"]),
    G("New Year's Eve", ["Auld Lang Syne", "First-footing", "Countdown", "Fireworks"]),
    G("___fish", ["Angel", "Sword", "Cat", "Jelly"])]},
  {day: 23, fact: "The PDC World Darts Championship is played at Alexandra Palace over Christmas and New Year.", groups: [
    G("Christmas leftovers", ["Turkey curry", "Bubble and squeak", "Sandwiches", "Cold meats"]),
    G("Boxing Day", ["Sales", "Football", "Racing", "Long walk"]),
    G("Darts stars", ["Littler", "Van Gerwen", "Taylor", "Humphries"]),
    G("Bubble ___", ["Wrap", "Bath", "Gum", "Tea"])]},
  {day: 24, fact: "Twelfth Night, 5 January, is traditionally when the decorations come down.", groups: [
    G("More of Santa's reindeer", ["Vixen", "Cupid", "Donner", "Blitzen"]),
    G("Christmas Eve", ["New pyjamas", "Carols", "Tracking Santa", "Midnight mass"]),
    G("UK Christmas number ones", ["Mistletoe and Wine", "Mull of Kintyre", "Bohemian Rhapsody", "Mr Blobby"]),
    G("___ Night", ["Silent", "Twelfth", "Bonfire", "Fright"])]}
];
