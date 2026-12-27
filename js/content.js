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
