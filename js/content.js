// All story text lives here. Add days by adding entries. s = house index (see HOUSES in paint.js).
export const FIRST_PAPER = { h: 'LANE GETS A NEW PAPERWALA', b: 'He has a bicycle, a bell and no idea who reads what. Residents are advised to be patient.' };

// Saying yes to tea is acted out: he parks, sits on the bench, drinks, and rides on. act: what happens on screen.
const tea = (yes, no) => [{ l: 'Sit for a tea', r: yes, act: 'tea' }, { l: 'Not today', r: no }];

export const DAYS = [
  { talk: [
    { s: 0, t: 'So you are the new boy. Fold it once, not twice. A newspaper is not a handkerchief.' },
    { s: 2, t: 'First day? Tea is free today. From tomorrow it is only cheap.', o: tea('Good man. Move up, all of you, make room.', 'Hm. The kettle will remember this.') },
    { s: 3, t: 'My goat Mishti did not come home last night. Have you seen her?', o: [
      { l: "I'll keep an eye out", r: 'Look for someone eating what she should not.', h: 'PAPERWALA JOINS SEARCH FOR GOAT', b: 'Mishti, 4, was last seen walking with purpose towards the pond. The new paperwala has promised to look.' },
      { l: 'What does she look like?', r: 'Like a goat. But with opinions.', h: 'MISSING GOAT "HAS OPINIONS"', b: 'Owner gives full description. Police say it fits every goat in the district.' }] },
    { s: 4, by: '', t: 'A big padlock. Nobody answers. But somebody has paid for a paper here, a whole year in advance.' }],
    end: 'Behind the pond, something bleats.', grow: 'A lamp post is coming up by the tea stall.' },
  { talk: [
    { s: 1, t: 'Yesterday my paper had bite marks. The sports page is gone completely.' },
    { s: 2, t: 'A full packet of biscuits, vanished from my counter! Goat or thief, what do you say?', o: [
      { l: 'Goat', r: 'She left the wrapper folded. Folded!', h: 'BISCUITS TAKEN, GOAT SUSPECTED', b: 'Tea stall owner finds wrapper neatly folded. "She was raised well," admits Haru-da.' },
      { l: 'Thief', r: 'Then a thief with very small feet.', h: 'BISCUIT THIEF HAS SMALL FEET', b: 'Four small feet, to be exact. Tea stall owner is keeping an open mind.' }] },
    { s: 4, by: '', t: "Yesterday's paper is gone from the step. The padlock has not moved." }],
    end: 'Who took the paper in?', grow: 'Mashima is potting marigolds.' },
  { talk: [
    { s: 0, t: 'They print it smaller every year. Read me one headline before you go?', o: [
      { l: 'Read the big news', act: 'read', r: 'Hm. Same as 1974. Thank you, son.', h: 'NEWS "SAME AS 1974", SAYS TEACHER', b: 'Retired teacher hears the headlines read aloud and finds nothing new in them. He asks for more tomorrow.' },
      { l: 'Read the goat news', act: 'read', r: 'Finally, some real journalism.', h: 'TEACHER PRAISES GOAT COVERAGE', b: 'Forty years of reading newspapers, he says, and at last one worth the ink.' }] },
    { s: 3, t: 'The marigolds are for Mishti. She likes to eat them. Do not tell her I said that.' },
    { s: 4, by: '', t: 'There are small hoof prints in the dust, going in. None coming out.' }],
    end: 'Hoof prints, going in.', grow: 'Something is asleep on a doorstep.' },
  { talk: [
    { s: 1, t: 'Whole paper today, no bite marks. I am almost disappointed.' },
    { s: 3, t: 'Four nights. I left the gate open and the lamp on.' },
    { s: 4, by: '', goat: 1, t: 'Mishti! Asleep on the step, on a blanket. Someone has folded it under her.', o: [
      { l: 'Take her home', act: 'goat', r: 'She walks beside the bicycle as if it was her idea.', h: 'GOAT FOUND, DENIES EVERYTHING', b: 'Mishti was escorted home by the paperwala at 6.10 this morning. She has made no statement.' },
      { l: 'Knock first', act: 'knock', r: 'No answer. But a curtain moves upstairs.', h: 'GOAT FOUND. CURTAIN MOVES.', b: 'Mishti is home and well. Our paperwala reports a curtain moving in a house that has been shut for years.' }] }],
    end: 'Whose blanket is it?', grow: 'Mishti is back at her gate.' },
  { talk: [
    { s: 3, t: 'Take these pithe, still warm. One plate for you, one for whoever kept my Mishti.', o: [
      { l: 'Leave it at the door', act: 'plate', r: 'Good. Cover it, the crows are early risers.', h: 'PLATE OF PITHE LEFT AT LOCKED DOOR', b: 'The crows were informed, but arrived too late. The plate had already been taken in.' },
      { l: 'Leave it with a note', act: 'note', r: 'Write "thank you". Write it large.', h: 'LOCKED HOUSE GETS A THANK YOU', b: 'A note and a plate of pithe were left at the door this morning. Both were gone within the hour.' }] },
    { s: 2, t: 'I sold tea to that house once. Two sugars. That is all I know. Sit, I will tell it again.', o: tea('It gets longer every time I tell it.', 'Then you will hear it tomorrow.') },
    { s: 4, by: '', t: 'You put the plate down softly. As you turn the corner, a bolt slides.' }],
    end: 'A bolt slides open.', grow: 'Someone has been drawing on the ground.' },
  { talk: [
    { s: 0, t: 'You read well. You should have been a teacher. No, no. Better hours, this.' },
    { s: 1, t: 'That house? My father used to visit a patient there. She painted.', o: [
      { l: 'What did she paint?', r: 'This lane. Every single morning.', h: 'WHO PAINTED THE LANE?', b: 'A doctor remembers a painter who drew the same lane every morning. Nobody knows where the pictures went.' },
      { l: 'Is she still there?', r: 'Ask me on a slower morning.', h: 'DOCTOR DECLINES TO COMMENT', b: 'Asked about the locked house, Dr. Sen looked at the clock, though it had stopped.' }] },
    { s: 4, by: '', t: 'The plate is on the step, washed and dry. Around it, a fresh white alpona.' }],
    end: 'The paint was still wet.', grow: 'Haru-da is hanging flags for your first week.' },
  { talk: [
    { s: 2, t: 'One week! Nobody lasts a week. Sit. This tea is free again.', o: tea('The good cups today. They are the same cups.', 'Free tea, and he says no. Write that in the paper.') },
    { s: 3, t: 'Mishti waits at the gate when she hears your bell. She will never admit it.' },
    { s: 4, by: '', t: 'An envelope with your name on it. Inside, a tiny painting of a man on a bicycle.', o: [
      { l: 'Ring the bell once', act: 'bell', r: 'From upstairs, very faint, a bell rings back.', h: 'BELL ANSWERS BELL', b: 'At the end of the lane this morning, a bicycle bell was heard. Then, from inside a locked house, another.' },
      { l: 'Keep it in your pocket', r: 'It stays there, all the way home.', h: 'PAPERWALA SEEN SMILING', b: 'Witnesses at the tea stall confirm it. He would not say why.' }] }],
    end: 'She paints every morning. This morning, she painted you.', grow: '' },
];

// Used after the written story runs out, so a morning is never empty.
export const QUIET = [
  { s: 0, t: 'Nothing in the news today. The best kind of news.' },
  { s: 1, t: 'Early today. Or my clock is late. Do not tell me which.' },
  { s: 2, t: 'Tea is ready. It has been ready since four.' },
  { s: 3, t: 'Mishti ate the calendar. As far as she is concerned, it is still Monday.' },
  { s: 4, by: '', t: 'A brush is drying on the window sill.' },
];
export const QUIET_PAPER = { h: 'ALL QUIET IN THE LANE', b: 'Tea was hot, papers were dry, and the goat was where she should be.' };

// Small ads printed inside the newspaper. Replace or add a real local sponsor here.
export const CLASSIFIEDS = [
  { t: "HARU'S TEA", b: 'Open before the crows. Two sugars, no questions.' },
  { t: 'TUITION', b: 'Bengali and mathematics. Bring your own chalk. Apply Mastermoshai.' },
  { t: 'LOST', b: 'One sports page. Please return, any condition. Dr. Sen.' },
  { t: 'FOR SALE', b: 'Umbrella, one season old. Mostly waterproof.' },
  { t: 'FOUND', b: 'One dog, answers to Bhulu. Nobody lost him. He has simply arrived.' },
  { t: 'NOTICE', b: 'Putu the cat is not for adoption. She has read the offers and refused.' },
];

// On days when Haru has no line of his own, he still offers tea.
export const TEA_OFFERS = [
  ['Tea? The first pot is always the best pot.', 'And the second pot is the same pot.', 'As you like. More for the postman.'],
  ['Your ears are red. Sit, drink something hot.', 'Two hands on the cup. That is the secret.', 'Go, go. Your ears are your business.'],
  ['Fresh ginger today. I am only mentioning it.', 'You will thank the ginger.', 'The ginger is hurt, but it understands.'],
  ['You have two minutes. Everyone has two minutes.', 'See? The papers did not run away.', 'Two minutes tomorrow, then.'],
].map(([t, yes, no]) => ({ s: 2, t, o: tea(yes, no) }));

// Talk on the bench while he drinks. w: 0 Bishu-kaka, 1 Gopal the postman, 2 Rini.
export const BENCH_TALK = [
  { w: 1, t: 'You bring the news, I bring the letters. Nobody brings us anything.' },
  { w: 0, t: 'I read the paper here so that I do not have to buy one. Do not write that down.' },
  { w: 2, t: 'I have an exam at ten. This tea is for courage.' },
  { w: 1, t: 'That locked house gets one letter a month. No name, only a small drawing of a bird.' },
  { w: 0, t: 'In my day the paperwala came on foot. He was also late.' },
  { w: 2, t: 'Mishti ate my geography notes. She now knows all the rivers.' },
  { w: 1, t: 'Seven days! I lost a bet because of you. Drink slowly, I am not angry.' },
  { w: 0, t: 'Sit a little longer. The sun is only halfway up, and so am I.' },
];

/* ---------- one small choice at every door ---------- */
// If a neighbour has no line of their own that day, they say one of these.
export const DOOR = {
  0: ['The print has shrunk again overnight.', 'Good morning. Is there anything in it worth my spectacles?', 'My eyes are on holiday today. My ears are not.', 'I have made space on the step. Do not make me ask.'],
  1: ['Basket is coming down. Mind your head.', 'My knees do not do stairs before eight.', 'I tested this rope myself. It passed.', 'A doctor should not catch things. But go on.'],
  3: ['The tulsi is thirsty, and so are my knees.', 'I would water it myself, but Mishti is watching me.', 'My mother planted this tulsi. It only likes polite people.', 'No rain, no gossip. A dry sort of morning.'],
  4: ['The door is shut, as always. The step has been swept.', 'A curtain moves. There is no wind.'],
};
export const REPLY = {
  basket: ['There is a peppermint in it. Yours. For the cough you do not have.', 'It comes down again with a label: "Paper, one. Received."', 'A guava. My patient paid me in guavas.', 'It is empty. I only like to see it go up and down.'],
  throw: ['Caught it! Nobody saw. You saw. Tell everybody.', 'Into the flower pot. The flower pot can read it first.', 'Good arm. Now move it in a circle. No pain? Excellent.', 'That landed on my foot. I will recover.'],
  water: ['Slowly, slowly. There. It has straightened its back.', 'Look, a new leaf. That one is yours.', 'It grows faster for you. I am not jealous.', 'Enough, enough. It is a plant, not a pond.'],
  dry: ['Go, go. The plant and I will discuss you.', 'Tomorrow, then. It has a long memory.'],
  flower: ['It looks very orange against that grey door.', 'You leave it where the sun will find it first.'],
};

/* ---------- the lane at night: no papers, only lamps ---------- */
export const LAMP_ASK = [
  ['His lamp is out. He is reading anyway.', 'The step is dark. A radio is playing inside, softly.'],
  ['The clinic is shut. Someone has left the lamp for you.', 'The balcony is empty. The basket is asleep.'],
  ['The kettle is cold. One student is still on the bench.', 'Haru-da has gone home. Rini has not.'],
  ['Mishti is asleep. Light it quietly.', 'The sarees have been left out again. The lamp has not.'],
];
// One line for each night; they go round again after the last. 0 Mastermoshai, 1 Dr. Sen, 2 Rini, 3 Mashima.
export const NIGHT = [
  ['Ah. Now I can see how badly it is printed.', 'Leave it on. Somebody always comes at two in the morning.', 'I am not studying. I am looking at the book until it gives up.', 'I leave this one on for whoever is still out.'],
  ['My wife used to light that one. You did it properly.', 'You should be asleep. That is medical advice, and it is free.', 'There are nine moths on my geometry. They are all correct.', 'I made too much rice. I always make too much rice.'],
  ['The crickets have only one lesson, but they know it well.', 'I listen to the frogs. Good lungs, all of them.', 'Does the moon follow you too? It follows me up to the pond.', 'She snores, you know. For a goat, quite politely.'],
  ['When I taught, I could hear a whisper in the last row. Now only frogs.', 'A quiet night. In my work that is the best news.', 'If I pass, I will buy Haru-da a second kettle.', 'My son lives in the city. It is too bright there to see anything.'],
  ['I read one page each night, so that the book will last.', 'I was counting stars. I have reached my own chimney.', 'Everybody says sleep early. Nobody says how.', 'Smell that? The shiuli opens only when nobody is looking.'],
  ['Good night, son. Fold the dark once, not twice.', 'The clock has stopped again. At night it hardly matters.', 'I can hear someone humming in the locked house. Listen.', 'My mother said a lit lane has no ghosts. Only neighbours.'],
  ['One week of papers. Not one was wet. I counted.', 'Your lamp is steady. So are you. Go home.', 'When I leave for college, who will argue with you here?', 'I have packed you something. No, in the morning. Go and sleep.'],
];
// The locked house needs no lamp. It is awake only at night.
export const NIGHT_LOCK = ['There is no lamp to light here. But upstairs, a window is already glowing.', 'A shadow turns a page. It is this morning\'s paper.', 'Something small bleats in its sleep. Upstairs, somebody says "shh".', 'The shadow is folding a blanket. Three folds, very neat.', 'A plate is on the sill, with one pithe left. Someone is saving it.', 'The shadow dips a brush in water. You can hear it touch the glass.', 'She is painting by lamplight. The lamp in the picture is yours.'];
export const NIGHT_FLOWER = 'Your marigold is upstairs, in a glass of water, in the window.';
export const LAMP_THANKS = { t: 'THANK YOU', b: 'To whoever lit our lamps last night. The lane slept well.' };

/* ---------- the bajar: one small errand a day, always for Mashima ---------- */
// v: whose stall (0 Kamala-di, 1 Nimai, 2 Rahim-chacha). thanks: what Mashima says when it arrives.
export const ERRANDS = [
  { v: 0, load: 'gourd', t: 'Mashima paid for this gourd, then forgot it. You are going that way, no?', l: 'Take the gourd', no: 'Then I will shout until she hears me.', thanks: 'My gourd! I went for a gourd and came home with only gossip.' },
  { v: 2, load: 'banana', t: 'These bananas are too soft to sell. Mishti the goat is not so particular.', l: 'Take the bananas', no: 'Then I must eat them myself. Again.', thanks: 'Bananas from Rahim-chacha? Mishti, stand up and say thank you.' },
  { v: 1, load: 'fish', t: 'One small rui for Mashima. Ride fast, before Putu hears about it.', l: 'Take the fish', no: 'Wise. That cat has friends everywhere.', thanks: 'Fresh rui! Come at one o\'clock. Bring your own appetite.' },
  { v: 0, load: 'gourd', t: 'The biggest gourd of the winter. Mashima will want to show it to people.', l: 'Take the gourd', no: 'Tomorrow it will be even bigger.', thanks: 'Look at the size of it! I will name it before I cook it.' },
  { v: 2, load: 'banana', t: 'Mashima asked for six bananas. I put seven. Do not count aloud.', l: 'Take the bananas', no: 'Then the seventh is my breakfast.', thanks: 'Seven! He always puts one extra, and always denies it.' },
];
