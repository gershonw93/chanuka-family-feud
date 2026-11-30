// Built-in survey questions, in packs. Each board is ranked, top answer worth the most.
// p: "family" (any family holiday) or "hanukkah".
const HANUKKAH = [
  { q: "Name something Zaide always falls asleep during", a: [["The news", 26], ["A movie", 22], ["Someone's long story", 18], ["The dreidel game", 12], ["Dinner", 9], ["His own story", 7], ["Candle lighting", 6]] },
  { q: "Name a topping people put on latkes", a: [["Applesauce", 38], ["Sour cream", 30], ["Ketchup", 10], ["Sugar", 8], ["Salt", 6], ["Smoked salmon", 5], ["Cheese", 3]] },
  { q: "Name something Bubby says the moment you walk in the door", a: [["Eat something!", 34], ["You got so big!", 25], ["You're too thin", 15], ["Where's your coat?", 11], ["Give me a kiss", 9], ["Finally!", 6]] },
  { q: "Name something you can win in a game of dreidel", a: [["Gelt", 42], ["Candy", 20], ["Pennies", 14], ["Bragging rights", 10], ["Nuts", 6], ["Raisins", 5], ["Nothing", 3]] },
  { q: "Name a smell coming from the kitchen at a Hanukkah party", a: [["Frying oil", 35], ["Burnt latkes", 24], ["Onions", 16], ["Doughnuts", 11], ["Candle smoke", 8], ["Brisket", 6]] },
  { q: "Name something the uncles argue about at the table", a: [["Sports", 30], ["Politics", 24], ["The best way to drive here", 15], ["Who pays", 12], ["Whose latkes are best", 10], ["The thermostat", 9]] },
  { q: "Name something the loud kids are doing while the grown-ups talk", a: [["Running around", 32], ["Screaming", 22], ["Spinning dreidels", 16], ["Eating the gelt", 12], ["Hiding under the table", 10], ["Playing on a phone", 8]] },
  { q: "Name a reason there are way too many sufganiyot", a: [["Bubby made extra", 30], ["Everyone brought some", 26], ["Nobody can count", 14], ["They were on sale", 12], ["Just in case", 10], ["Uncle bought a dozen dozen", 8]] },
  { q: "Name something people do when a relative brings up politics at the table", a: [["Change the subject", 30], ["Pass the latkes", 24], ["Escape to the kitchen", 16], ["Turn up the music", 11], ["Start singing", 10], ["Pretend to take a call", 9]] },
  { q: "Name something that ends up covered in powdered sugar", a: [["Your shirt", 32], ["Your face", 25], ["The kids", 15], ["The table", 12], ["The dog", 9], ["Zaide's beard", 7]] },
  { q: "Name something you need to make latkes", a: [["Potatoes", 40], ["Oil", 25], ["Onions", 14], ["Eggs", 10], ["A grater", 7], ["Patience", 4]] },
  { q: "Name a sign the latkes stayed in the pan too long", a: [["The smoke alarm", 34], ["Black edges", 26], ["The smell", 18], ["Extra crunch", 10], ["Bubby's face", 7], ["Everyone opens windows", 5]] },
  { q: "Name something Bubby packs your leftovers in", a: [["Foil", 40], ["Plastic wrap", 22], ["An old margarine tub", 15], ["Napkins", 10], ["A zip bag", 8], ["A yogurt container", 5]] },
  { q: "Name something that can go wrong with the menorah", a: [["Wax drips everywhere", 30], ["Candles fall over", 22], ["Run out of candles", 16], ["Forget which night it is", 13], ["Light them in the wrong order", 11], ["The shamash goes out", 8]] },
  { q: "Name a song people sing at a Hanukkah party", a: [["Ma'oz Tzur", 32], ["I Have a Little Dreidel", 28], ["Sevivon", 14], ["Oh Chanukah", 12], ["The blessings", 8], ["Happy Birthday", 6]] },
  { q: "Name an excuse for eating a fifth latke", a: [["It's only once a year", 30], ["They're small", 22], ["Bubby will be hurt", 18], ["I skipped lunch", 12], ["It's tradition", 10], ["Potatoes are a vegetable", 8]] },
  { q: "Name something a kid would buy with Hanukkah gelt money", a: [["Candy", 34], ["Toys", 26], ["Video games", 12], ["More gelt", 12], ["Slime", 9], ["A new dreidel", 7]] },
  { q: "Name something Zaide does right after a big meal", a: [["Takes a nap", 38], ["Loosens his belt", 22], ["Tells a story", 15], ["Asks for tea", 10], ["Watches TV", 9], ["Asks about dessert", 6]] },
  { q: "Name something everyone fights over at the party", a: [["The last sufganiyah", 30], ["The crispiest latke", 25], ["The comfy seat", 15], ["The remote", 12], ["Who lights the candles", 10], ["The gelt", 8]] },
  { q: "Name a gift you might get on the fifth night of Hanukkah", a: [["Socks", 34], ["A book", 20], ["Pajamas", 16], ["A gift card", 12], ["Gelt", 10], ["A sweater", 8]] },
  { q: "Name something you'd find on the table at a Hanukkah party", a: [["Latkes", 30], ["The menorah", 22], ["Applesauce", 15], ["Dreidels", 12], ["Gelt", 10], ["Sufganiyot", 7], ["Brisket", 4]] },
];

const FAMILY = [
  { q: "Name something a relative always asks you at the holiday dinner", a: [["When are you getting married?", 30], ["How's school?", 22], ["Did you get taller?", 14], ["Are you eating enough?", 12], ["Who are you dating?", 10], ["Can you fix my phone?", 7], ["What's the plan now?", 5]] },
  { q: "Name something that always burns during holiday cooking", a: [["The rolls", 30], ["The cookies", 22], ["The pie crust", 16], ["The roast", 12], ["The potatoes", 10], ["Someone's fingers", 10]] },
  { q: "Name something kids can't wait to do on a holiday morning", a: [["Open presents", 45], ["Eat candy", 18], ["Wake up the parents", 14], ["Play with new toys", 10], ["Watch TV", 7], ["Run around", 6]] },
  { q: "Name a holiday food there's always way too much of", a: [["Cookies", 30], ["Mashed potatoes", 18], ["Ham", 14], ["Pie", 12], ["Stuffing", 10], ["Fruitcake", 9], ["Latkes", 7]] },
  { q: "Name something that goes wrong when the family travels for the holidays", a: [["Traffic", 32], ["Delayed flight", 24], ["Lost luggage", 14], ["Forgot the gifts", 12], ["Car breaks down", 10], ["Kids fight in the back seat", 8]] },
  { q: "Name something Grandpa always falls asleep during", a: [["The movie", 30], ["After dinner", 24], ["The game on TV", 18], ["Someone's story", 12], ["Opening gifts", 9], ["The speeches", 7]] },
  { q: "Name something Grandma insists you take home", a: [["Leftovers", 45], ["Cookies", 20], ["A sweater", 10], ["Old photos", 9], ["A slice of pie", 9], ["Her recipes", 7]] },
  { q: "Name a gift that's always a little disappointing", a: [["Socks", 34], ["Fruitcake", 18], ["A gift card", 14], ["An ugly sweater", 12], ["Soap", 10], ["A calendar", 7], ["Underwear", 5]] },
  { q: "Name something people fight over at the holiday table", a: [["The last piece of pie", 30], ["Politics", 22], ["The remote", 15], ["Who sits where", 12], ["Who washes dishes", 11], ["Board game rules", 10]] },
  { q: "Name a holiday song everyone knows", a: [["Jingle Bells", 35], ["Let It Snow", 15], ["Rudolph", 14], ["Frosty the Snowman", 12], ["Deck the Halls", 10], ["The dreidel song", 8], ["Auld Lang Syne", 6]] },
  { q: "Name something you'd find in a holiday gift bag", a: [["Candy", 40], ["Chocolate", 20], ["Small toys", 15], ["Socks", 10], ["A gift card", 8], ["Lip balm", 7]] },
  { q: "Name a chore nobody wants to do after the big holiday meal", a: [["The dishes", 50], ["Take out the trash", 15], ["Wipe the table", 12], ["Pack the leftovers", 10], ["Vacuum", 8], ["Scrub the pots", 5]] },
  { q: "Name something the loud uncle does at every party", a: [["Tells bad jokes", 30], ["Talks politics", 22], ["Laughs really loud", 16], ["Eats too much", 12], ["Teases the kids", 10], ["Falls asleep", 10]] },
  { q: "Name a reason the family photo takes forever", a: [["Someone blinks", 30], ["Kids won't sit still", 25], ["The dog runs off", 12], ["Can't set the timer", 12], ["Someone's missing", 11], ["Bad hair day", 10]] },
  { q: "Name a winter activity families do together", a: [["Sledding", 30], ["Building a snowman", 22], ["Ice skating", 16], ["Watching movies", 14], ["Baking", 10], ["Snowball fight", 8]] },
  { q: "Name something you say after eating way too much", a: [["I'm so full", 40], ["Never again", 20], ["I need to unbutton my pants", 14], ["I need a nap", 12], ["Just one more bite", 8], ["Is there dessert?", 6]] },
  { q: "Name something that always goes missing during the holidays", a: [["Car keys", 30], ["The remote", 20], ["Batteries", 15], ["Tape", 14], ["Scissors", 12], ["Phone charger", 9]] },
  { q: "Name a holiday decoration", a: [["Lights", 35], ["A tree", 20], ["A wreath", 14], ["A menorah", 12], ["Candles", 9], ["Ornaments", 6], ["Snowflakes", 4]] },
  { q: "Name something people do on New Year's Eve", a: [["Count down", 32], ["Watch the ball drop", 20], ["Fireworks", 16], ["Make resolutions", 12], ["Party", 10], ["Fall asleep before midnight", 10]] },
  { q: "Name a New Year's resolution people break by February", a: [["Go to the gym", 40], ["Eat healthy", 25], ["Lose weight", 12], ["Save money", 10], ["Read more", 7], ["Less phone time", 6]] },
  { q: "Name something kids do when they're bored at a family gathering", a: [["Play on phones", 35], ["Run around", 20], ["Hide", 12], ["Ask for snacks", 12], ["Annoy their siblings", 11], ["Watch TV", 10]] },
  { q: "Name something that's always on the holiday dinner table", a: [["Mashed potatoes", 28], ["Rolls", 20], ["Gravy", 16], ["Salad", 12], ["Cranberry sauce", 10], ["Candles", 8], ["Pie", 6]] },
];

export const PACKS = { family: "Family holidays", hanukkah: "Hanukkah" };
// One list; each question knows its pack. Indices stay stable for saved games.
export const QUESTIONS = [...HANUKKAH.map((x) => ({ ...x, p: "hanukkah" })), ...FAMILY.map((x) => ({ ...x, p: "family" }))];
