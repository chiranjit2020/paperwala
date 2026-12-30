// All story text lives here. Add days by adding entries. s = house index (see HOUSES in paint.js).
export const FIRST_PAPER = { h: 'LANE GETS A NEW PAPERWALA', b: 'Our new paperwala starts today. Listen for his bicycle bell in the morning.' };

// Saying yes to tea is acted out: he parks, sits on the bench, drinks, and rides on. act: what happens on screen.
const tea = (yes, no) => [{ l: 'Stop for tea', r: yes, act: 'tea' }, { l: 'Keep riding', r: no }];

export const DAYS = [
  { talk: [
    { s: 0, t: 'Good morning, son. Please fold my paper just once. It\'s easier for me to open.' },
    { s: 2, t: 'First day on the job? Come, have a cup of tea. It\'s free today!', o: tea('Come sit here. Make a little room for him, please.', 'Busy already? Come tomorrow then.') },
    { s: 3, t: 'My goat Mishti didn\'t come home last night. Have you seen her?', o: [
      { l: "I'll look for Mishti", r: 'Thank you, dear. Try the pond. She\'ll eat any paper she finds, so mind your bundle.', h: 'PAPERWALA JOINS SEARCH FOR GOAT', b: 'Mishti, Mashima\'s four-year-old goat, was last seen heading towards the pond. The new paperwala will look for her.' },
      { l: 'How will I know Mishti?', r: 'She\'s four years old. If you see a goat chewing paper near the pond, call out "Mishti".', h: 'MISSING GOAT LAST SEEN NEAR POND', b: 'Mashima is looking for her goat Mishti. Please tell her if you see Mishti near the pond.' }] },
    { s: 4, by: '', t: 'There\'s a big padlock on the door. Nobody answers. Someone here has paid for a whole year of papers.' }],
    end: 'You hear a goat behind the pond.', grow: 'Workers are putting up a lamp post by the tea stall.' },
  { talk: [
    { s: 1, t: 'Did you see the bite marks on my paper yesterday? The whole sports page was missing.' },
    { s: 2, t: 'A whole packet of biscuits is missing from my counter! Was it the goat or a thief?', o: [
      { l: 'I think it was the goat', r: 'I think so too. But how did she leave the wrapper so neatly folded?', h: 'GOAT MAY HAVE EATEN HARU-DA\'S BISCUITS', b: 'Haru-da found a folded wrapper at his tea stall. He thinks Mishti ate the biscuits.' },
      { l: 'Maybe it was a thief', r: 'Come and see these marks. It looks like our thief had four little feet!', h: 'FOOTPRINTS FOUND AT TEA STALL', b: 'Haru-da found marks from four small feet by his tea stall. A packet of biscuits is missing.' }] },
    { s: 4, by: '', t: "Someone took yesterday's paper from the step. The padlock hasn't moved." }],
    end: 'Who took the paper inside?', grow: 'Mashima is planting marigolds in pots.' },
  { talk: [
    { s: 0, t: 'The print gets smaller every year. Will you read me a headline, son?', o: [
      { l: 'Read the main headline', act: 'read', r: 'I remember reading much the same news in 1974. Thank you, son.', h: 'TEACHER RECALLS NEWS FROM 1974', b: 'The paperwala read the main headline to the retired teacher. Mastermoshai would like him to read again tomorrow.' },
      { l: 'Read the goat news', act: 'read', r: 'Good. Now more people can help Mashima find Mishti.', h: 'TEACHER WELCOMES NEWS ABOUT MISSING GOAT', b: 'Mastermoshai has read the paper for forty years. Today the teacher hopes a reader will help find the goat.' }] },
    { s: 3, t: 'I\'m growing marigolds for Mishti. She loves eating the flowers.' },
    { s: 4, by: '', t: 'Small hoof marks in the dust lead to the locked house. You see none going back.' }],
    end: 'Could Mishti be at the locked house?', grow: 'Something is sleeping on a doorstep.' },
  { talk: [
    { s: 1, t: 'Thank you. My paper is all here today. No bite marks this time!' },
    { s: 3, t: 'Mishti has been away four nights now. I\'ve kept the gate open and the lamp on for her.' },
    { s: 4, by: '', goat: 1, t: 'Mishti is asleep on the step of the locked house! Someone put a folded blanket under her.', o: [
      { l: 'Take Mishti home', act: 'goat', r: 'You walk your bicycle to Mashima\'s gate. Mishti walks beside you.', h: 'MISSING GOAT FOUND ASLEEP ON STEP', b: 'The paperwala found Mishti on a blanket at the locked door. He took the goat home at ten past six this morning.' },
      { l: 'Knock, then take her home', act: 'knock', r: 'Nobody answers your knock. An upstairs curtain moves as you take Mishti home.', h: 'GOAT FOUND AT LOCKED DOOR', b: 'The paperwala saw a curtain move upstairs at the house that has been shut for years. Mashima\'s goat is safely home.' }] }],
    end: 'Who put the blanket under Mishti?', grow: 'Mishti is back at her gate.' },
  { talk: [
    { s: 3, t: 'Here, have some warm pithe. Take the other plate to the person who looked after Mishti.', o: [
      { l: 'Leave it at the door', act: 'plate', r: 'Cover the pithe, dear. The crows will eat them otherwise.', h: 'PLATE OF PITHE LEFT AT LOCKED DOOR', b: 'Someone took Mashima\'s plate inside soon after the paperwala left it at the locked door.' },
      { l: 'Leave it with a note', act: 'note', r: 'Please write "Thank you" in big letters for me.', h: 'MASHIMA LEAVES THANKS AT LOCKED DOOR', b: 'A note and a plate of pithe were left at the door this morning. Both were gone within the hour.' }] },
    { s: 2, t: 'I once sold tea to someone in that house. Two spoons of sugar, I remember. Want a cup?', o: tea('Here you are. How much sugar do you take?', 'All right. Stop for tea another day.') },
    { s: 4, by: '', t: 'You leave the plate on the step. As you turn the corner, you hear someone slide the bolt on the door.' }],
    end: 'Someone opened the bolt after you left the pithe.', grow: 'Someone has been drawing on the ground.' },
  { talk: [
    { s: 0, t: 'You read so clearly, son. Have you ever thought of teaching?' },
    { s: 1, t: 'My father used to visit a patient in that house. I remember she liked to paint.', o: [
      { l: 'What did she paint?', r: 'She painted our lane every morning.', h: 'A PAINTER USED TO PAINT OUR LANE', b: 'A doctor remembers a painter who drew the same lane every morning. Nobody knows where the pictures went.' },
      { l: 'Is she still there?', r: 'I don\'t know for sure. Can we talk later? My patients are waiting.', h: 'DOCTOR RECALLS PAINTER AT LOCKED HOUSE', b: 'Dr. Sen isn\'t sure if the painter still lives there. The doctor looked at his clock, but it had stopped.' }] },
    { s: 4, by: '', t: 'Someone washed the plate and left it on the step. There\'s a fresh white alpona around it.' }],
    end: 'The white paint on the alpona was still wet.', grow: 'Haru-da is hanging flags for your first week.' },
  { talk: [
    { s: 2, t: 'You\'ve finished your first week! Come and sit. Tea is free again today.', o: tea('Here\'s your tea. Let\'s see if you like my special cups!', 'Off so soon? I\'ll save you a cup.') },
    { s: 3, t: 'As soon as Mishti hears your bell, she runs to the gate to see you.' },
    { s: 4, by: '', t: 'You find an envelope with your name on it. Inside is a tiny painting of you on your bicycle.', o: [
      { l: 'Ring the bell once', act: 'bell', r: 'You hear a soft bell ring upstairs in reply.', h: 'TWO BELLS RING AT THE LOCKED DOOR', b: 'The paperwala rang his bicycle bell to thank the painter. Someone inside rang another bell.' },
      { l: 'Put the painting away', r: 'You slip the painting into your pocket and smile all the way home.', h: 'PAPERWALA GETS A PAINTING', b: 'People at the tea stall saw the paperwala smiling. He had a little painting of himself in his pocket.' }] }],
    end: 'The woman upstairs painted you on your bicycle.', grow: 'Gopal is painting an old post box red.' },
  /* ---------- week two: small paintings begin to arrive ---------- */
  { talk: [
    { s: 1, t: 'We\'ve asked for a post box for eleven years. I posted a letter to myself to see if it works.' },
    { s: 2, t: 'I heard someone painted you on your cycle. May I see the painting?', o: [
      { l: 'Show him the painting', r: 'There\'s my tea stall in the corner! Look, she\'s painted the old roof!', h: 'PAINTING SHOWS TEA STALL WITH OLD ROOF', b: 'The old roof of Haru-da\'s tea stall blew into the pond years ago. He spotted it in the painting.' },
      { l: 'Show him another day', r: 'All right, show me later. Everyone here wants a look too.', h: 'TEA STALL CUSTOMERS ASK ABOUT PAINTING', b: 'By seven o\'clock everyone at the tea stall had heard about the painting. They\'re trying to guess what\'s in it.' }] },
    { s: 4, by: '', t: "You find yesterday's front page on the step. Someone has folded it into a bird." }],
    end: 'Who made the little paper bird?', grow: '' },
  { talk: [
    { s: 0, t: 'Rini came first in class! She worked out the hard sums on her own.' },
    { s: 3, t: 'I\'d like to send the painter a little gift. What can I give someone I\'ve never met?', o: [
      { l: 'Ask what tea she likes', r: 'I\'ll ask if she likes tulsi in her tea. I\'ll put a leaf in with the note.', h: 'MASHIMA SENDS A NOTE ABOUT TEA', b: 'The question was: "Do you like tulsi in your tea?" It was put under the door, with a leaf.' },
      { l: 'Send a tulsi leaf', r: 'Yes, I\'ll pick a fresh one for her tea.', h: 'TULSI LEAF LEFT AT LOCKED DOOR', b: 'Mashima sent a tulsi leaf to the woman behind the locked door. She can use it in her tea.' }] },
    { s: 4, by: '', t: 'You spot a drop of wet blue paint on the doorstep.' }],
    end: 'Did the painter come out onto the step?', grow: '' },
  { talk: [
    { s: 3, t: 'Look what the painter sent me! It\'s my tulsi by the wall. Mishti is sticking her tongue out!', o: [
      { l: 'Hang it by the door', r: 'Yes, then everyone who comes in can see it.', h: 'MASHIMA HANGS PAINTING BY HER DOOR', b: 'The painting is no bigger than a biscuit. Mashima has shown it to eleven people and one goat.' },
      { l: 'Keep it somewhere safe', r: 'I\'ll put it in my rice tin. It\'ll stay dry there.', h: 'PAINTING KEPT IN RICE TIN', b: 'So many visitors came to see Mashima\'s painting that lunch was forty minutes late.' }] },
    { s: 1, t: 'I keep looking down from my balcony. Do you think she\'ll send me a painting too?' },
    { s: 4, by: '', t: 'You hear someone washing a brush inside. It taps the side of a glass three times.' }],
    end: 'Mashima got a painting in reply.', grow: '' },
  { talk: [
    { s: 0, t: 'The painter sent me a picture of my classroom. The third bench by the window is empty.', o: [
      { l: 'Who used to sit there?', r: 'A girl who drew in the margins. I gave her marks for those drawings. What was her name?', h: 'TEACHER SEARCHES FOR A NAME', b: 'The teacher is going through forty years of class lists in his head. So far he has reached 1981.' },
      { l: 'What are you thinking of?', r: 'I\'m trying to recall my pupils. Saying their names aloud helps.', h: 'TEACHER REMEMBERS HIS OLD CLASS', b: 'Two people passing the teacher\'s house heard him calling out names. They called back "Present, sir!"' }] },
    { s: 2, t: 'In twenty years I\'ve never seen Mastermoshai leave his tea untouched. Will you have it?', o: tea('Here you are. It\'s still hot, so sip it slowly.', 'Then I\'ll have it while it\'s hot.') },
    { s: 4, by: '', t: 'A calf stands by the padlock. It turns to look at you as you put the paper down.' }],
    end: 'Who sat on the third bench by the window?', grow: '' },
  { talk: [
    { s: 2, t: 'I got a painting too! It\'s my stall with the old roof. Look at all my hair! And that girl on the bench.', o: [
      { l: 'That hairstyle suits you', r: 'Thank you! I\'ll hang the painting by the sugar so everyone can see it.', h: 'PAINTING SHOWS HARU-DA AS A YOUNG MAN', b: 'Haru-da has hung the painting of his old tea stall beside the sugar jar.' },
      { l: 'Who\'s on the bench?', r: 'Oh, that girl! She always sat there. She took two spoons of sugar in her tea.', h: 'HARU-DA RECALLS A GIRL AT HIS TEA STALL', b: 'A girl is sitting on the bench in the painting. Haru-da remembers her order, but not her name.' }] },
    { s: 3, t: 'The boys lost their ball in the pond. Kalu the buffalo is sitting on it. Nobody dares go near him!' },
    { s: 4, by: '', t: 'You see curved broom marks on the step. They stop at the edge facing the lane.' }],
    end: 'Who was the girl on the tea stall bench?', grow: '' },
  { talk: [
    { s: 1, t: 'In my painting the clock shows ten past six. My real clock has been stuck at noon for years.', o: [
      { l: 'Why ten past six?', r: 'You ring your bell at ten past six. That\'s when she starts painting.', h: 'DOCTOR EXPLAINS TEN PAST SIX', b: 'The doctor says the clock in the painting shows the time the paperwala rings his bell each morning.' },
      { l: 'Will you mend the clock?', r: 'I\'ll try. I listened for a whole minute. It may just need a little oil.', h: 'DOCTOR CHECKS HIS STOPPED CLOCK', b: 'Dr. Sen could hear no ticking. The doctor plans to try a little oil.' }] },
    { s: 0, t: 'I\'m up to the class of 1986 now. I\'d forgotten how much noise those twins made!' },
    { s: 4, by: '', t: 'You ring your bell at ten past six. Upstairs, you hear someone pull a chair up to the window.' }],
    end: 'She starts painting when she hears your bell.', grow: '' },
  { talk: [
    { s: 0, t: 'Nirupama! She sat on the third bench. I still remember the lovely crow she drew on her exam paper.' },
    { s: 2, t: 'Two weeks already! I lost my bet with Gopal. I owe him a rupee and a biscuit. Tea?', o: tea('Sit here. I\'ll keep one biscuit aside for Gopal.', 'All right. I\'ll go and pay Gopal.') },
    { s: 4, by: '', t: 'Now you know who lives here. It\'s Nirupama, the girl who sat on the third bench.', o: [
      { l: 'Say "Nirupama" softly', r: 'The sound of her brush stops. You count to five before you hear it again.', h: 'PAPERWALA GREETS PAINTER AT LOCKED DOOR', b: 'The paperwala softly called Nirupama\'s name at the door. The painter paused for a few seconds.' },
      { l: 'Ring the bell twice', act: 'bell', r: 'You ring twice to say hello. A moment later you hear two rings from upstairs.', h: 'PAINTER ANSWERS TWO RINGS AT HER DOOR', b: 'The painter rang twice in reply. Dr. Sen has tried the new greeting on three patients and a cow.' }] }],
    end: 'Nirupama was Mastermoshai\'s student.', grow: 'The boys are folding old newspapers by the pond.' },
  /* ---------- week three: what was behind the post box ---------- */
  { talk: [
    { s: 3, t: 'I found Mishti at the bus stop again. Guess what she was chewing this time!', o: [
      { l: 'What did she eat?', r: 'The bus timetable! I found her chewing it right there at the bus stop.', h: 'GOAT EATS BUS TIMETABLE', b: 'Mashima caught her goat Mishti chewing the timetable at the bus stop.' },
      { l: 'I\'ll bring her a map', r: 'Bring two, dear. She\'ll eat the first one before she gets anywhere.', h: 'PAPERWALA OFFERS A MAP FOR MISHTI THE GOAT', b: 'Mashima thinks her goat will eat the map just as she ate the bus timetable.' }] },
    { s: 0, t: 'The boys folded my newspaper into boats. I could still see the headlines as the boats floated by!' },
    { s: 4, by: '', t: 'You find a saucer on the step. It\'s been licked clean. There\'s a white hair in it, just like Putu\'s.' }],
    end: 'Has Nirupama been feeding Putu too?', grow: '' },
  { talk: [
    { s: 1, t: 'Three patients with coughs told me they couldn\'t find ginger anywhere in the bajar.' },
    { s: 2, t: 'Nirupama used to laugh so much. Then one Sunday eleven years ago, she shut her door.', o: [
      { l: 'What happened that Sunday?', r: 'I don\'t know. It was such a quiet Sunday. I can\'t remember seeing a single visitor.', h: 'WHY DID NIRUPAMA SHUT HER DOOR?', b: 'Haru-da is asking his neighbours about the Sunday eleven years ago when Nirupama shut her door.' },
      { l: 'Did anyone ask her?', r: 'No. We all thought someone else had asked her. I wish I\'d gone myself.', h: 'NO ONE ASKED WHY THE DOOR STAYED SHUT', b: 'Everyone at the tea stall fell quiet when they realised nobody had asked Nirupama what was wrong.' }] },
    { s: 4, by: '', t: 'You see a new painting by the window. It\'s turned towards the wall.' }],
    end: 'Why did Nirupama shut her door eleven years ago?', grow: '' },
  { talk: [
    { s: 2, t: 'Gopal took the old post box off the wall. He found letters that had slipped behind it years ago!', o: [
      { l: 'How many letters?', r: 'Forty-one! All in the same handwriting. They\'re all for our lane. One is for me!', h: 'FORTY-ONE LOST LETTERS FOUND', b: 'The letters lay behind the old post box for eleven years. Gopal had to ask for a chair when he found them.' },
      { l: 'How is Gopal?', r: 'He\'s upset. He\'s polished his badge twice. He wants every letter delivered by tomorrow.', h: 'GOPAL TO DELIVER ELEVEN-YEAR-OLD LETTERS', b: 'Gopal borrowed a bigger bag to carry all forty-one letters he found behind the old post box.' }] },
    { s: 3, t: 'Our letters were stuck behind that post box for eleven years! I wonder who wrote to us.' },
    { s: 4, by: '', t: 'You count forty-one stamped envelopes for this lane. Each has a little bird drawn beside the stamp.' }],
    end: 'Someone drew the same bird on all forty-one letters.', grow: 'The carpenter is measuring rope for a swing.' },
  { talk: [
    { s: 0, t: 'This letter is from Nirupama! Please read it to me, son. My eyes are tired.', o: [
      { l: 'Read the invitation', act: 'read', r: '"Please come to my painting exhibition on Sunday at four o\'clock." Oh, Nirupama! I\'d have come.', h: 'LETTERS INVITED THE LANE TO SEE PAINTINGS', b: 'Nirupama sent forty-one letters inviting neighbours to see her paintings. That Sunday was eleven years ago.' },
      { l: 'Read slowly', act: 'read', r: '"Come see my paintings on Sunday at four o\'clock. There will be sweets." I\'d have come early!', h: 'FORTY-ONE LETTERS ARRIVE ELEVEN YEARS LATE', b: 'Nirupama invited everyone to see her paintings and have sweets. None of the letters reached the lane in time.' }] },
    { s: 1, t: 'My father said she set out forty-one chairs and waited till dark. Now I know why.' },
    { s: 4, by: '', t: 'Nirupama waited till dark that Sunday. When nobody came, she shut her door. She never knew why.' }],
    end: 'All forty-one invitations had been lost for eleven years.', grow: '' },
  { talk: [
    { s: 1, t: 'It\'s been eleven years, but we can still tell Nirupama what happened to her letters.' },
    { s: 3, t: 'She must have felt so alone that day. How do we tell her we never got her letters?', o: [
      { l: 'Show her a lost letter', r: 'Yes, take one to her. She\'ll see the old stamp and all that dust.', h: 'NEIGHBOURS PLAN TO SHOW HER A LOST LETTER', b: 'Neighbours met at Mashima\'s gate. In four minutes they agreed to show Nirupama one of the letters.' },
      { l: 'Let\'s all go together', r: 'Forty-one people at her door might frighten her. Will you take the letter yourself?', h: 'PAPERWALA TO TAKE LETTER TO NIRUPAMA', b: 'Forty neighbours voted for the paperwala to take the letter to her door. Nobody voted against it. Haru-da was pouring tea.' }] },
    { s: 4, by: '', t: 'You stop at her door. You need time to think of what to say. You\'ll bring her the letter tomorrow.' }],
    end: 'Tomorrow you\'ll tell Nirupama why nobody came.', grow: '' },
  { talk: [
    { s: 0, t: 'I\'m playing a tree in tonight\'s school play. The children made me promise not to correct their lines!' },
    { s: 2, t: 'Taking the letter to Nirupama today? Have a little tea before you go.', o: tea('Here, I\'ve put in extra ginger. Feeling a bit better?', 'Go ahead, then. I\'ll be here when you come back.') },
    { s: 4, by: '', t: 'You take Nirupama\'s letter out of your bag. The stamp is brown. The little bird is still blue.', o: [
      { l: 'Slide it under her door', r: 'You slide the dusty letter under her door. You hear no brush or footsteps inside.', h: 'LOST LETTER RETURNED TO PAINTER', b: 'The post box is only two hundred steps away. Eleven years later, Nirupama has one of her lost letters back.' },
      { l: 'Add a note and knock', act: 'knock', r: 'You write "Nobody knew" on the letter, knock and slide it under the door. Something falls upstairs.', h: 'PAINTER GETS LETTER WITH A SHORT NOTE', b: 'The paperwala wrote "Nobody knew" on Nirupama\'s old letter and slid it under her door.' }] }],
    end: 'Now Nirupama knows her letters never reached the lane.', grow: 'Mastermoshai is emptying a shelf.' },
  { talk: [
    { s: 0, t: 'I\'ve left a box of books by the lane. Take a book and leave one for someone else. No fines!' },
    { s: 3, t: 'I cooked a little extra today. I kept thinking of Nirupama as I measured the rice.' },
    { s: 4, by: '', t: "Yesterday's paper is still on the step. You look up, but the curtain doesn't move.", o: [
      { l: 'Sit and read the ads aloud', r: 'You read the small ads to her. When you read about the dog, you think you hear a sigh.', h: 'PAPERWALA READS ADS BY NIRUPAMA\'S DOOR', b: 'The paperwala sat on the step and read aloud by the closed door. He read the small ads and the goat news.' },
      { l: 'Put the papers side by side', r: 'You put today\'s paper beside yesterday\'s. You turn the dry sides up.', h: 'TWO PAPERS ON NIRUPAMA\'S DOORSTEP', b: 'For the first time in weeks, yesterday\'s paper was still at the door this morning. The neighbours are worried.' }] }],
    end: 'Everyone is waiting for a sign from Nirupama.', grow: '' },
  /* ---------- week four: four o'clock, please come ---------- */
  { talk: [
    { s: 1, t: 'I could see her lamp from my balcony last night. It was on till two. I hope she\'s all right.' },
    { s: 2, t: 'Nirupama took both papers inside! I\'m so glad. Come, have some tea.', o: tea('Sit here. I was worried about her all day yesterday.', 'Go and see for yourself. Both papers are gone!') },
    { s: 4, by: '', t: 'You look closely at the padlock. It\'s rusted in the open position. The door was never locked!', o: [
      { l: 'Leave it as it is', r: 'You let the padlock swing back. All this time, anyone could have pushed the door open.', h: 'NIRUPAMA\'S DOOR WAS NEVER LOCKED', b: 'The padlock on Nirupama\'s door has been open for eleven years. Nobody had tried to open the door.' },
      { l: 'Turn it to face the wall', r: 'You turn the padlock towards the wall so nobody else can see it\'s open.', h: 'PAPERWALA KEEPS A SECRET AT THE DOOR', b: 'The paperwala smiled when asked what he saw at Nirupama\'s door. He kept the news to himself.' }] }],
    end: 'Nirupama\'s door was never locked.', grow: '' },
  { talk: [
    { s: 3, t: 'Nirupama wanted us to see her paintings. Why don\'t we hang them all along the lane?', o: [
      { l: 'Let\'s hold an exhibition!', r: 'Yes! We\'ve all got her paintings. We\'ll need rope and pegs. I hope it stays dry.', h: 'LANE TO SHOW NIRUPAMA\'S PAINTINGS', b: 'Mashima will bring rope so the neighbours can hang Nirupama\'s paintings along the lane.' },
      { l: 'Will she come?', r: 'I hope so, dear. But even if she stays upstairs, she\'ll see us all there.', h: 'NEIGHBOURS PROMISE TO SEE THE PAINTINGS', b: 'Mashima and her neighbours will hold an exhibition of Nirupama\'s paintings in the lane.' }] },
    { s: 0, t: 'I\'ll write the notice. Rini will copy it out neatly. Her handwriting is better than mine.' },
    { s: 4, by: '', t: 'You hear three taps on a glass. Nirupama is washing her brush again. You\'ve missed that sound.' }],
    end: 'This time everyone plans to see her paintings.', grow: 'Rini is nailing up a notice board.' },
  { talk: [
    { s: 0, t: 'The notice says "Four o\'clock. Please come." I wanted a poem too, but Rini put the pen away.' },
    { s: 1, t: 'I\'m collecting chairs for the exhibition. How many should I bring?', o: [
      { l: 'Bring forty-one chairs', r: 'Yes, one for each invitation. I\'ll count them twice.', h: 'DOCTOR SEEKS FORTY-ONE CHAIRS', b: 'The doctor is collecting seats from every house. So far he\'s had to use two stools and a bucket to make up the count.' },
      { l: 'Bring forty-two chairs', r: 'Yes, forty-one for the guests and one extra in case Nirupama comes down.', h: 'DOCTOR ASKS FOR ONE EXTRA CHAIR', b: 'The doctor wants forty-one chairs for the guests and a spare seat near the front.' }] },
    { s: 4, by: '', t: 'The wind has blown the notice onto Nirupama\'s step. You leave it where she can read it.' }],
    end: 'The notice invites everyone to come at four o\'clock.', grow: '' },
  { talk: [
    { s: 2, t: 'Rahim-chacha is bringing fruit for the exhibition. Nimai wants to bring fish. What do you think?', o: [
      { l: 'I think fish is fine', r: 'Nimai will be pleased! We\'ll ask the others after lunch.', h: 'BAJAR DISCUSSES FOOD FOR PAINTING SHOW', b: 'Nimai wants to bring fish to the painting exhibition. The neighbours will decide after lunch. Putu is already by his stall.' },
      { l: 'What are you giving?', r: 'I\'m serving tea to all forty-one guests. Nobody has to pay!', h: 'FREE TEA FOR FORTY-ONE GUESTS', b: 'Haru-da has offered to serve free tea to all forty-one guests at the exhibition.' }] },
    { s: 3, t: 'I kept my tulsi painting in the rice tin for a while. I\'ve taken it out for the exhibition.' },
    { s: 4, by: '', t: 'Inside Nirupama\'s house, you hear someone moving one big box after another.' }],
    end: 'What\'s inside Nirupama\'s boxes?', grow: '' },
  { talk: [
    { s: 1, t: 'I\'ve ironed the tablecloth and the notice. I even pressed Gopal\'s shirt. I want tomorrow to go well.' },
    { s: 3, t: 'We\'ve tied the rope from the lamp post to the bajar. I\'ve told Mishti to stay away from it!' },
    { s: 4, by: '', t: 'You find a parcel tied with a strip of red saree. In blue ink she wrote, "Hang these if there\'s room."', o: [
      { l: 'Say "There\'s room!"', r: 'You call up to her window. You hope Nirupama can hear you upstairs.', h: 'MORE ROOM FOR NIRUPAMA\'S PAINTINGS', b: 'Nirupama sent a parcel of paintings. The neighbours added six feet to the rope to hang them all.' },
      { l: 'Carry it with both hands', r: 'You carry the parcel in both hands and walk back beside your bicycle.', h: 'PAPERWALA CARRIES PAINTINGS ON FOOT', b: 'The paperwala walked back from Nirupama\'s door so he could carry her paintings safely.' }] }],
    end: 'Nirupama sent more paintings for the exhibition.', grow: 'The paintings are going up along the lane.' },
  { talk: [
    { s: 0, t: 'Look, son! She\'s painted the two of us together. Come closer and have a look.' },
    { s: 2, t: 'The exhibition starts at four today! I\'ve washed every cup. Care for some tea?', o: tea('How\'s the tea? That\'s one cup served. Forty more to go!', 'All right. Come back at four for a cup.') },
    { s: 4, by: '', t: 'From her upstairs window Nirupama can see the whole row of paintings.', o: [
      { l: 'Point and show four fingers', r: 'You point to the paintings and hold up four fingers. Her curtain moves up and down.', h: 'NIRUPAMA\'S PAINTING SHOW OPENED AT FOUR', b: 'The neighbours hung Nirupama\'s paintings along the lane for yesterday\'s exhibition. She had painted everyone in the lane.' },
      { l: 'Leave a chair on the step', r: 'You put Dr. Sen\'s extra chair on the step so Nirupama can see the guests.', h: 'EXTRA CHAIR BY NIRUPAMA\'S DOOR', b: 'Forty-one chairs face the paintings. The extra chair by Nirupama\'s door faces the guests.' }] }],
    job: { v: 2, load: 'banana', t: 'Will you take these bananas to Mashima for the exhibition guests?', l: 'Take the bananas', no: 'I\'ll bring them myself at four. I\'d like to stay for the show.', thanks: 'Thank you, dear. Mishti, leave those bananas alone! They\'re for our guests.' },
    end: 'The exhibition starts at four this afternoon.', grow: '' },
  { talk: [
    { s: 1, t: 'Everyone came! Even the bucket was in use. I saw my patients getting up to offer each other a seat.' },
    { s: 3, t: 'I looked at each painting twice. Did you notice the lamp was lit in every one?', o: [
      { l: 'Yes, I saw the lamps', r: 'You have sharp eyes, dear. It took me two looks to spot them all.', h: 'FORTY-ONE GUESTS SEE NIRUPAMA\'S PAINTINGS', b: 'Eleven years after Nirupama sent her invitations, all forty-one seats were full. Even Kalu watched from the pond.' },
      { l: 'Who was the last to leave?', r: 'Mastermoshai. He sat by the classroom painting till it was too dark to see.', h: 'TEACHER STAYS BY CLASSROOM PAINTING', b: 'The retired teacher stayed until the lamps came on. He said he could almost see Nirupama on the third bench again.' }] },
    { s: 4, by: '', t: 'Someone moved a chair on the step. Beside it you see these words in chalk. "I counted. Forty-one."' }],
    end: 'Nirupama saw all forty-one guests.', grow: 'Something is being carried up to the window sill.' },
  { talk: [
    { s: 1, t: 'Can you hear my clock ticking? It started on its own at ten past six. I didn\'t touch it!', o: [
      { l: 'It is a good sign', r: 'I think so too. It\'s good to hear it ticking again.', h: 'DOCTOR\'S CLOCK STARTS ON ITS OWN', b: 'Dr. Sen\'s clock had been stuck at noon for years. It started again at ten past six.' },
      { l: 'It is two minutes slow', r: 'Thank you for telling me. I\'ll set it right.', h: 'DOCTOR\'S CLOCK RUNS TWO MINUTES SLOW', b: 'The doctor will set his clock to the right time now that it\'s ticking again.' }] },
    { s: 2, t: 'Nirupama sent me an order with a little bird drawn on it. One tea with two spoons of sugar!' },
    { s: 4, by: '', t: 'Flowers sit on the upstairs sill. Through the open shutters you see a ceiling painted like the sky.' }],
    end: 'Nirupama ordered tea just the way she used to.', grow: '' },
  { talk: [
    { s: 0, t: 'You have finished thirty rounds, son! Full marks for attendance!' },
    { s: 3, t: 'Has it been thirty days already? It feels as if you\'ve always been part of our lane.' },
    { s: 4, by: 'Nirupama, from the window', t: 'Good morning, paperwala. I\'m a little shy. It\'s been so long since I spoke to anyone here.', o: [
      { l: 'Good morning, Nirupama-di', act: 'bell', r: 'Will you come at the same time tomorrow? I\'ve paid for a year. I\'d like to read every page.', h: 'PAINTER GREETS PAPERWALA FROM HER WINDOW', b: 'Nirupama greeted the paperwala at ten past six. Her door is shut, but nobody calls it the locked house now.' },
      { l: 'You are on the front page', r: 'Am I really? Please fold it just once. I\'d like to keep that page.', h: 'PAINTER GREETS PAPERWALA ON HIS 30TH ROUND', b: 'On his thirtieth morning the paperwala heard Nirupama say good morning from her window.' }] }],
    end: 'At ten past six, Nirupama said good morning.', grow: 'Nirupama painted the whole lane. Only three people in the painting have shadows.' },
  /* ---------- week five: the forty-second letter ---------- */
  { talk: [
    { s: 2, t: 'Gopal found another letter! It was stuck in the lining of his big bag. That\'s forty-two now.', o: [
      { l: 'Who is it for?', r: 'It says "To the paperwala". But this letter is eleven years old. You weren\'t here then!', h: 'FORTY-SECOND LETTER FOUND IN POSTMAN\'S BAG', b: 'The letter is eleven years old. It\'s for the paperwala who used to deliver papers in this lane.' },
      { l: 'Is there a bird on it?', r: 'Yes, the same blue bird. So Nirupama wrote to the old paperwala too. Where is he now?', h: 'OLD LETTER HAS THE SAME BLUE BIRD', b: 'Nirupama wrote to the old paperwala too. No one at the tea stall knows where he went.' }] },
    { s: 3, t: 'Someone else brought our papers before you, dear. I still remember the sound of his bell. I can\'t remember his face.' },
    { s: 4, by: 'Nirupama, from the window', t: 'Forty-two? Oh yes, I remember now. Please don\'t open that letter yet. It\'s his.' }],
    end: 'Who was the paperwala before you?', grow: '' },
  { talk: [
    { s: 0, t: 'I remember every child I ever taught. Why can\'t I remember the old paperwala\'s name?', o: [
      { l: 'What did he look like?', r: 'I think he was tall. Haru says he was short. Dr. Sen remembers a beard. Isn\'t that strange?', h: 'WAS THE OLD PAPERWALA TALL OR SHORT?', b: 'One neighbour says he was tall. Another says he was short. All of them remember his bicycle bell.' },
      { l: 'When did he stop coming?', r: 'One morning he didn\'t come. We waited for his bell. I suppose we stopped waiting after a while.', h: 'WHEN DID THE OLD PAPERWALA STOP COMING?', b: 'The teacher remembers waiting for the bell one morning. Nobody wrote down the date.' }] },
    { s: 2, t: 'He never took sugar in his tea. I remember his cup, but I can\'t remember him. Come, have your tea.', o: tea('He used to sit right here on the bench. Sit down. He won\'t mind.', 'He never stayed long either.') },
    { s: 4, by: 'Nirupama, from the window', t: 'I painted him every morning, just as I paint you now. I\'ll look through my boxes for the painting tonight.' }],
    end: 'Everyone remembers his bell. Nobody remembers his name.', grow: '' },
  { talk: [
    { s: 1, t: 'I checked my father\'s old book of visits. Eleven years ago he wrote, "Paperwala. High fever. Must rest."', o: [
      { l: 'What day was that?', r: 'It was a Saturday, the day before Nirupama\'s exhibition.', h: 'OLD PAPERWALA FELL ILL BEFORE THE EXHIBITION', b: 'Dr. Sen\'s father saw the paperwala on a Saturday, eleven years ago. The exhibition was the next day.' },
      { l: 'Did he rest?', r: 'I don\'t think so. My father wrote one more line. "He says the papers can\'t wait."', h: '"THE PAPERS CAN\'T WAIT"', b: 'Dr. Sen\'s father wrote that the paperwala wanted to keep working even with a high fever.' }] },
    { s: 3, t: 'I still leave a packet of muri on the gate every morning. I never knew why. Now I think it was for him.' },
    { s: 4, by: 'Nirupama, from the window', t: 'I found the painting! There\'s his bicycle, and there\'s his bell. But look, I never painted his face.' }],
    end: 'Nirupama painted his bicycle and his bell. She still has to paint his face.', grow: '' },
  { talk: [
    { s: 0, t: 'Nirupama says you can read the letter now. Will you read it aloud for us?', o: [
      { l: 'Read the letter', act: 'read', r: '"Dear paperwala, the post is slow. Could you please deliver my invitations with the papers on Sunday?"', h: 'NIRUPAMA ASKED PAPERWALA TO DELIVER INVITATIONS', b: 'Nirupama asked the paperwala to take her invitations to every house. Her letter never reached him.' },
      { l: 'Read it softly', act: 'read', r: '"Dear paperwala, you know every door in this lane. Please bring everyone to my house on Sunday." He never got it, son.', h: '"YOU KNOW EVERY DOOR IN THIS LANE"', b: 'Eleven years ago, Nirupama wrote to the paperwala for help. Her letter got lost with all the others.' }] },
    { s: 2, t: 'So he never knew she\'d asked him! We must tell him. Let\'s have tea first and think what to do.', o: tea('He was lying there ill and knew nothing about the letter. Here, have your tea while it\'s hot.', 'All right. You can think about it as you ride.') },
    { s: 4, by: 'Nirupama, from the window', t: 'For eleven years I thought he\'d said no. Now I want to finish painting his face.' }],
    end: 'He never got the letter. Now somebody has to find him.', grow: '' },
  { talk: [
    { s: 3, t: 'Look what Mishti pulled out of the reeds by the pond, dear! It\'s an old bicycle bell.', o: [
      { l: 'Ring the old bell', act: 'bell', r: 'Oh, that\'s his bell! I still hear that sound in my head every morning.', h: 'GOAT FINDS OLD BICYCLE BELL BY THE POND', b: 'Mishti pulled a bicycle bell out of the reeds. It still rings. Everyone in the lane recognised the sound.' },
      { l: 'Wipe off the mud', r: 'Look at the letters under the mud! S, U, B... I\'ll need my glasses to read the rest.', h: 'LETTERS FOUND ON OLD BICYCLE BELL', b: 'Mashima\'s goat found a bell by the pond. Someone had scratched a name on it long ago.' }] },
    { s: 1, t: 'I was on my balcony when I heard a bell today. It was exactly ten past six, before you came here. Was that you?' },
    { s: 4, by: 'Nirupama, from the window', t: 'I heard it too. I ran to get my brush, but when I looked, the lane was empty.' }],
    end: 'Someone scratched a name on the old bell.', grow: 'Kalu has moved aside. There\'s something else in the reeds.' },
  { talk: [
    { s: 0, t: 'Subal! It says Subal on the bell. He never went to school. That\'s why I couldn\'t remember him.', o: [
      { l: 'Write to Subal', r: 'A man named Subal lives with his daughter in a village Gopal knows. Gopal will take the letter there today.', h: 'THE OLD PAPERWALA\'S NAME WAS SUBAL', b: 'The name Subal was scratched on the bell. Gopal has taken a letter to a village where a man by that name lives.' },
      { l: 'Send him his bell', r: 'Yes, let\'s send the lost letter with the bell. Gopal will go today.', h: 'BELL AND LETTER SENT TO SUBAL', b: 'Gopal left on the morning bus with an old bell and an old letter. He hopes to find the right Subal.' }] },
    { s: 2, t: 'The boys pulled his bicycle out of the reeds! I\'ve put it by the post box. Would you like some tea?', o: tea('Subal liked his tea without sugar. I should\'ve asked his name the first day. What\'s your name?', 'Have a look at the bicycle on your way.') },
    { s: 4, by: 'Nirupama, from the window', t: 'I keep saying "Subal" as I paint. I\'ve finished his eyes. I think he was smiling.' }],
    end: 'Gopal has gone to find Subal.', grow: 'An old bicycle is standing by the post box.' },
  { talk: [
    { s: 2, t: 'Gopal\'s back! He found Subal! He\'s very old now. He held the bell and cried. He sent you a postcard.', o: [
      { l: 'Read the postcard', act: 'read', r: '"To the new paperwala. Fold the teacher\'s paper once. Ring your bell at ten past six. They like that."', h: 'SUBAL SENDS A POSTCARD TO THE LANE', b: 'Subal is well and lives with his daughter. He told the new paperwala how to fold the teacher\'s paper.' },
      { l: 'Ask how he is', r: 'He\'s well. He laughed when he heard about the tea. He said, "No sugar for me. Tell Haru."', h: 'OLD PAPERWALA FOUND AFTER ELEVEN YEARS', b: 'Gopal found Subal at his daughter\'s house. Subal remembers every door in the lane and how each person likes the paper.' }] },
    { s: 0, t: 'Gopal met Subal, son! Even after all this time, Subal knew I like my paper folded once. Ask Haru, he has the whole story.' },
    { s: 4, by: 'Nirupama, from the window', t: 'I\'ve finished painting his face. Look, he has your smile. Did you turn the postcard over?', o: [
      { l: 'Turn it over', r: 'His writing on the back is shaky. "It was a lovely lane. Does anyone still live there?"' },
      { l: 'Read it at home', r: 'That evening, you read the back. "It was a lovely lane. Does anyone still live there?"' }] }],
    end: 'Subal wrote, "Does anyone still live there?" Why would he ask that?', grow: '' },
  /* ---------- week six: a letter from the whole lane ---------- */
  { talk: [
    { s: 0, t: 'I\'ve read the question on the back of Subal\'s card, son. Let\'s all write him one letter. One line each.', o: [
      { l: 'Yes, we are all still here', r: 'I\'ll put that first, son. Then I\'ll pass the sheet round.', h: 'LANE SENDS WORD THAT EVERYONE IS STILL HERE', b: 'The neighbours have begun a joint letter to Subal to tell him they still live in the lane.' },
      { l: 'Come and see for yourself', r: 'Let\'s start with that, son. I\'ll give him my address in case he wants to stay.', h: 'FORMER PAPERWALA INVITED TO VISIT', b: 'The first line of a letter from the lane invites Subal to come back for a visit.' }] },
    { s: 3, t: 'There are men with string and pegs in the field next to my house, dear. Nobody\'s said who\'s building there.' },
    { s: 4, by: 'Nirupama, from the window', t: 'Could you ask them to leave a little space at the bottom of the letter? I\'ll draw our lane there.' }],
    end: 'The letter to Subal has begun.', grow: 'A house is being built in the field beside Mashima\'s house.' },
  { talk: [
    { s: 1, t: 'I\'ve written that my clock\'s working again. I\'d like to ask Subal one thing too. What shall I ask?', o: [
      { l: 'Did your fever go down?', r: 'Yes, I\'d like to know how long it took him to get well.', h: 'DOCTOR ASKS AFTER SUBAL\'S HEALTH', b: 'Dr. Sen has added a question to the letter about the fever that kept Subal from his round.' },
      { l: 'Do you still wake up early?', r: 'He used to be up well before four. I wonder what time he gets up these days.', h: 'DOCTOR ASKS ABOUT SUBAL\'S MORNINGS', b: 'Dr. Sen has asked whether Subal still gets up as early as he did when he delivered papers.' }] },
    { s: 2, t: 'I can hear the digging from my stall. I\'m sending the workers some tea. My line\'s ready whenever the letter comes.' },
    { s: 4, by: 'Nirupama, from the window', t: 'All I wrote was "I waited for you". Then I crossed it out.' }],
    end: 'Gopal weighs the envelope and puts two stamps on it.', grow: '' },
  { talk: [
    { s: 2, t: 'Gopal took our finished letter with him on the morning bus. What shall we do while we wait?', o: [
      { l: 'Put up a letter box', r: 'There\'s a blue one in my storeroom. I\'ll tell Gopal to put Subal\'s reply in it.', h: 'TEA STALL GETS A LETTER BOX', b: 'Haru-da has put up a blue letter box beside his stall for replies to letters from the whole lane.' },
      { l: 'Keep a cup ready for him', r: 'I\'ll keep a cup and saucer on the top shelf for Subal. He likes his tea without sugar.', h: 'A CUP SET ASIDE FOR SUBAL', b: 'Haru-da has reserved a cup at his tea stall in case the former paperwala comes to visit.' }] },
    { s: 3, t: 'I wrote about the packet of muri I used to hang on the gate for him, dear. He\'d take it on his way back.' },
    { s: 4, by: 'Nirupama, from the window', t: 'I finished the little drawing just in time. I got every house in it and that one new wall.' }],
    end: 'Now everyone is waiting for Subal\'s answer.', grow: 'A small blue letter box hangs on the lamp post.' },
  { talk: [
    { s: 0, t: 'Karim-mistri\'s in charge of the work here, son. I\'m teaching him to read the name printed on the cement bags.' },
    { s: 1, t: 'I was out on my balcony last evening. I saw a man standing all alone inside those new walls.', o: [
      { l: 'Who could it be?', r: 'I couldn\'t see his face. He had a folded umbrella under his arm.', h: 'LONE VISITOR SEEN AT NEW HOUSE', b: 'Dr. Sen saw a man carrying an umbrella at the unfinished house yesterday evening. He couldn\'t identify him.' },
      { l: 'Was he looking for anything?', r: 'He did look in each room. He spent quite some time in the front one.', h: 'VISITOR LOOKS ROUND UNFINISHED HOUSE', b: 'A man seen at the new house went from room to room and stayed longest in the front room, according to Dr. Sen.' }] },
    { s: 4, by: 'Nirupama, from the window', t: 'I saw him too. He measured the window with his hands and smiled.' }],
    end: 'Who is the man with the umbrella?', grow: '' },
  { talk: [
    { s: 2, t: 'Subal\'s reply has come! He\'s filled three pages. Which bit shall I read out first?', o: [
      { l: 'Read about the tulsi', r: 'He says, "Mashima kept her tulsi on the left of the gate as you went in."', h: 'SUBAL RECALLS MASHIMA\'S TULSI', b: 'In his reply to the lane, Subal remembers where Mashima kept her tulsi before she moved it to the courtyard.' },
      { l: 'Read about the third step', r: 'He writes, "There was a crack in the third step at Mastermoshai\'s house. I used to step over it."', h: 'SUBAL REMEMBERS A CRACK IN A STEP', b: 'Subal\'s letter describes a crack in the third step at the retired teacher\'s house.' }] },
    { s: 3, t: 'I\'d forgotten all about that, dear. Now that I\'ve heard it, I remember. He\'s quite right.' },
    { s: 4, by: 'Nirupama, from the window', t: 'He wrote that my window was always the first to open in the morning.' }],
    end: 'There\'s one more page in Subal\'s letter.', grow: '' },
  { talk: [
    { s: 1, t: 'On the last page Subal says he came back once, some years ago. He stood in our lane, saw nobody and went home.', o: [
      { l: 'Maybe he came too early', r: 'Perhaps. He hasn\'t said what time it was. I wish he\'d knocked on my door.', h: 'TIME OF SUBAL\'S VISIT STILL UNKNOWN', b: 'Subal wrote that he found the lane empty on a visit some years ago. His letter gives no time of day.' },
      { l: 'Maybe it was the wrong lane', r: 'There\'s another turning just past the pond. I wonder which one he took.', h: 'DOCTOR WONDERS WHICH TURN SUBAL TOOK', b: 'After reading Subal\'s account of his visit, Dr. Sen wondered if he took the turning beyond the pond.' }] },
    { s: 3, t: 'I\'ve never gone away anywhere, dear. I sit out by the gate every day. Surely I\'d have seen him.' },
    { s: 4, by: 'Nirupama, from the window', t: 'I remember one morning I heard footsteps stop below my window. After a little while they went away.' }],
    end: 'Subal came back once. Why did nobody see him?', grow: '' },
  { talk: [
    { s: 0, t: 'The house is painted, son. Karim-mistri tells me they\'ll finish the work today.' },
    { s: 2, by: 'Haripada-babu', guest: 'babu', t: 'It\'s my house. I saved up for it for years. That\'s why I never bought anything when I came to the bajar.', o: [
      { l: 'Congratulations!', r: 'Thank you. I\'ve got the key here in my pocket. Would you like to see the rooms?', h: 'HARIPADA-BABU GETS KEY TO NEW HOME', b: 'After years of saving, Haripada-babu has a house of his own beside Mashima\'s home.' },
      { l: 'Why did you pick our lane?', r: 'People here always said good morning to me. Even on days when I was too shy to say it back.', h: 'A MORNING GREETING HELPED HIM CHOOSE', b: 'Haripada-babu said he chose to live in the lane because people here always greeted him in the morning.' }] },
    { s: 4, by: 'Nirupama, from the window', t: 'I\'ll paint his new house into my picture of the lane. I still have some of that pale green left.' }],
    end: 'The new house belongs to Haripada-babu.', grow: 'The brick house is finished. An old TV antenna stands on its roof.' },
  /* ---------- week seven: the visit ---------- */
  { talk: [
    { s: 1, t: 'I\'m ashamed, really. All those years we saw Haripada-babu and never asked where he lived or how he was.' },
    { s: 2, t: 'Haripada-babu bought his first thing at the bajar today. A whole rui! Nimai cut it up for him.' },
    { s: 3, t: 'Let\'s welcome our new neighbour, dear. What shall we do for his first evening here?', o: [
      { l: 'Take him a plate of food', m: 'welcome:plate', r: 'I\'ll make rice, dal and fried brinjal. You can take it over while it\'s hot.', h: 'A PLATE OF FOOD FOR THE NEW NEIGHBOUR', b: 'Mashima prepared a meal for Haripada-babu and the paperwala took it to his new home.' },
      { l: 'Invite him to eat with us', m: 'welcome:dinner', r: 'I\'ll ask him to come over at eight. You come too, dear. We\'ll eat out in the courtyard.', h: 'NEIGHBOURS SHARE DINNER IN THE COURTYARD', b: 'Haripada-babu joined Mashima and the paperwala for dinner on his first evening in the lane.' }] }],
    end: 'It\'s Haripada-babu\'s first evening in the lane.', grow: '' },
  { talk: [
    { s: 0, t: 'Son, all this time I\'ve wanted to meet Subal. Now I\'m worried I won\'t have a thing to say to him.' },
    { s: 2, t: 'A postcard! Subal\'s coming in four days with his daughter Malati. Long trips tire him, so they\'ll take the early bus.', o: [
      { l: 'Read it aloud', r: 'Wait a minute. Let me call Khokon over so he can hear it too.', h: 'NEWS OF SUBAL\'S VISIT READ OUT AT TEA STALL', b: 'The paperwala read Subal\'s new postcard aloud to a small gathering at Haru-da\'s stall yesterday morning.' },
      { l: 'Show it to everyone', r: 'Take it along on your round. You can leave it with me on your way back.', h: 'SUBAL\'S POSTCARD GOES ROUND THE LANE', b: 'The paperwala took Subal\'s postcard from house to house yesterday so everyone could read it.' }] },
    { s: 4, by: 'Nirupama, from the window', t: 'I\'ve still got his hands to paint. I want the whole picture finished before he comes.' }],
    end: 'Gopal brings the early bus timetable to the tea stall.', grow: '' },
  { talk: [
    { s: 1, t: 'This chair on my balcony wobbles a bit. I\'m fixing it so Subal can sit here comfortably.' },
    { s: 2, by: 'Khokon', guest: 'khokon', t: 'I\'m mending that cycle we found in the reeds. The chain\'s new. I\'ve left the place for the bell empty. Subal has it.', o: [
      { l: 'Help him hold the wheel', r: 'Just hold it straight for me. I can tighten the nuts now.', h: 'BACK WHEEL FITTED ON SUBAL\'S CYCLE', b: 'Khokon fitted the back wheel on Subal\'s bicycle yesterday with a little help from the paperwala.' },
      { l: 'Bring him tea', r: 'Thanks. I\'ll wash my hands and come out. There\'s grease all over the cup I used yesterday.', h: 'KHOKON TAKES A TEA BREAK OUTSIDE HIS SHOP', b: 'The paperwala brought Khokon tea yesterday during his morning\'s work on Subal\'s bicycle.' }] },
    { s: 3, t: 'I\'m airing two blankets today, dear. It gets quite cool here towards morning.' }],
    end: 'Khokon takes the cycle down the lane to try the brakes.', grow: 'Rini and the boys are putting up a welcome arch.' },
  { talk: [
    { s: 0, t: 'Rini\'s ready with her brush, son. What shall we write on the arch?', o: [
      { l: 'Welcome, Subal', m: 'arch:welcome', r: 'Yes, let\'s put his name up there in big letters.', h: 'SUBAL\'S NAME ON THE WELCOME ARCH', b: 'Rini painted the words "Welcome, Subal" on the arch across the lane yesterday.' },
      { l: 'Welcome home', m: 'arch:home', r: 'I like that, son. He used to spend every morning here with us.', h: 'LANE PUTS UP A WELCOME HOME SIGN', b: 'Rini painted "Welcome home" on the arch that Subal and Malati will pass under on their way from the bus stop.' }] },
    { s: 2, t: 'I\'m making my own tea without sugar today. I need the practice or I\'ll forget when I make Subal\'s cup.' },
    { s: 3, t: 'I\'ve washed Mishti for the visit, dear. Will you shut the gate? She\'s looking at that muddy patch again.' }],
    end: 'The boys carry the ladder back to the school.', grow: 'The welcome arch is up across the lane.' },
  { talk: [
    { s: 1, t: 'Tomorrow\'s date is the very date Father wrote in his old book of visits when Subal had fever. A coincidence, I\'d say.', o: [
      { l: 'It\'s only a coincidence', r: 'Yes. Father kept a record of every visit he made over so many years.', h: 'DR. SEN SHOWS HIS FATHER\'S BOOK OF VISITS', b: 'Dr. Sen showed the paperwala a book in which his father recorded his visits to patients in the village.' },
      { l: 'It\'s a strange one', r: 'It is. I went back and checked the month as well.', h: 'TWO VISITS FALL ON THE SAME DATE', b: 'Subal is due here today on the same day and month that Dr. Sen\'s father once visited him for a fever.' }] },
    { s: 2, by: 'Haripada-babu', guest: 'babu', t: 'Subal can have my spare room. I\'ve put fresh sheets on the bed. He\'ll be the first guest I\'ve ever had in my house.' },
    { s: 4, by: 'Nirupama, from the window', t: 'I couldn\'t sleep, so I opened the window early. Even the milkman hasn\'t come yet.' }],
    end: 'Malati sends word that she\'ll carry a green bag so Gopal can spot her.', grow: '' },
  { talk: [
    { s: 0, t: 'I finally asked him out loud, "What\'s your name?" He said, "Subal," and I shook his hand, son.' },
    { s: 2, by: 'Subal', guest: 'subal', t: 'So you\'re the new paperwala! Come and sit by me. I\'ve got my old bell here in my hand.', k: 'arch', alt: { welcome: 'So you\'re the new paperwala! I read "Welcome, Subal" on the arch. Look, I\'ve brought my old bell.', home: 'Hello, paperwala. I read "Welcome home" on the arch. I was holding my old bell all the way from the bus stop.' }, o: [
      { l: 'Will you ring the bell?', r: 'Of course. Come a little closer. The lever\'s quite stiff now.', h: 'SUBAL RINGS HIS OLD BELL AT THE TEA STALL', b: 'Subal rang his bicycle bell yesterday morning. Several people came out of their houses when they heard it.' },
      { l: 'How does the lane look?', r: 'It looks exactly the same as the day I left. Exactly.', h: 'SUBAL RECOGNISES THE WHOLE LANE', b: 'On his first morning back, Subal said the lane looked just as he remembered it.' }] },
    { s: 4, by: 'Nirupama, from the window', t: 'I came down one stair to see him better through the landing window. He\'s got the smile I painted.' }],
    end: 'Subal is back in the lane.', grow: '' },
  { talk: [
    { s: 0, t: 'Did you see that, son? Subal folded my paper just once. I didn\'t have to tell him how I like it.' },
    { s: 2, by: 'Subal', guest: 'subal', t: 'Ah, tea without sugar. I\'ve enjoyed riding slowly beside you on my last round. You do this work better than I did.', o: [
      { l: 'I learnt from your postcard', r: 'I\'m glad to hear that. I wasn\'t sure anyone would read it.', h: 'TWO PAPERWALAS SHARE A MORNING ROUND', b: 'Over tea after their ride, the lane\'s paperwala told Subal what he had learnt from his postcard.' },
      { l: 'What would you change?', r: 'I\'d keep a spare paper in my bag. Someone at the bus stop often wanted one.', h: 'SUBAL SUGGESTS AN EXTRA PAPER FOR THE BUS STOP', b: 'On his last round yesterday, Subal recalled that passengers often asked him for a paper on their way to the bus.' }] },
    { s: 3, t: 'This time I gave Subal the packet of muri myself, dear. I put in a few pieces of coconut too.' }],
    end: 'Subal takes the evening bus home and leaves his bell with you.', grow: 'Subal\'s mended bicycle stays by the post box.' },
  /* ---------- weeks eight and nine: the lane's book ---------- */
  { talk: [
    { s: 0, t: 'I\'ve promised Rini I\'ll check the spelling, son. I\'ll leave everyone\'s words just as they are.' },
    { s: 2, by: 'Rini', guest: 'rini', t: 'I want to make a book about our lane. I\'ll ask each person for one memory and write it down neatly.', o: [
      { l: 'That\'s a good idea', r: 'Will you come along when I ask Khokon? He\'s a little shy with me.', h: 'RINI BEGINS A BOOK OF LANE MEMORIES', b: 'Rini plans to visit people at home and at work to collect their memories for a handwritten book.' },
      { l: 'Who\'ll draw the pictures?', r: 'Nirupama will. She\'s asked me to leave plenty of room around the writing.', h: 'NIRUPAMA TO ILLUSTRATE RINI\'S BOOK', b: 'Rini and Nirupama will share the work on a village book, with Rini doing the lettering and Nirupama the pictures.' }] },
    { s: 4, by: 'Nirupama, from the window', t: 'I\'ve agreed to paint one page for each house. May I start with the new one next to Mashima\'s?' }],
    end: 'Rini rules the first page in pencil and writes the name of the lane.', grow: '' },
  { talk: [
    { s: 1, t: 'I\'d like my page to be about Father. He used to take me along to carry his bag on Sundays.' },
    { s: 2, t: 'Rini\'s saved a page for you too. What are you going to put on it?', o: [
      { l: 'My first morning\'s bell', m: 'page:bell', r: 'I remember standing here with the kettle in my hand when I heard you ring it.', h: 'PAPERWALA CHOOSES HIS FIRST MORNING', b: 'For Rini\'s book, the paperwala will describe ringing his bell on his first morning in the lane.' },
      { l: 'Lighting the lamps', m: 'page:lamps', r: 'I like that. The lane was so dark at night before you started lighting them.', h: 'LAMP LIGHTING TO FEATURE IN LANE BOOK', b: 'The paperwala has chosen to write about lighting his neighbours\' lamps at night.' }] },
    { s: 3, t: 'I told Rini about the day Mishti came home, dear. She went straight into the kitchen.', k: 'welcome', alt: { plate: 'I told Rini how Mishti came home, dear. I also told her Haripada-babu returned my plate full of sweets.', dinner: 'I told Rini about the day Mishti came home, dear. I added that Haripada-babu now eats with us every week.' } }],
    end: 'Rini asks you to write your own name at the bottom of your page.', grow: '' },
  { talk: [
    { s: 1, t: 'Father\'s book of visits ends eleven years ago. Blank pages after that. I\'m sure I\'ve seen patients every day.', o: [
      { l: 'Maybe there\'s another book.', r: 'I\'ll look in Father\'s cupboard. He used to keep a few things there for me.', h: 'DR. SEN LOOKS FOR A SECOND BOOK OF VISITS', b: 'While collecting memories for the lane\'s book, Dr. Sen found a gap in the record of his visits.' },
      { l: 'Maybe you forgot to write.', r: 'I may have. I used to sit down after dinner and write out the whole day\'s visits.', h: 'DR. SEN CHECKS HIS OLD PRESCRIPTIONS', b: 'Dr. Sen has asked his patients for old prescriptions to help him put dates to his memories of the lane.' }] },
    { s: 2, t: 'I\'ve written about my first customer. Kamala-di brought her own cup. I hadn\'t bought any cups yet.' },
    { s: 4, by: 'Nirupama, from the window', t: 'I\'ve painted rain on Dr. Sen\'s page. I remember him coming up our stairs with his wet umbrella.' }],
    end: 'On his balcony, Dr. Sen turns a few more pages before closing the book.', grow: '' },
  { talk: [
    { s: 0, t: 'I\'m taking my time with the book, son. I read one page each evening under the lamp.' },
    { s: 3, t: 'I\'ve made khichuri for everyone working on the book, dear. Will you take this bowl up to Nirupama?' },
    { s: 4, by: 'Nirupama, from the window', t: 'I\'ve written about those years I spent alone upstairs. Some of the quiet days were good ones too.', o: [
      { l: 'Thank you for telling us.', r: 'I wasn\'t sure I\'d give you that page. I\'m glad I did.', h: 'NIRUPAMA WRITES ABOUT HER DAYS UPSTAIRS', b: 'Nirupama has added a page of her own memories to the book she\'s been painting for the lane.' },
      { l: 'What helped on hard days?', r: 'The sound of the paper falling on the step. I\'d get up and go down to fetch it.', h: 'A MORNING SOUND NIRUPAMA REMEMBERS', b: 'In her account of the years upstairs, Nirupama recalls listening for the newspaper to land on her step.' }] }],
    end: 'You bring back an empty bowl with a little note of thanks for Mashima.', grow: '' },
  { talk: [
    { s: 0, t: 'Son, I\'ve found the same year written down for two different summers. I remember both quite clearly.' },
    { s: 1, t: 'I\'ve checked my clock against the time on the radio. It\'s right, so it must be the calendar.' },
    { s: 2, by: 'Rini', guest: 'rini', t: 'I\'ve put the memories in order, but the dates don\'t agree. On one page, Haru-da\'s stall is older than he is.', o: [
      { l: 'Let\'s ask everyone again.', r: 'I\'ll take the pages round after school. They can show me where to make a change.', h: 'RINI CHECKS DATES WITH THE WRITERS', b: 'Several people read their pages again yesterday. None could say why the dates in the lane\'s book differ.' },
      { l: 'Let\'s leave the dates.', r: 'All right. I\'ll copy each date just as the person wrote it.', h: 'ORIGINAL DATES KEPT IN THE LANE\'S BOOK', b: 'The book will carry the dates given by each writer. Some accounts of the same events give different years.' }] }],
    end: 'The dates in the book don\'t agree.', grow: 'A table for the book stands near the tea stall.' },
  { talk: [
    { s: 2, t: 'Nimai and Rahim-chacha stopped on their way to the bajar to read a few pages. They forgot all about their tea.' },
    { s: 3, t: 'I\'m grateful to every person who comes to read, dear. Who should we thank first in the book?', o: [
      { l: 'Gopal found the letters.', r: 'Yes, let\'s put his full name there. I\'ll ask him how he spells it.', h: 'GOPAL GETS THE FIRST THANKS IN THE BOOK', b: 'The lane\'s book will thank Gopal, the postman who found Nirupama\'s missing invitations.' },
      { l: 'Mishti led me to the door.', r: 'She did, dear. I\'ll ask Nirupama to draw her beside her name.', h: 'MISHTI GETS THE FIRST THANKS IN THE BOOK', b: 'The first note of thanks in the lane\'s book goes to Mashima\'s goat Mishti for leading the paperwala to the door.' }] },
    { s: 4, by: 'Nirupama, from the window', t: 'I\'m painting your page today. Could you stand by your cycle for a minute? I\'d like to get your hands right.' }],
    end: 'Nirupama is painting your page.', grow: '' },
  { talk: [
    { s: 0, t: 'The simplest page touched me most, son. Khokon wrote just four words. "They let me stay."' },
    { s: 1, t: 'From my balcony I saw a man I didn\'t know measuring the lane with a long tape. He\'s near the bend now.', o: [
      { l: 'I\'ll ask what it\'s for.', r: 'I asked him too. All he said was that someone wanted to know the width of the road.', h: 'VISITOR ASKS ABOUT THE WIDTH OF THE ROAD', b: 'A man measuring the lane said someone had asked for the width of the road. He gave no other details.' },
      { l: 'I\'ll note what he measures.', r: 'Take my pencil. He started at the drain across from my gate.', h: 'PAPERWALA NOTES WHERE VISITOR MEASURED', b: 'The paperwala noted three places where a visitor stretched a measuring tape across the road yesterday.' }] },
    { s: 4, by: 'Nirupama, from the window', t: 'I\'ve only one page left to paint. I\'ve kept a little of each colour for it.' }],
    end: 'At the bend, you find a short white chalk mark on either side of the road.', grow: '' },
  { talk: [
    { s: 2, t: 'Malati writes that Subal\'s well. He\'s hung Nirupama\'s painting beside his bed. He says goodnight to all of us.', o: [
      { l: 'Let\'s write back to him.', r: 'I\'ll get a sheet of paper. Leave a little room at the bottom for everyone to sign.', h: 'A LETTER FROM THE LANE FOR SUBAL', b: 'Gopal collected a letter for Subal yesterday evening. People signed it as they stopped for tea at Haru-da\'s stall.' },
      { l: 'Let\'s send him a copy.', r: 'I\'ll ask Rini to copy the book for him. We can take turns helping her.', h: 'A COPY OF THE LANE\'S BOOK FOR SUBAL', b: 'Rini and her neighbours have begun copying the pages of the lane\'s book to send to Subal at his daughter\'s home.' }] },
    { s: 3, t: 'I\'ve read your page, dear. I knew just which part of the lane you were writing about.', k: 'page', alt: { bell: 'I\'ve read your page about the bell, dear. I used to hear it best from the little room at the back.', lamps: 'I\'ve read your page about the lamps, dear. I still wait at the gate every evening till mine is lit.' } },
    { s: 4, by: 'Nirupama, from the window', t: 'I\'ll sign the last page tonight. Would you lend me your pen? I like the blue ink you use.' }],
    end: 'Nirupama will sign the last page tonight.', grow: '' },
  { talk: [
    { s: 0, t: 'Son, many years from now, someone will open this book and know the names of all of us who lived here.' },
    { s: 2, by: 'Rini', guest: 'rini', t: 'It\'s finished! Let me read out the title. "The People of Our Lane." Will you put it on the table?', o: [
      { l: 'I\'ll put it on the table.', r: 'A little closer to the bench, please. Then anyone sitting there can turn the pages easily.', h: 'THE PEOPLE OF OUR LANE IS READY TO READ', b: 'The paperwala placed the finished book on a table beside Haru-da\'s tea stall yesterday morning. Anyone can come and read it.' },
      { l: 'I\'ll read page one aloud.', r: 'Wait a minute. Khokon\'s just closing his shop so he can come and listen.', h: 'PAPERWALA READS FROM THE PEOPLE OF OUR LANE', b: 'Neighbours gathered beside the tea stall yesterday morning to hear the paperwala read the first page of their finished book.' }] },
    { s: 4, by: 'Nirupama, from the window', t: 'Look at the last page. I left it blank. This morning, in a hand none of us knows, it says, "You have left someone out."' }],
    end: 'Who wrote that line on the last page?', grow: 'Nirupama\'s painting of both paperwalas hangs by the book table.' },
];

// Used after the written story runs out, so a morning is never empty.
export const QUIET = [
  { s: 0, t: 'It\'s been a quiet morning. Shall we read the headlines together?' },
  { s: 1, t: 'Good morning. Could you tell me the time? I\'d like to check my clock.' },
  { s: 2, t: 'Come in for tea! I\'ve been making it since four this morning.' },
  { s: 3, t: 'Mishti ate the calendar, dear. Monday was the last day I could read!' },
  { s: 4, by: '', t: 'You see a paintbrush drying on the windowsill.' },
];
// Why the bundle arrived in pieces, on Torn Page mornings.
export const TORN = [
  'Mishti got to the bundle first and chewed the paper.', 'Bhulu and Putu pulled at opposite ends of the paper.', 'The wind tore a page out of the bundle.', 'Two crows tore the front page as they fought over it.',
  'The calf tugged at a page and tore it.', 'The string around the bundle cut through the paper.', 'Bablu tore out a page to make a boat. He\'s very sorry.', 'Kalu the buffalo sat on the bundle and tore a page.',
];
export const QUIET_PAPER = { h: 'ALL QUIET IN THE LANE', b: 'Everyone got a dry paper and hot tea this morning. Mishti stayed by Mashima\'s gate.' };

// Small ads printed inside the newspaper. Replace or add a real local sponsor here.
export const CLASSIFIEDS = [
  { t: "HARU'S TEA", b: 'Come early for hot tea. Ask for two spoons of sugar if you like it sweet.' },
  { t: 'TUITION', b: 'Mastermoshai teaches Bengali and maths. Please bring your own chalk.' },
  { t: 'LOST', b: 'Dr. Sen is missing the sports page. Please return it even if it\'s torn.' },
  { t: 'FOR SALE', b: 'I\'m selling an umbrella I used for one rainy season. It leaks a little.' },
  { t: 'FOUND', b: 'A dog came to the tea stall. He answers to Bhulu. Does anyone know his family?' },
  { t: 'NOTICE', b: 'Putu the cat already has a home. Please let her come back after her walk.' },
];

// On days when Haru has no line of his own, he still offers tea.
export const TEA_OFFERS = [
  ['I\'ve just made the first pot of tea. Want a cup?', 'Here, try it while it\'s fresh.', 'All right. I\'ll offer Gopal a cup.'],
  ['Your ears are red from the cold. Will you sit down for some hot tea?', 'Hold the cup with both hands. That\'ll warm you up.', 'Take care, then. It\'s cold by the pond.'],
  ['I got fresh ginger at the bajar today. Want some ginger tea?', 'Here you are. Can you taste the ginger?', 'Some other day, then.'],
  ['Can you spare two minutes for a cup of tea?', 'Sit by me. I\'ll pour you a cup.', 'Come tomorrow if you have time.'],
].map(([t, yes, no]) => ({ s: 2, t, o: tea(yes, no) }));

// Talk on the bench while he drinks. w: 0 Bishu-kaka, 1 Gopal the postman, 2 Rini.
export const BENCH_TALK = [
  { w: 1, t: 'You carry papers and I carry letters. How heavy is your bag today?' },
  { w: 0, t: 'I share a paper with the others here. It saves me the cost of buying one.' },
  { w: 2, t: 'My exam starts at ten. I\'m a bit nervous. I hope this tea helps.' },
  { w: 1, t: 'I take a letter to the locked house once a month. There\'s a little bird on it instead of a name.' },
  { w: 0, t: 'When I was young, our paperwala came on foot. He took a long time to reach our house.' },
  { w: 2, t: 'Mishti ate my geography notes. Now I have to write out all the river names again!' },
  { w: 1, t: 'You\'ve done seven days already! I lost a bet on that. I\'m glad you stayed, though.' },
  { w: 0, t: 'Stay a little longer. I like sitting here in the morning sun.' },
  // from day 9, one for every second day
  { w: 2, t: 'I came first in class! I\'ve been waiting all morning to tell you.' },
  { w: 1, t: 'For years I\'ve delivered a letter with a little bird on it every month. I wonder who draws it.' },
  { w: 0, t: 'I switch on my radio when I hear your bell. It\'s always ten past six.' },
  { w: 2, t: 'I\'m a bush in the school play. Mastermoshai plays a tree, but we\'re in different scenes.' },
  { w: 1, t: 'I wasn\'t the postman when those forty-one letters got lost. I\'ll make sure they all get delivered.' },
  { w: 1, t: 'I delivered the last letter yesterday. An old man read it at his gate and held my hand.' },
  { w: 0, t: 'Everyone\'s speaking so softly today. I\'ve turned my radio down too.' },
  { w: 2, t: 'I\'ve written the notice nine times! It\'s hard to fit "Please come" in big letters.' },
  { w: 0, t: 'I\'m lending my chair for the show. I\'ll fix the fourth leg before I bring it.' },
  { w: 2, t: 'Nirupama painted me holding a book. I want to spend more time reading.' },
  { w: 0, t: 'Haru took tea up to her window himself. Two spoons of sugar! He came back grinning.' },
  { w: 1, t: 'I emptied my bag to clean it. That\'s when I found the letter for the paperwala. I felt awful.' },
  { w: 0, t: 'I remember the old paperwala. He always rang twice at our door. Or was that the milkman?' },
  { w: 2, t: 'I was just a baby when he came here. How do I know the sound of his bell?' },
  { w: 1, t: 'Subal asked about each of you by name. When I said you were all well, he went very quiet.' },
  { w: 1, t: 'I\'ve posted our letter to Subal. We all signed it, even the children.' },
  { w: 0, t: 'I could hear the builders hammering away even with my radio on full volume.' },
  { w: 2, t: 'They\'re still finishing the new house. I saw Mishti\'s hoof prints in the wet cement by the steps.' },
  { w: 1, t: 'I\'ve got one more address to learn now. The new house is number twelve.' },
  { w: 0, t: 'They called me in to watch the last few overs of the match on their new TV.' },
  { w: 2, t: 'I copied the letters for the arch from an old calendar. Do they look straight to you?' },
  { w: 1, t: 'I\'m so glad our letter reached the right man. Subal knew my name before I told him.' },
  { w: 2, t: 'I\'m going from house to house after school to collect the pages for our lane\'s book.' },
  { w: 0, t: 'I wrote about the day I bought my radio and how we all sat outside to hear the news.' },
  { w: 1, t: 'I\'m taking one page of our book to Mashima. She wants to check the names of the bajar sellers.' },
  { w: 2, t: 'I\'m copying out the whole book by hand. Only a few pages are left.' },
];

/* ---------- one small choice at every door ---------- */
// If a neighbour has no line of their own that day, they say one of these.
export const DOOR = {
  0: ['The print is so small. Could you read a bit to me?', 'Good morning, son. What\'s the main news today?', 'My eyes are tired. Will you read aloud today?', 'I\'ve cleared a place on the step. Sit and read to me if you have time.'],
  1: ['Shall I lower the basket, or will you toss the paper up?', 'My knees hurt on the stairs. Could you send my paper up here?', 'I\'ve checked the basket rope. You can use it or throw the paper up.', 'I\'ll wait here on the balcony. How will you send up my paper?'],
  3: ['Will you water the tulsi, dear? My knees hurt when I bend down.', 'Can you water the tulsi while I watch the gate?', 'My mother planted this tulsi. Will you give it some water?', 'It hasn\'t rained for days. Could you water my tulsi?'],
  4: ['Someone has swept the step outside the closed door.', 'The curtain moves even though there\'s no wind.'],
};
export const REPLY = {
  basket: ['Thank you. There\'s a peppermint in the basket for you.', 'I\'ve got the paper, thank you. I\'ll lower the basket again.', 'Thanks. Take a guava from the basket. A patient gave me a whole bag.', 'Thank you. I\'ll send the empty basket back down.'],
  throw: ['Caught it! That was a good throw.', 'It landed in the flowerpot. I\'ll pick it up.', 'Right into my hands! Did that hurt your shoulder?', 'It landed on my foot! Don\'t worry, I\'m fine.'],
  water: ['Pour slowly, dear. See how the leaves have lifted?', 'Thank you. Look at that new leaf near the top!', 'It\'s grown so much since you started helping me.', 'That\'s plenty of water, dear. Thank you.'],
  dry: ['Go on, dear. I\'ll water it myself.', 'All right. You can help me tomorrow.'],
  flower: ['The orange marigold stands out against the grey door.', 'You leave the flower in a sunny spot on the step.'],
};

/* ---------- the lane at night: no papers, only lamps ---------- */
export const LAMP_ASK = [
  ['Mastermoshai is trying to read in the dark. His lamp is out.', 'The step is dark. You hear a radio playing softly inside.'],
  ['The clinic is closed. The lamp by the door is unlit.', 'You see the basket on the dark balcony. The lamp is out.'],
  ['The tea stall is shut. Haru-da has gone home. The lamp is out.', 'Rini went home at sunset. The bench by the unlit lamp is empty.'],
  ['Mashima\'s gate is dark. Her lamp needs lighting.', 'The sarees are still outside. The lamp beside them is out.'],
];
// One line for each night; they go round again after the last. 0 Mastermoshai, 1 Dr. Sen, 2 what he sees at the shut stall, 3 Mashima.
export const NIGHT = [
  ['Now I can see the small print in my book. Thank you, son.', 'Please leave the lamp on. Patients sometimes come at two in the morning.', 'You see a note under a cup. It says, "Haru-da, I\'ve gone home. Rini."', 'I keep this lamp on for anyone walking home late.'],
  ['My wife used to light that lamp. You did it just the way she did.', 'Thank you. It\'s late, so please go home and get some sleep.', 'Haru-da has washed the cups and turned them upside down on a tray.', 'I\'ve cooked extra rice again. Would you like some before you go?'],
  ['Can you hear the crickets? They\'re loud tonight.', 'I can hear frogs all the way up here on the balcony.', 'Two moths fly round the lamp. One settles on the shutter.', 'Mishti snores in her sleep. I miss that little sound when she\'s away.'],
  ['I used to hear whispers from the last bench. Tonight all I hear is frogs.', 'It\'s been a quiet night at the clinic. I\'m glad everyone is well.', 'Rini filled Bhulu\'s bowl with water before she went home.', 'My son lives in the city. The lights there are too bright to see the stars.'],
  ['I read one page each night. That way I can enjoy this book a little longer.', 'I was counting the stars above my chimney. Can you see them from there?', 'You hear Putu purring behind the shutter.', 'Can you smell the shiuli, dear? The flowers open at night.'],
  ['Thank you for lighting the lamp, son. Ride home safely.', 'It\'s late. I can tell even without looking at my clock.', 'You see a row of little paw marks on the step.', 'My mother lit this lamp when I was little. I was afraid of ghosts in the dark.'],
  ['You\'ve kept my papers dry all week. Thank you, son.', 'The lamp is burning well now. You should get some rest.', 'You hear Bhulu snoring softly under the bench.', 'I\'ve packed some food for you. Pick it up in the morning, dear.'],
];
export const NIGHT_WORD = 'Son, can you tell me again what today\'s word "{w}" means?'; // Mastermoshai, when the day's word has been learnt
// The locked house needs no lamp. It is awake only at night.
export const NIGHT_LOCK = ['You don\'t need to light a lamp here. There\'s already a light upstairs.', 'By the light upstairs, you see someone reading this morning\'s paper.', 'You hear a sleepy bleat near the step. Someone upstairs whispers, "Shh."', 'In the lamplight you see someone fold a blanket neatly three times.', 'There\'s one pithe left on the plate by the window.', 'You see someone dip a brush in water. It taps against the glass.', 'She\'s painting by lamplight. You recognise the lamp you lit in her painting.',
  'She folds a sheet of newspaper into another bird.', 'The window is open just a little. You can smell fresh paint.', 'She looks at a tulsi leaf in a glass beside her lamp.', 'She sits up straight by the lamp, just like a pupil in class.', 'You hear a spoon stirring tea. Does she still take two spoons of sugar?', 'She\'s put a chair by the window for the morning.', 'You watch Nirupama slowly sign her name in the corner of a painting.',
  'You see two shadows by the lamp. One has a tail like Putu\'s.', 'Nirupama walks slowly past a row of paintings turned towards the wall.', 'Nirupama hums the same line of a song over and over.', 'Her lamp is on. She still doesn\'t know her letters got lost.', 'You ride past quietly, thinking about how to tell her about the letters tomorrow.', 'Her lamp is on, but tonight her brush lies still.', 'Nirupama sits by the lamp with the old letter in her lap.',
  'Nirupama carries a lamp from room to room, looking around.', 'You hear three taps on a glass. She\'s painting again.', 'She holds the notice up to the lamp and reads it twice.', 'You see her kneeling among the boxes in the lamplight.', 'In the evening light she looks out at the empty rope.', 'Nirupama is still up. Lights are on in every house after the exhibition.', 'You count forty-one little marks on the wall. She touches the last one.', 'Tonight you can see light in both upstairs windows.', 'Nirupama calls from her window, "Good night, paperwala. Watch out for Mishti!"',
  'She rings a small bell once and listens. The lane is quiet.', 'Nirupama opens one box after another. She\'s looking for a painting.', 'She\'s found it. She holds the painting of a bicycle up to the lamp.', 'She sits facing the painting, brush in hand. She doesn\'t move.', 'She\'s put the old letter beside the painting.', 'You hear her say a name very softly. "Subal."', 'The finished painting is in the window. The man on the bicycle is smiling.',
  'At her lit window, Nirupama holds a narrow strip of paper up to the lane.',
  'Nirupama\'s window is lit. You hear her sharpening a pencil.',
  'In the light from her window, you see Nirupama brushing pencil bits off the sill.',
  'Through Nirupama\'s lit window, you see a ruler laid across a drawing of the new house.',
  'Nirupama sits by her lit window reading a page held close to her face.',
  'At the lit window, Nirupama leans out for a while and looks down at the road.',
  'By her window lamp, Nirupama uses a fine brush to paint the rods of the TV antenna.',
  'At her lit window, Nirupama shows Haripada-babu the picture. You hear him ask if he can have a copy.',
  'At her lit window, Nirupama holds out her left hand and studies the fingers.',
  'Through Nirupama\'s lit window you see a small brush tucked behind her ear.',
  'A clean white cloth covers the painting beside Nirupama\'s lit window.',
  'Nirupama sits by the lit window with a book open on her lap. You hear the bus arrive at the far end of the village.',
  'At Nirupama\'s lit window you hear Malati asking where she should sign her name.',
  'By the light of her window, Nirupama pins up a photograph of the two of you on your cycles.',
  'Nirupama holds two shades of green up to the light at her window.',
  'In Nirupama\'s lit window you see a painting of Mishti with her nose in a basket of beans.',
  'At Nirupama\'s lit window, you see her washing grey paint out of a brush.',
  'Through Nirupama\'s lit window, you hear her softly reading a few lines to herself.',
  'In the light from Nirupama\'s window, you see a calendar open at a summer month.',
  'At the lit window, Nirupama holds up a painting of you in your work shirt.',
  'You see Nirupama set out little saucers of paint along her lit windowsill.',
  'At her lit window, Nirupama uncaps your pen and sits for a long time looking down.',
  'At Nirupama\'s lit window, you see her begin another face in pencil.',
];
export const NIGHT_FLOWER = 'You spot your marigold in a glass of water on the upstairs windowsill.';
export const LAMP_THANKS = { t: 'THANK YOU', b: 'Thank you for lighting our lamps last night. Everyone could see the way home.' };

/* ---------- the bajar: one small errand a day, always for Mashima ---------- */
// v: whose stall (0 Kamala-di, 1 Nimai, 2 Rahim-chacha). thanks: what Mashima says when it arrives.
export const ERRANDS = [
  { v: 0, load: 'gourd', t: 'Mashima paid for this gourd but left it here. Will you take it to her?', l: 'Take the gourd', no: 'I\'ll call out to her when she passes.', thanks: 'My gourd! I was so busy chatting I forgot to bring it home.' },
  { v: 2, load: 'banana', t: 'These bananas are too soft to sell. Will you take them to Mashima for Mishti?', l: 'Take the bananas', no: 'I\'ll have them myself, then.', thanks: 'Did Rahim-chacha send these? I\'ll save them for Mishti. Thank you, dear.' },
  { v: 1, load: 'fish', t: 'Can you take this small rui to Mashima? Be quick before Putu spots it!', l: 'Take the fish', no: 'I\'ll keep it covered so Putu can\'t get it.', thanks: 'Fresh rui! Come for lunch at one o\'clock, dear.' },
  { v: 0, load: 'gourd', t: 'This is the biggest gourd I\'ve seen all winter. Can you take it to Mashima?', l: 'Take the gourd', no: 'I\'ll keep it for her till tomorrow.', thanks: 'Look how big it is! I can cook enough for the whole lane.' },
  { v: 2, load: 'banana', t: 'Mashima asked for six bananas. I\'ve added one extra. Can you take them to her?', l: 'Take the bananas', no: 'I\'ll have the seventh one for breakfast, then.', thanks: 'Seven bananas! He always adds one extra, even if he won\'t admit it.' },
];

// Now and then, a touch gives one of these instead of the usual thought.
export const ASIDES = {
  plate: ['You haven\'t eaten yet, have you? I\'ve kept a plate for you. Could you water the tulsi first?', 'I can hear your stomach rumbling, dear. I made extra luchi. Will you water the tulsi while I get some?'],
  stall: 'Haru-da has gone home. A cup on the bench is still warm.',
  'Gopal the postman': 'has a letter for a house that isn\'t there any more. He\'ll deliver it anyway.',
  Mastermoshai: 'is reading out the names of the children in his old class. He pauses after each name.',
  'Dr. Sen': 'has stepped out onto the balcony. Someone must be on the way.',
  'Haru-da': 'poured his tea an hour ago. It\'s still steaming.',
  'Bishu-kaka': 'is saying hello to someone. That half of the bench is empty.',
  'Bula-pishi': 'came to ask for salt again. She can\'t remember when she last cooked.',
  'Haripada-babu': 'has been coming to the bajar every day for years. He still hasn\'t bought anything.',
  Putu: 'was inside the locked shop a minute ago. Now she\'s outside.',
};

/* ---------- the morning after missed papers or unlit lamps ---------- */
// By person: 0 Mastermoshai, 1 Dr. Sen, 2 Haru-da, 3 Mashima. days: more than one paper missed. The last lamp line asks him to come tonight.
export const CROSS = {
  paper: [
    ['You forgot my paper yesterday, son. I had to borrow Haru\'s copy.', 'I sat on the verandah with my glasses on, son. Where was yesterday\'s paper?', 'You missed my house yesterday, son. Have you got a copy of yesterday\'s paper?'],
    ['I like to read before I see my patients. You didn\'t bring my paper yesterday.', 'My patients kept asking for yesterday\'s paper. Why didn\'t you bring it?', 'I looked for yesterday\'s paper twice. Did you forget to leave it here?'],
    ['Where were you yesterday? Everyone at the stall wanted the paper.', 'You missed the stall yesterday! Even the last customer asked for the paper.', 'Yesterday the boys waited through two cups of tea for the sports page!'],
    ['I went to the gate three times yesterday, dear. You didn\'t bring my paper.', 'Did you forget me yesterday, dear? I kept waiting for my paper.', 'You didn\'t come yesterday, dear. I had to go next door to read the paper.'],
  ],
  days: [
    ['No paper for so many days, son. We were beginning to worry. Are you all right?', 'You\'ve missed several days, son. I asked Haru if he\'d heard from you. Are you well?'],
    ['You haven\'t brought the paper for days. Have you been keeping well?', 'I\'ve had no paper for days. I was worried about you. How are you feeling?'],
    ['No paper at the stall for days! We were all worried. What happened?', 'For days now my customers have been asking about you and the paper. All well?'],
    ['So many days without a paper, dear! I was worried. Have you been ill?', 'You haven\'t brought my paper for days, dear. Is everything all right at home?'],
  ],
  lamps: [
    ['You haven\'t lit the lamps these past few nights, son. I can hardly see the steps.', 'Must I remind you, son? The lamps have been out for several nights now.', 'Please come after sunset tonight and light all the lamps, son.'],
    ['The lamps have been out for several nights. My patients can barely see the gate.', 'You haven\'t lit the lamps these past few nights. Is everything all right?', 'Please come after sunset tonight to light the lamps. My patients walk home.'],
    ['So many nights without the lamps! Everyone at the stall is asking for you.', 'You keep leaving the lamps unlit night after night! Come light them and have some tea.', 'Come after sunset tonight and light the lamps. I\'ll keep some tea for you.'],
    ['You haven\'t lit the lamps these past few nights, dear. I nearly fell yesterday.', 'So many nights without the lamps, dear! How am I to find Mishti in the dark?', 'Do come after sunset tonight and light the lamps, dear. I\'ll be at the gate.'],
  ],
  sorry: ['I\'m sorry, everyone.', 'I\'m sorry I missed work.', 'Please forgive me.'],
  unwell: ['I wasn\'t well.', 'I was feeling unwell.'],
  forgive: ['It\'s all right, dear. I\'m glad you came and told us.', 'There, dear, I\'m not cross any more. Have you had breakfast?', 'Of course I forgive you, dear. Just let us know next time.', 'All right, son. No need to say sorry again. Come and sit with me.'],
  care: ['Oh dear, are you feeling better now? Come, sit down for a bit.', 'Have you eaten anything, dear? I\'ll get you some puffed rice.', 'If you\'re still feeling weak, son, go home and rest. We\'ll manage.'],
  signs: { paper: ['OUR PAPER?', 'PAPERS PLEASE', 'BRING OUR PAPERS'], lamps: ['LIGHT THE LAMPS', 'LANE TOO DARK', 'LAMPS PLEASE'] },
};

// The Wednesday crossword. {c} is a clue, {w} its answer.
export const CROSSWORD = {
  rule: 'Tap a square and fill in the letters.', notice: 'Today\'s crossword is inside.', done: 'You\'ve finished the crossword!',
  ask: { 0: ['Let me look at today\'s crossword, son. What would you put for "{c}"?', 'The crossword is here, son. I know this one, but do you? "{c}".'], 1: ['I always try the Wednesday crossword. What\'s your answer for "{c}"?', 'I have a minute before my patients come. What would you put for "{c}"?'], 3: ['Is the crossword in today, dear? Help me start. What\'s the answer to "{c}"?', 'I like the crossword, dear, but this clue is hard. What goes in for "{c}"?'] },
  yes: { 0: ['Quite right, son. It\'s {w}.', 'Yes, {w} fits. Well done, son.'], 1: ['That\'s it. It\'s {w}. Thanks!', 'Yes, {w} fits perfectly.'], 3: ['Of course it\'s {w}! Thank you, dear.', 'Yes, dear. I\'ll put down {w}.'] },
  no: { 0: ['Not quite, son. Ah, it\'s {w}.', 'Good try, son. Now I see it. It\'s {w}.'], 1: ['That doesn\'t fit. Ah, it must be {w}.', 'Thanks for trying. I\'ve got it now. It\'s {w}.'], 3: ['I don\'t think so, dear. Oh, it\'s {w}!', 'That won\'t fit, dear. Now I know. It\'s {w}.'] },
};

// The days around New Year. 2 is Haru-da's offer of tea and cake: ask, if he sits, if he rides on.
export const NEW_YEAR = {
  eve: {
    0: ['My pupils made those paper stars, son. Will you read the paper aloud to me?', 'Come, sit down, son. Could you read the first page of the paper aloud to me?'],
    1: ['Mind the lights on my balcony. Shall I lower the basket or will you throw the paper up?', 'I can see the whole banner from here. Shall I send the basket down or will you toss the paper up?'],
    2: ['Come, have some tea and a slice of my fruit cake.', 'Here, this piece has plenty of raisins.', 'All right, I\'ll keep a slice for you.'],
    3: ['Mishti\'s after the marigolds, dear. While I tie her up, will you water the tulsi?', 'I\'ve been making garlands all morning, dear. Could you water the tulsi for me?'],
    4: ['There\'s a red paper star in the upstairs window.'],
    notice: { t: 'NEW YEAR DECORATIONS', b: 'We\'re decorating the lane for the New Year. Everyone is welcome to help.' } },
  new: {
    0: ['Happy New Year, son. Will you read today\'s paper aloud to me?', 'I\'ve put up the new calendar, son. Could you read the paper aloud to me?'],
    1: ['Happy New Year! Shall I let the basket down or will you throw the paper up here?', 'I\'ve moved the balloons aside. Shall I lower the basket or will you toss the paper up?'],
    2: ['Have you tried my fruit cake? Come, have a slice with your tea.', 'Sit here. I\'ve just put the kettle on.', 'Then stop on your way back. I\'ll save you some.'],
    3: ['Happy New Year, dear. Before you go, will you water the tulsi?', 'Leave the star up a few more days, dear. Could you give the tulsi some water?'],
    4: ['The paper star is still up in the window.'],
    notice: { t: 'HAPPY NEW YEAR', b: 'We wish all our readers and their families a very happy New Year.' } },
  midnight: 'It\'s midnight! The fireworks have started by the pond.',
  tap: { banner: 'The cloth banner says Happy New Year.', star: 'There\'s a little bulb inside the paper star.', balloon: 'The balloon bobs up and down on its string.' },
};
for (const k of ['eve', 'new']) { const [t, yes, no] = NEW_YEAR[k][2]; NEW_YEAR[k].tea = { s: 2, t, o: tea(yes, no) }; }

// The children of the mango grove collect chanda, a small subscription, for Saraswati Pujo. {when} is the day, {sum} what he gave.
export const CHANDA = {
  ask: ['Kaku, stop a minute! We\'re having Saraswati Pujo here {when}. Will you give us some chanda?', 'Kaku, can you stop here? We\'re collecting chanda for our Saraswati Pujo {when}.', 'Kaku, one minute! Our Saraswati Pujo is {when}, in this grove. Can you give us some chanda?'],
  again: ['Kaku, our Saraswati Pujo is {when}. Would you like to give some chanda today?', 'Kaku, we\'re still collecting for the pujo {when}. Can you give us some chanda today?'],
  last: ['Kaku, our pujo is tomorrow! We\'re still collecting chanda. Would you like to give some?', 'Kaku, we\'re collecting chanda for tomorrow\'s Saraswati Pujo. Can you give us some?'],
  no: 'Not today', reply: ['All right, Kaku! See you tomorrow!', 'That\'s fine, Kaku! Come for the pujo if you\'re free!'],
  thanks: { 20: ['laltu', ['Thank you, Kaku! We can buy flowers with this!', 'Kaku, now we can get marigolds for the pujo! Thank you!']], 50: ['phuli', ['Thank you, Kaku! We can buy fruit for the pujo with this.', 'Now we can get bananas and guavas for the pujo. Thank you, Kaku!']], 100: ['jhumpa', ['Thank you, Kaku! We can buy coloured paper to decorate the grove.', 'Thank you, Kaku! This will help us pay for the Saraswati idol.']] },
  receipt: ['Here\'s your receipt for {sum}, Kaku.', 'Kaku, I\'ve written {sum} here. This receipt is yours.'], go: 'Ride on',
  pretend: 'Pretend money. You don\'t pay anything.', slip: ['Saraswati Pujo', 'Received with thanks', 'Mango Grove Children, Shiulipur'],
};

// The picnic far away in the fields, on the last two nights of the year.
export const PICNIC = {
  day: 'They\'ve put up a tent and are cooking lunch and stacking wood for the bonfire.',
  tap: { eve: ['Far across the fields, a group is having a picnic by a bonfire.', 'Everyone is dancing to a song playing on a big music box.'], party: ['The same group is back at the picnic spot tonight, this time with sparklers.', 'They\'re dancing by the bonfire as they wait for the new year.'] },
  scene: { eve: ['It\'s the night of 30 December. Far across the fields, a group is having a picnic.', 'There\'s a bonfire near their tent.', 'One of them is stirring a pot of khichuri.', 'A song is playing on a big music box, and everyone is dancing.'], party: ['It\'s the night of 31 December. The same group is back across the fields.', 'They\'ve lit a bonfire near the tent and brought sparklers too.', 'Everyone is dancing to a song playing on the big music box.', 'They\'re waving their sparklers as they wait for the new year.'] },
};
PICNIC.scene.late = [PICNIC.tap.eve[0], ...PICNIC.scene.eve.slice(1)]; // after midnight, without the date

// The bag under the lamp post, and the repair shop. m1 to m9 are its nine mornings.
export const BAG = {
  m1: {"narr": "You see Bhulu guarding a bag under the lamp post.", "open": "Try to open the bag", "openR": "You try to undo the knot, but it is too tight. Haru-da keeps the bag until tomorrow.", "keep": "Ask Haru-da to keep it", "keepR": "Leave it with me. We'll open it together tomorrow morning."},
  m2: {"haru1": "I got the knot open. Here's Kamala-di's gourd and a small screwdriver.", "haru2": "There's also Mashima's lamp, Rini's pencil box and Mastermoshai's old spectacles.", "haru3": "All three were broken. They work now. Please return them tomorrow. I'll take the gourd back to Kamala-di."},
  m3: {"master": "My spectacles! The broken arm is fixed. I heard someone cough softly outside my house last night.", "rini": "Oh, my pencil box! The lid shuts properly now. I saw a small light by the pond last night.", "mashima": "Someone has fixed the handle of my lamp. Last night someone shut my gate too, so the goat wouldn't get out."},
  m4: {"nitai": "He took a gourd from Kamala-di's stall at night. That makes him a thief.", "poltu": "But he mended three things and asked for nothing. What do you think?", "thief": "I think he's a thief", "thiefR": "I agree with you. I hope he comes to Kamala-di and says sorry.", "helper": "I think he's a helper", "helperR": "I'm glad you think so. Someone should thank him for all that work.", "thiefH": "THIEF LEAVES BAG UNDER LAMP POST", "thiefB": "A thief took a gourd from Kamala-di's stall. When Bhulu barked, he left his bag under the lamp post and ran away.", "helperH": "UNKNOWN HELPER MENDS THREE THINGS", "helperB": "A helper left three things he had mended in a bag under the lamp post. The owners have their things back now."},
  m5: {"narr": "You find a covered plate of food under the lamp post. Mashima has left it for the person who mended the things.", "thank": "Leave a thank-you note", "name": "Ask his name in a note", "none": "Leave just the plate", "thankR": "You write a note thanking him for the repairs and tuck it under the plate.", "nameR": "You write a note asking his name and put it beside the plate.", "noneR": "You leave the plate where Mashima put it and get back on your bicycle."},
  m6: {"narr": "You find the plate empty and washed. There is a note beside it.", "thank": "I was happy to read your note. Your bicycle bell was sticking, so I oiled it last night.", "name": "I'll come and tell you my name myself tomorrow. I oiled your bicycle bell last night. It was sticking.", "none": "Please thank Mashima for the food. I noticed your bicycle bell was sticking and oiled it last night.", "bell": "You ring your bicycle bell. It sounds clear again."},
  m7: {"khokon1": "I'm Khokon. That's my bag. I was a little afraid to come here in daylight.", "thief": "I read in the paper that you called me a thief. I did take the gourd. I'm sorry.", "helper": "I read in the paper that you called me a helper. Nobody has ever called me that before.", "why": "Why did you come at night?", "whyR": "I lost my job at a cycle workshop in town. I was hungry, but I felt ashamed to ask anyone for food.", "bell": "Thanks for fixing my bell", "bellR": "It only needed a little oil. I could hear it clearly when you came down the lane today.", "haru": "Khokon, there's some space beside my tea stall. Would you like to set up a small repair shop there?", "khokon2": "Yes, Haru-da. Thank you. First I'll mend Kamala-di's umbrella to pay for the gourd.", "newsH": "REPAIR SHOP TO COME UP BESIDE TEA STALL", "newsB": "Haru-da has given Khokon space beside his tea stall. Khokon will soon open a small repair shop there."},
  m8: {"khokon": "The bamboo posts are up and the roof is on. My work table will come today.", "haru": "I'm glad to have a neighbour, Khokon. Your first cup of tea is ready.", "newsH": "KHOKON'S REPAIR SHOP OPENS TODAY", "newsB": "Khokon opens his repair shop beside Haru-da's tea stall today. You can take your broken things there."},
  m9: {"khokon": "My shop is open now. If anything breaks at home, bring it to me.", "haru": "Khokon will also walk along the lane with Bhulu at night and keep watch. We can all sleep well now."},
  tap: ["fixes a bent spoke on Poltu's bicycle.", "stitches a torn strap on Rini's schoolbag.", "fits a new handle on Mashima's bucket.", "tightens a loose leg on Haru-da's bench.", "replaces a broken rib in Kamala-di's umbrella.", "puts a new spring in Nitai-dadu's torch.", "fixes the latch on Mastermoshai's window.", "mends a hole in the fisherman's net."],
  night: {"tell1": "Khokon is walking along the lane with his lantern. Bhulu walks beside him.", "say1": "All well, Bhulu?", "tell2": "He checks that the shop shutters are closed.", "say2": "Here's a biscuit for you, Bhulu. Thank you for barking that night.", "tell3": "They walk on towards the bajar."},
  oldEnd: "The thief is gone. His bag is still under the lamp post.",
};

// The dustbin between the tea stall and the bajar.
export const DUSTBIN = {
  tap: ["You can keep a wrapper in your pocket till you find a dustbin.", "Wash your hands with soap after you put rubbish in the dustbin.", "Cows and goats can fall ill if they eat plastic.", "In the rains, rubbish from the lane can block the drains.", "If the dustbin has a lid, close it after you use it.", "When you finish a packet of biscuits, put the empty packet in the dustbin."],
  pick: {"wrapper": ["The biscuit wrapper is in the dustbin now.", "The wind can't blow that wrapper across the lane now."], "peel": ["You put the banana peel in the dustbin.", "Now no one will slip on that banana peel."], "cup": ["The paper cup is in the dustbin now.", "You picked up the empty cup and put it in the dustbin."]},
  scene: {"bablu1": "I like this biscuit. It's so crunchy!", "tell1": "Bablu drops the biscuit wrapper on the lane.", "tuktuki1": "Bablu, you dropped your wrapper. There's a dustbin just here.", "bablu2": "Oh, I hadn't seen the new dustbin. I'll pick up the wrapper.", "tell2": "Bablu puts the wrapper in the dustbin.", "tuktuki2": "I'm glad you picked it up. Mishti the goat could have eaten it!", "bablu3": "From now on, I'll keep wrappers in my pocket till I find a dustbin."},
};

// The brick house: what the workers say when they are tapped, and the finished house.
export const BUILD = {
  plot: {"karim": "I've marked the four corners of the house with pegs.", "lakhan": "I'm working along the string for the foundation.", "shibu": "We've just unloaded the first lot of bricks.", "moyna": "I'll clear a little space here for the sand and cement."},
  walls: {"karim": "I check each row of bricks to see if it's straight.", "lakhan": "I'm mixing sand and cement for the next row of bricks.", "shibu": "I'll pass the bricks to Karim-mistri.", "moyna": "It's easier to carry the pan on my head with a folded cloth under it."},
  frames: {"karim": "Let me check the door frame once more before we fix it in place.", "lakhan": "I'll hammer in the last two nails on this window frame.", "shibu": "I'm holding the frame steady while Lakhan works.", "moyna": "I've brought some cement to fill the gaps around the frames."},
  roof: {"karim": "We'll finish laying the roof by this evening.", "lakhan": "I'm mixing the stone chips with the sand and cement now.", "shibu": "I'm helping Karim-mistri spread the concrete.", "moyna": "I've carried six pans of concrete up to the roof this morning."},
  paint: {"karim": "Our work here is done. It's been a good seven days.", "lakhan": "I've put up the old TV antenna on the roof.", "shibu": "I'll load the bamboo poles onto the van.", "moyna": "I've finished painting the wall facing the lane."},
  hoof: ["Mishti stepped in the wet cement just outside the door.", "The cement has set now. Her little hoof prints will stay there."],
  antenna: {"bad": ["The picture is still a bit blurred.", "I can hear them, but I can't see their faces clearly.", "There are lines across the screen. Turn it a little more, please."], "good": ["Yes, the picture is clear now!", "That's fine. Leave the antenna there.", "I can see everyone clearly now. Thank you!"]},
  door: ["A small brick house now stands beside the lane.", "The paint on the front door is still fresh.", "You can hear the TV through the open window."],
};

// Tapping the letter box and the lane's book.
export const KEEPSAKE = {
  box: ['The letter box is empty just now.', 'Gopal checks this box every morning.', 'The blue paint on the letter box is still bright.'],
  book: ['You turn a page. Nirupama has painted Mishti beside the words.', 'You read the page about the third step.', 'Someone has left a marigold between two pages.', 'You find Khokon\'s page. It has only four words.'],
};

// After the written story: thirty small, ordinary mornings. They can come in any order and at any time of year.
export const QUIET_DAYS = [
  { talk: [
    { s: 0, t: 'Son, I borrowed a black umbrella from Dr. Sen. Then Haru took it home with him.' },
    { s: 2, t: 'Mashima borrowed that umbrella from me. There\'s a little cloth bag tied to the handle.', o: [
      { l: 'What\'s in the bag?', r: 'The cover for the umbrella. The doctor likes to keep the two together.', h: 'A LITTLE BAG ON AN UMBRELLA HANDLE', b: 'Dr. Sen keeps his umbrella cover in a cloth bag tied to the handle so that borrowers can find it easily.' },
      { l: 'Does the doctor need it?', r: 'He said he has another one on his balcony. He\'s happy to lend this one.', h: 'ONE UMBRELLA GOES TO THREE HOMES', b: 'Mastermoshai, Haru-da and Mashima took turns borrowing a black umbrella from Dr. Sen yesterday.' }] },
    { s: 3, t: 'Dear, I\'ve put the umbrella by my door. The doctor\'s coming over for a cup of tea.' }],
    end: 'The curved handle of the black umbrella sticks out above Mashima\'s door latch.', grow: '' },
  { talk: [
    { s: 1, t: 'Mashima showed me her mother\'s recipe for chhana cutlets. I could read it even without my glasses.' },
    { s: 3, t: 'Dear, Ma wrote down how much ginger to use, but she left out when to put it in.', o: [
      { l: 'What do you usually do?', r: 'I mix it into the chhana with my fingers before I shape the cutlets.', h: 'GINGER IN THE CHHANA CUTLETS', b: 'Mashima mixes grated ginger into the chhana before shaping the cutlets, a step missing from her mother\'s recipe.' },
      { l: 'Did you watch her cook?', r: 'Yes, I used to sit beside her and peel the ginger with a small spoon.', h: 'A SPOON TO PEEL THE GINGER', b: 'Mashima remembers helping her mother make cutlets by scraping the skin off the ginger with a spoon.' }] },
    { s: 4, by: 'Nirupama, from the window', t: 'I\'ve seen that recipe. Her mother drew a little oval at the bottom to show how big each cutlet should be.' }],
    end: 'Mashima puts the recipe back between the pages of her cookery book.', grow: '' },
  { talk: [
    { s: 0, t: 'The doctor has two pairs of glasses, son. I can tell them apart only when he puts them on.' },
    { s: 1, t: 'I\'ve got my reading glasses on now. Can you see the bit of red thread near my ear?', o: [
      { l: 'Who tied it there?', r: 'I did. I can feel the knot when I reach for my glasses in the dark.', h: 'A RED KNOT ON THE READING GLASSES', b: 'Dr. Sen uses a small knot of thread to pick out his reading glasses by touch.' },
      { l: 'Are both frames the same?', r: 'Almost. This pair sits a little lower on my nose. I can look over it to see you.', h: 'DR. SEN READS ON THE BALCONY', b: 'Dr. Sen wears his reading glasses low on his nose so he can look up from the paper and see people in the lane.' }] },
    { s: 2, t: 'The doctor takes his glasses off for the first sip of tea. The steam gets on the glass.' }],
    end: 'Dr. Sen opens the paper at the page with the small print.', grow: '' },
  { talk: [
    { s: 0, t: 'Haripada-babu and I play chess at the stall, son. We take just one move a day between us.', o: [
      { l: 'Whose turn is it today?', r: 'Mine. I\'ve had all night to think about where to put my horse.', h: 'A NIGHT TO THINK OVER A CHESS MOVE', b: 'Mastermoshai spent part of the night deciding where to move his knight in the chess game at the tea stall.' },
      { l: 'How do you keep track?', r: 'We leave a coin on the side of the board of the person who has to play next.', h: 'A COIN MARKS THE NEXT TURN', b: 'Two chess players at the tea stall use a coin to remember whose turn it is when they meet the next day.' }] },
    { s: 2, by: 'Haripada-babu', guest: 'babu', t: 'I like to be here when he makes his move. Sometimes we sit for a while afterwards.' },
    { s: 4, by: 'Nirupama, from the window', t: 'From up here I can see the board quite well. I need to lean out a little to see the last row.' }],
    end: 'The chessboard stays at the far end of the bench till the next move.', grow: '' },
  { talk: [
    { s: 1, t: 'Gopal read out a bit of Subal\'s postcard to me from the lane. It\'s about a radio next door.' },
    { s: 2, t: 'Subal says his neighbour puts the radio on the sill of the window facing his house.', o: [
      { l: 'What does Subal listen to?', r: 'He likes the farming programme. He says they take questions from people who grow vegetables.', h: 'SUBAL LISTENS TO FARMERS ON THE RADIO', b: 'In a postcard to the lane, Subal writes that he enjoys hearing vegetable growers ask questions on the radio.' },
      { l: 'Can he hear it clearly?', r: 'Quite clearly. His neighbour turns the speaker towards him when the news comes on.', h: 'A NEIGHBOUR SHARES THE RADIO NEWS', b: 'Subal writes that his neighbour turns the radio towards Subal\'s house at news time.' }] },
    { s: 3, t: 'Dear, Malati\'s put in a line too. She says her father takes his tea out to the verandah to listen.' }],
    end: 'Haru-da lays the postcard beside the lane\'s book for everyone to read.', grow: '' },
  { talk: [
    { s: 2, t: 'See that space under the bench next to the wall? That\'s where Bhulu likes to sleep.' },
    { s: 3, t: 'Dear, have you noticed how Bhulu settles down under that bench?', o: [
      { l: 'He goes round in a circle', r: 'Yes, and then he tucks his nose right under his back foot.', h: 'BHULU CURLS UP UNDER THE TEA BENCH', b: 'Bhulu likes to turn a full circle before curling up with his nose under a back foot at the tea stall.' },
      { l: 'He rests his head on a sack', r: 'That\'s Haru\'s empty sugar sack. Bhulu pulls it into place with his teeth.', h: 'AN EMPTY SUGAR SACK FOR BHULU', b: 'Bhulu pulled an empty sugar sack under the tea stall bench yesterday and rested his head on it.' }] },
    { s: 4, by: 'Nirupama, from the window', t: 'I can tell when Bhulu\'s asleep there. Only the tip of his tail shows at this end of the bench.' }],
    end: 'Two men sit down with their tea and leave plenty of room for Bhulu\'s paws.', grow: '' },
  { talk: [
    { s: 0, t: 'Son, there\'s a song we used to sing at school. I can sing the first line, but the second one won\'t come.' },
    { s: 2, by: 'Rini', guest: 'rini', t: 'Everyone at the stall knows the tune. We\'ve all forgotten the words in the same place.', o: [
      { l: 'Can you hum that part?', r: 'Yes. Haru-da taps his spoon on a glass to keep time for me.', h: 'A SPOON KEEPS TIME AT THE TEA STALL', b: 'Haru-da tapped a spoon on a glass yesterday while Rini hummed the part of a song nobody could remember.' },
      { l: 'Do you know the third line?', r: 'We all do. I\'ve written it down with a space above it for the second line.', h: 'A BLANK LINE IN RINI\'S SONG', b: 'Rini left a neat gap in her copy of a school song yesterday for the words missing from the second line.' }] },
    { s: 3, t: 'I asked Kamala-di at the bajar, dear. She sang the first line twice and went straight on to the third.' }],
    end: 'A little way down the lane, you find yourself humming the tune too.', grow: '' },
  { talk: [
    { s: 1, t: 'I took my wall clock down to Khokon\'s shop. The long hand kept getting stuck at six.' },
    { s: 2, by: 'Khokon', guest: 'khokon', t: 'The two hands were touching each other. I\'ve bent the long one up a little.', o: [
      { l: 'How do you test it?', r: 'I turn the knob at the back very slowly and watch the hands go past each other.', h: 'KHOKON CHECKS THE HANDS OF A CLOCK', b: 'Khokon turned the hands of Dr. Sen\'s wall clock through a full twelve hours yesterday to check that they moved freely.' },
      { l: 'Can you see the bend?', r: 'Only from the side. Come a little closer and you\'ll see the gap between the hands.', h: 'A SMALL BEND IN THE MINUTE HAND', b: 'Khokon adjusted the minute hand of Dr. Sen\'s wall clock yesterday to keep it clear of the hour hand.' }] },
    { s: 4, by: 'Nirupama, from the window', t: 'Khokon\'s got the doctor\'s clock hanging in his shop. I can read the time from here.' }],
    end: 'The minute hand passes six while Khokon has his tea.', grow: '' },
  { talk: [
    { s: 0, t: 'Son, I spelt "necessary" wrong in a note to Haru. I put in an extra c.', o: [
      { l: 'How did you spot it?', r: 'I read the note aloud. Then I stopped and counted the letters with my pencil.', h: 'AN EXTRA C IN A TEACHER\'S NOTE', b: 'Mastermoshai spotted an extra c in the word "necessary" yesterday while reading over a note to Haru-da.' },
      { l: 'Did you cross it out?', r: 'Yes, with one thin line. That\'s how I always asked my pupils to correct a word.', h: 'ONE THIN LINE TO CORRECT A WORD', b: 'Mastermoshai uses the same method he taught in class. He crosses out a wrong letter with a single thin line.' }] },
    { s: 1, t: 'I have to think a bit about that word myself. It\'s the number of s\'s that bothers me.' },
    { s: 2, t: 'All he wanted to tell me was that it wasn\'t necessary to keep a chair for him. He likes the bench.' }],
    end: 'Haru-da folds the note and slips it into his shirt pocket.', grow: '' },
  { talk: [
    { s: 0, t: 'The children were under the mango tree when I went for my walk, son. They were looking at the swing rope.' },
    { s: 3, t: 'Dear, the children asked me to come and see the part of the rope they couldn\'t reach.', o: [
      { l: 'Up near the branch?', r: 'Yes. They wanted to know if the rope had worn thin where it rubbed against the bark.', h: 'CHILDREN CHECK THE MANGO TREE SWING', b: 'The children asked Mashima yesterday to look for wear on the swing rope where it goes over the mango branch.' },
      { l: 'What did they check below?', r: 'They looked under the seat to see if the knots at both ends were still tight.', h: 'A LOOK UNDER THE SWING SEAT', b: 'Before using the mango tree swing yesterday, the children checked the two knots under the wooden seat.' }] },
    { s: 4, by: 'Nirupama, from the window', t: 'I watched them run their fingers along the rope. One child held the seat still for the others.' }],
    end: 'The children take turns on the swing, ten swings each.', grow: '' },
  { talk: [
    { s: 0, t: 'I like to have my first cup of tea before I put on my glasses, son.' },
    { s: 2, t: 'There\'s a little tea left in the pot after I serve the first lot. Shall I have it now or make some fresh tea?', o: [
      { l: 'Have it while it\'s hot', r: 'Yes, I can sit down for a bit too. Everyone\'s got their tea.', h: 'HARU-DA SITS DOWN FOR HIS FIRST CUP', b: 'Yesterday Haru-da had his first cup of tea on the bench with his customers.' },
      { l: 'Make it as you like it', r: 'For myself I put in a little more milk and just a pinch of sugar.', h: 'EXTRA MILK IN THE STALL OWNER\'S TEA', b: 'Haru-da makes his own first cup with more milk than he usually puts in the tea he sells.' }] },
    { s: 3, t: 'My brother likes a biscuit with his first cup, dear. He keeps the tin right beside his bed.' }],
    end: 'A few tea leaves lie in the strainer at the stall.', grow: '' },
  { talk: [
    { s: 0, t: 'Look at this old school photograph, son. I can\'t place the man sitting beside me.', o: [
      { l: 'What\'s he holding?', r: 'A pair of little shoes. I can see the buckles now.', h: 'LITTLE SHOES IN AN OLD SCHOOL PHOTO', b: 'A man in a school photograph kept by Mastermoshai has a pair of children\'s shoes on his lap.' },
      { l: 'Is there anything behind?', r: 'There\'s some writing on the back. Just the name of the studio in town.', h: 'STUDIO NAME STILL CLEAR ON OLD PRINT', b: 'An old group photograph at Mastermoshai\'s house carries the name of a studio but no names of the people in it.' }] },
    { s: 1, t: 'I saw that photo from up here when he held it up for me. The man at the end looks quite familiar.' },
    { s: 4, by: 'Nirupama, from the window', t: 'I like the way that man turned a little to make room for Mastermoshai.' }],
    end: 'Mastermoshai slips the photograph back between the pages of his dictionary.', grow: '' },
  { talk: [
    { s: 1, t: 'Haripada-babu called up to my balcony to ask how much rice to cook for one person.' },
    { s: 2, by: 'Haripada-babu', guest: 'babu', t: 'I\'m learning to cook. I\'ve got the rice on. What would go well with it that\'s easy to make?', o: [
      { l: 'Try mashed potato', r: 'I\'ve got a boiled potato. Kamala-di said to mix in a little mustard oil with my fingers.', h: 'HARIPADA-BABU TRIES ALOO SHEDDHO', b: 'Yesterday Haripada-babu made mashed potato with mustard oil to go with the rice he cooked at home.' },
      { l: 'How about a fried egg?', r: 'Yes, I\'ll break it into a bowl first. Last time I had to pick bits of shell out of the pan.', h: 'A FRIED EGG FOR LUNCH AT THE BRICK HOUSE', b: 'Haripada-babu practised frying an egg yesterday while his rice cooked.' }] },
    { s: 3, t: 'He asked to borrow a small lid, dear. The one he\'s got covers two of his pots together.' }],
    end: 'Through the open door of the brick house you can see a plate set out for lunch.', grow: '' },
  { talk: [
    { s: 2, t: 'Putu came home with one slipper in her mouth. It\'s the green rubber kind you get at the bajar.' },
    { s: 3, t: 'I\'ve put the slipper out where people can see it, dear. What should I tell anyone who asks for it?', o: [
      { l: 'Ask which foot it\'s for', r: 'Let me have a look myself first. Ah, it\'s for the left foot.', h: 'LEFT SLIPPER FOUND IN THE LANE', b: 'A green rubber slipper for the left foot was found yesterday. Its owner can ask Mashima for it.' },
      { l: 'Ask about the size', r: 'There\'s a six underneath. I\'ll keep that bit of information to myself.', h: 'MASHIMA HAS A SLIPPER TO RETURN', b: 'Anyone missing a green slipper can tell Mashima its size and collect it from her house.' }] },
    { s: 4, by: 'Nirupama, from the window', t: 'I saw Putu coming up the lane. She had to walk with her chin up to keep the slipper off the ground.' }],
    end: 'Putu spends the rest of the morning washing her front paws.', grow: '' },
  { talk: [
    { s: 0, t: 'Nirupama asked if I had any blue paint, son. All I could find was a bottle of writing ink.' },
    { s: 2, t: 'She\'s painting my stall. I didn\'t realise how many blue things I\'ve got here till she ran out of paint.' },
    { s: 4, by: 'Nirupama, from the window', t: 'I\'ve squeezed the tube quite flat. Shall I leave the blue bench for later or draw it in pencil?', o: [
      { l: 'Leave a space for it', r: 'I\'ll do the glass jars for now. I can see the biscuits quite clearly from here.', h: 'BISCUIT JARS GO INTO TEA STALL PAINTING', b: 'Nirupama painted the jars on Haru-da\'s counter yesterday and left a space below them for the bench.' },
      { l: 'Draw it in pencil', r: 'I think I\'ll do that. There\'s a little dip in the middle where people sit.', h: 'PENCIL AND PAINT IN A VIEW OF THE STALL', b: 'Yesterday Nirupama used a pencil to draw the seat of the long bench in her painting of the tea stall.' }] }],
    end: 'An empty tube of blue paint sits on the upstairs window sill.', grow: '' },
  { talk: [
    { s: 0, t: 'It\'s forty steps from my gate to Dr. Sen\'s, son. I counted on my way back too.' },
    { s: 1, t: 'I get thirty-six steps between our houses. Where do you suppose I should start counting?', o: [
      { l: 'At the edge of the road', r: 'That leaves out the little path inside my gate. I usually count from the bottom stair.', h: 'DOCTOR COUNTS HIS WALK FROM THE STAIRS', b: 'Dr. Sen includes the path inside his gate when he counts the steps to Mastermoshai\'s house.' },
      { l: 'Beside the gatepost', r: 'I\'ll put my heels against it. That\'s how we used to start the long jump at school.', h: 'GATEPOST MARKS START OF A SHORT WALK', b: 'Yesterday Dr. Sen used his gatepost as the starting point for a count of steps between two houses.' }] },
    { s: 2, t: 'I tried counting from here to Mashima\'s house. Someone asked for two teas and I lost count.' }],
    end: 'On the way home you notice how far apart Dr. Sen\'s footprints are.', grow: '' },
  { talk: [
    { s: 1, t: 'A patient paid me with vegetables this morning. Can you see what\'s sticking out of the bag from down there?', o: [
      { l: 'A long brinjal', r: 'Oh, good. I like those cut lengthwise and fried.', h: 'BRINJALS GIVEN AS DOCTOR\'S FEE', b: 'A patient brought Dr. Sen a bag of vegetables yesterday. It included long brinjals from the patient\'s garden.' },
      { l: 'A bunch of radish leaves', r: 'I\'ll take them straight to the kitchen. We cook the leaves with a little poppy seed paste.', h: 'RADISH GREENS FOR DR. SEN\'S KITCHEN', b: 'Dr. Sen\'s family uses the leaves as well as the roots of the radishes he sometimes receives as payment.' }] },
    { s: 2, t: 'The fellow who took that bag up to the doctor had a cup of tea here while he waited for his change in coins.' },
    { s: 3, t: 'Dr. Sen\'s asked me for my big basket, dear. He\'s got to give the patient his cloth bag back.' }],
    end: 'The empty cloth bag hangs over the doctor\'s balcony rail.', grow: '' },
  { talk: [
    { s: 0, t: 'Gopal\'s got a letter for someone called Buri, son. That\'s what my aunt used to call my sister.' },
    { s: 2, t: 'There\'s a house number on Buri\'s letter. Gopal read out the address to me. What else did you want to know?', o: [
      { l: 'Who sent it?', r: 'It says "Your Didi" on the back. She\'s put her full address underneath.', h: 'A LETTER FROM DIDI TO BURI', b: 'A letter that came to the lane yesterday gave a nickname for the person receiving it and a family name for the sender.' },
      { l: 'How\'s the address written?', r: 'In Bengali, in big round letters. Even the bit about the house opposite the well.', h: 'VILLAGE WELL HELPS WITH A LETTER ADDRESS', b: 'The address on a letter for Buri included the house number and directions from the village well.' }] },
    { s: 4, by: 'Nirupama, from the window', t: 'Gopal called out "Buri" just now. Two women came to their doors.' }],
    end: 'Gopal checks the number on the envelope once more.', grow: '' },
  { talk: [
    { s: 1, t: 'Bishu-kaka rang me from the tea stall. I could hear Rini telling him where to hold the phone.' },
    { s: 2, by: 'Rini', guest: 'rini', t: 'Bishu-kaka can make a call now. He\'s asked me to write down one more thing for him. What would be useful?', o: [
      { l: 'How to find a number', r: 'I\'ll draw the little picture he has to touch beside the list of names.', h: 'RINI DRAWS A GUIDE TO PHONE CONTACTS', b: 'Yesterday Rini drew the symbol for the contact list in Bishu-kaka\'s notebook so he could find phone numbers.' },
      { l: 'How to turn up the sound', r: 'I\'ll draw the side of his phone and put an arrow beside the top button.', h: 'A NOTE ON HOW TO HEAR CALLS BETTER', b: 'Rini showed Bishu-kaka which button raises the call volume and marked it in a drawing for him yesterday.' }] },
    { s: 3, t: 'Bishu-kaka let me see the instructions, dear. Rini\'s writing is so neat I could read it over his shoulder.' }],
    end: 'Bishu-kaka puts his phone and the little notebook in the same pocket.', grow: '' },
  { talk: [
    { s: 0, t: 'Who wakes up first in our lane, son? I often hear someone moving about before I get out of bed.', o: [
      { l: 'I think it\'s Haru-da', r: 'He does have to wash all those glasses before the first customers come in.', h: 'AN EARLY START AT THE TEA STALL', b: 'Haru-da is usually up and washing glasses well before he opens his stall for tea.' },
      { l: 'It might be Mashima', r: 'Yes, I sometimes hear her asking Mishti to stand still while she unties the rope.', h: 'MASHIMA\'S FIRST JOB OF THE DAY', b: 'One of Mashima\'s early morning jobs is to untie Mishti and take her out to feed.' }] },
    { s: 2, t: 'By the time I open my shutters, Bhulu\'s already been up to the end of the lane and back.' },
    { s: 4, by: 'Nirupama, from the window', t: 'Sometimes I\'m awake quite early. I lie there for a while before I feel like talking to anyone.' }],
    end: 'Bhulu\'s asleep again by the time you ride past the stall on your way back.', grow: '' },
  { talk: [
    { s: 0, t: 'Son, I\'ve lost a blue button from my kurta. I had it when I went out for tea.' },
    { s: 2, t: 'I found a blue button under the bench. How many holes does Mastermoshai\'s button have?', o: [
      { l: 'I think it has four', r: 'This one has four too. I\'ll keep it here till he comes for his second cup.', h: 'MISSING BUTTON FOUND AT TEA STALL', b: 'Haru-da found a blue kurta button under a bench at his tea stall yesterday.' },
      { l: 'Did you see the thread?', r: 'There\'s a bit of white thread in it. He can tell me if he used white thread.', h: 'A LITTLE THREAD LEFT IN A LOST BUTTON', b: 'A blue button found at the tea stall yesterday still had a short piece of white thread in it.' }] },
    { s: 3, t: 'I sewed those buttons on for him, dear. I\'ve got two more in my sewing box.' }],
    end: 'Mastermoshai came back for tea and went home with his button in his pocket.', grow: '' },
  { talk: [
    { s: 0, t: 'Son, the clue is "a place to sit". Four letters. I\'ve put down SEAT.', o: [
      { l: 'What about SOFA?', r: 'That fits too. Let\'s see what we get for the last letter going down.', h: 'TWO ANSWERS FOR ONE CROSSWORD CLUE', b: 'Yesterday\'s crossword had room for both SEAT and SOFA against the clue "a place to sit".' },
      { l: 'Could it be STEP?', r: 'Yes, I often sit on the front step myself. I hadn\'t thought of that.', h: 'FRONT STEP GETS A VOTE IN CROSSWORD', b: 'The paperwala suggested STEP yesterday for a four-letter crossword clue about a place to sit.' }] },
    { s: 1, t: 'I\'ve put down ROCK. There\'s a nice flat one by the pond where I sit sometimes.' },
    { s: 4, by: 'Nirupama, from the window', t: 'I\'ve rubbed out my answer so many times that the paper\'s getting thin.' }],
    end: 'At the tea stall, all four squares were still empty.', grow: '' },
  { talk: [
    { s: 1, t: 'From my balcony I can see six pickle jars in Mashima\'s courtyard. Two have red cloth on top.' },
    { s: 2, t: 'Mashima sent me a little lime pickle. I had some with my roti before I opened the stall.' },
    { s: 3, t: 'Dear, can you tell which jars have the chilli pickle in them?', o: [
      { l: 'The ones with red tops?', r: 'Those have sweet mango pickle. The red cloth came from the same blouse piece.', h: 'RED COVERS FOR SWEET MANGO PICKLE', b: 'Mashima used pieces of red blouse cloth to cover two jars of sweet mango pickle yesterday.' },
      { l: 'The two small jars?', r: 'Yes. I use a separate spoon for those. Even a little of that oil is quite hot.', h: 'A SEPARATE SPOON FOR CHILLI PICKLE', b: 'Mashima keeps a spoon just for the two small jars of chilli pickle in her courtyard.' }] }],
    end: 'Mashima wiped the rims of the jars before tying the cloth back on.', grow: '' },
  { talk: [
    { s: 0, t: 'I heard the old school bell from here, son. We used to ring it twice for tiffin.' },
    { s: 2, by: 'Khokon', guest: 'khokon', t: 'The school peon brought the bell over. He wanted me to check the wooden handle.', o: [
      { l: 'Was it loose?', r: 'A little. I could feel it move when I held the brass part still.', h: 'SCHOOL BELL HANDLE CHECKED AT SHOP', b: 'Khokon found a little play in the wooden handle of the old school bell yesterday.' },
      { l: 'Did you ring it?', r: 'Just once, outside the shop. Haru-da nearly dropped his strainer.', h: 'SCHOOL BELL HEARD IN THE BAJAR', b: 'Khokon rang the old school bell once outside his repair shop yesterday while checking it for the school peon.' }] },
    { s: 4, by: 'Nirupama, from the window', t: 'I remember the peon carrying that bell by the handle, with the brass part tucked under his arm.' }],
    end: 'The peon took the bell back to school in a cotton bag.', grow: '' },
  { talk: [
    { s: 1, t: 'Have you seen the nest on Haripada-babu\'s TV antenna? It\'s right where the two rods meet.' },
    { s: 2, by: 'Haripada-babu', guest: 'babu', t: 'A pair of sparrows keep going up there. Can you see what they\'re carrying?', o: [
      { l: 'One has a bit of straw', r: 'I saw it pick that up near Kamala-di\'s baskets. It took quite a while to choose one.', h: 'SPARROW PICKS STRAW NEAR BAJAR BASKETS', b: 'A sparrow carried straw from near Kamala-di\'s baskets to a nest on a TV antenna yesterday.' },
      { l: 'I saw some cotton', r: 'Ah, that\'s what the white bit is. I can see it from my bedroom window.', h: 'COTTON SEEN IN NEST ON TV ANTENNA', b: 'A bit of white cotton was visible yesterday in a sparrow\'s nest above Haripada-babu\'s brick house.' }] },
    { s: 4, by: 'Nirupama, from the window', t: 'From up here I can see a little tail sticking out of the nest.' }],
    end: 'One sparrow sat on the tip of the antenna while the other stayed in the nest.', grow: '' },
  { talk: [
    { s: 0, t: 'Son, somebody\'s written "Lovely" in the margin of the lane\'s book, beside the bit about the bajar.' },
    { s: 2, by: 'Rini', guest: 'rini', t: 'It\'s in pencil, just beside the part where Kamala-di counts out the change. Have you seen it?', o: [
      { l: 'Yes, in very neat writing', r: 'Even the small letters are all the same height. That\'s hard to do in such a narrow space.', h: 'NEAT WRITING IN THE LANE\'S BOOK', b: 'Readers noticed the word "Lovely" in small, even letters in the margin of the lane\'s book yesterday.' },
      { l: 'Has Kamala-di read it?', r: 'Yes. She asked me to read the whole paragraph aloud to her twice.', h: 'KAMALA-DI HEARS HER PART READ ALOUD', b: 'Rini read a passage from the lane\'s book to Kamala-di yesterday after a reader left a kind word beside it.' }] },
    { s: 3, t: 'I\'m glad someone liked that part, dear. Kamala always counts the coins into my hand one by one.' }],
    end: 'The book lay open on the table with a pencil resting along the fold.', grow: '' },
  { talk: [
    { s: 1, t: 'Haru-da gave me a biscuit with little bits of jeera in it. I could smell the jeera from the packet.' },
    { s: 2, t: 'I\'m trying a different biscuit with the tea today. How do you like your biscuits?', o: [
      { l: 'A little salty', r: 'Then you\'ll like these. I\'ve had three already with my morning tea.', h: 'SALTED JEERA BISCUITS AT TEA STALL', b: 'Haru-da served lightly salted biscuits with whole jeera at his tea stall yesterday.' },
      { l: 'Soft after a dip in tea', r: 'Give this one a good long dip. It\'s quite thick in the middle.', h: 'THICK BISCUITS TRIED WITH MORNING TEA', b: 'Customers at the tea stall tried a thick biscuit yesterday that took a little longer to soften in tea.' }] },
    { s: 4, by: 'Nirupama, from the window', t: 'I like the little holes in those biscuits. They\'re in three straight rows.' }],
    end: 'Haru-da folded the open end of the packet and put a clip on it.', grow: '' },
  { talk: [
    { s: 0, t: 'Son, Nimai says I spoke to him yesterday afternoon. I was fast asleep after lunch.' },
    { s: 1, t: 'I was on the balcony then. Mastermoshai was asking somebody to open a book.', o: [
      { l: 'Did he give a page number?', r: 'Page twelve. He said it quite clearly and then waited a bit.', h: 'PAGE TWELVE CALLED OUT AT NAP TIME', b: 'During his afternoon nap yesterday, Mastermoshai asked someone to turn to page twelve.' },
      { l: 'Did Nimai answer him?', r: 'He said he\'d left his book at home. Then he saw that Mastermoshai\'s eyes were shut.', h: 'NIMAI ANSWERS A SLEEPING NEIGHBOUR', b: 'Nimai spoke to Mastermoshai through an open window yesterday before noticing that he was asleep.' }] },
    { s: 3, t: 'He sometimes takes his nap in the front room, dear. You can hear him quite well from the lane.' }],
    end: 'Mastermoshai wanted to know if he\'d spoken in Bengali or English.', grow: '' },
  { talk: [
    { s: 0, t: 'Son, I tore yesterday\'s paper right through the list of train timings. Both pieces are here.' },
    { s: 3, t: 'I\'ve mashed a little cooked rice for him, dear. What\'s the best way to put the paste on?', o: [
      { l: 'Use the tip of a finger', r: 'Yes, I can spread it quite thin that way. A whole grain would make a lump.', h: 'COOKED RICE USED TO MEND TORN PAPER', b: 'Mashima spread a thin layer of mashed rice along a tear in Mastermoshai\'s newspaper yesterday.' },
      { l: 'Try a small brush', r: 'I\'ve got a clean one in the kitchen. It\'ll do for that narrow edge.', h: 'KITCHEN BRUSH HELPS MEND A TORN PAGE', b: 'Mashima used a small kitchen brush to apply rice paste to a torn newspaper page yesterday.' }] },
    { s: 4, by: 'Nirupama, from the window', t: 'I could see the two pieces on his table. He lined up the numbers first.' }],
    end: 'Once the paste was dry, Mastermoshai could read the time of the last train.', grow: '' },
  { talk: [
    { s: 1, t: 'The queue at the hand pump goes all the way past my gate. I counted eleven buckets from the balcony.' },
    { s: 2, t: 'Rahim-chacha\'s waiting for water too. He left his bag of coriander here with me.' },
    { s: 3, t: 'Dear, who\'s last in the queue? I\'d like to know whose turn comes just before mine.', o: [
      { l: 'Gopal, with the brass pot', r: 'I see him now. I\'d only noticed his postbag behind that big bucket.', h: 'POSTMAN JOINS LONG QUEUE FOR WATER', b: 'Gopal waited with a brass pot yesterday as the queue at the hand pump stretched past Dr. Sen\'s gate.' },
      { l: 'Kamala-di, by the gate', r: 'Oh, she\'s sitting on the step. I\'ll sit beside her till it\'s our turn.', h: 'NEIGHBOURS SHARE A STEP WHILE WAITING', b: 'Kamala-di and Mashima sat together on a doorstep yesterday while waiting in a long queue at the hand pump.' }] }],
    end: 'By the time Mashima filled her bucket, only a few people were left at the pump.', grow: '' },
];

// Mixed Post. {H} and {G} are houses, {A} and {B} are letters.
export const POST = {
  is: ['{Aa} is for {H}.', 'Gopal says {A} is for {H}.'],
  not: ['{Aa} isn\'t for {H}.', 'Gopal says {A} isn\'t for {H}.'],
  or: ['{Aa} is for {H} or for {G}.', '{Aa} is either for {H} or for {G}.'],
  next: ['{Aa} is for a house right next to {H} on the list.', '{Aa} goes one place above or below {H} on the list.'],
  before: ['Gopal delivers {A} before {B}.', '{Aa} is delivered earlier than {B}.'],
  first: ['{Aa} is for the first or the last house on the list.'],
  why: ['The rain made the ink run over the names.', 'Mishti chewed off the parts with the names.', 'Mud splashed over the names when a bus went past.', 'The names were in pencil and rubbed off in Gopal\'s bag.', 'Someone put the post office seals over the names.', 'Gopal spilt tea on the names while sorting the letters.'],
  start: 'Tap a letter, then tap the house it\'s for.',
  wrong: ['All letters are placed. Read the marked clues again.', 'Some letters are in the wrong places. Check the marked clues again.'],
  done: ['Every letter\'s at the right house.', 'You\'ve matched all the letters to the right houses.'],
};

// Tapping a shiuli tree.
export const SHIULI_TAP = ['Shiuli flowers open at night and fall by morning.', 'The fallen flowers are white with little orange stems.', 'You can smell the shiuli from the lane.', 'Mashima picks up the fallen flowers for her prayer plate.'];

// The lunch hour, from one o'clock.
export const LUNCH = {
  kamala: ['is cooking rice on a clay stove outside her hut.', 'is cutting potatoes for aloo posto.', 'has put the dal on to boil.'],
  lady: ['is frying brinjal on a clay stove outside her hut.', 'is chatting with a neighbour as she cleans the fish.', 'has added a green chilli to the fish curry.'],
  mashi: ['is making khichuri in her kitchen.', 'is roasting a papad over the flame.', 'has made tomato chutney for lunch.'],
  shut: ['The bajar closes at one for lunch.', 'The stall is covered with a cloth.', 'The stall opens again at four.'],
};

// The river ghat, from Day 61.
export const GHAT = {
  river: ['The river bends just beyond the ghat.', 'A few leaves float past the steps.', 'There are paddy fields on the other bank.', 'Small fish swim close to the bank.'],
  steps: ['Wide stone steps lead down to the water.', 'The last two steps are under water.', 'Someone\'s left a pair of slippers on the top step.'],
  tree: ['An old banyan tree stands beside the steps.', 'Long roots hang from its branches.', 'There\'s a low brick seat around the trunk.'],
  egret: ['A white egret stands in the shallow water.', 'It takes a few slow steps.', 'It dips its beak into the water and catches a fish.'],
  boat: ['A small wooden boat is tied to a post.', 'An oar rests across the middle seat.', 'The boat\'s name is painted in blue on the side.'],
  majhi: ['Have you finished selling your papers for the day?', 'Keep a paper for me tomorrow, will you?', 'Is there any news about the new bridge?', 'I take the milkman across every morning.', 'Come and sit here for a bit. I\'m waiting for a few more passengers.'],
  nets: ['Fishing nets hang over bamboo poles to dry.', 'Small round floats run along the edge of one net.', 'A patch of green thread covers a hole in the net.'],
  lift: ['Four bamboo poles hold the corners of a large square net.', 'The whole net dips below the water.', 'As the net comes up, a few fish slip towards the middle.'],
  kids: ['We made these boats from yesterday\'s paper.', 'Look, mine\'s got a little flag!', 'Let\'s put both boats in together.', 'Can you see the one that went round the bend?'],
  lamps: ['In the evening, people bring small clay lamps to the ghat.', 'Each lamp sits in a little cup made of leaves.', 'A woman lights a wick and gently sets the cup afloat.'],
  sign: ['The new path beside Nirupama\'s house leads to the river.'],
  far: ['The boat\'s on the other side of the river. It\'ll be back.'],
};
