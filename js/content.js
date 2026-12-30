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
  'She rings a small bell once and listens. The lane is quiet.', 'Nirupama opens one box after another. She\'s looking for a painting.', 'She\'s found it. She holds the painting of a bicycle up to the lamp.', 'She sits facing the painting, brush in hand. She doesn\'t move.', 'She\'s put the old letter beside the painting.', 'You hear her say a name very softly. "Subal."', 'The finished painting is in the window. The man on the bicycle is smiling.'];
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
