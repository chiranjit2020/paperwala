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
    end: 'She paints every morning. This morning, she painted you.', grow: 'Gopal is painting an old post box red.' },
  /* ---------- week two: small paintings begin to arrive ---------- */
  { talk: [
    { s: 1, t: 'A post box again, after eleven years of asking. I have posted a letter to myself, to test it.' },
    { s: 2, t: 'They say somebody painted you. Show, show! My hands are clean. Mostly.', o: [
      { l: 'Show him the painting', r: 'Look, in the corner! My stall! But that is my old roof, son.', h: 'PAINTING SHOWS TEA STALL WITH OLD ROOF', b: 'The roof in question blew into the pond many years ago. "She remembers it better than I do," says Haru-da.' },
      { l: 'Not just yet', r: 'A secret! Good. I will tell only the regulars.', h: 'PAPERWALA HAS A SECRET', b: 'By seven o\'clock the entire tea stall knew that there was a secret, and had begun to guess.' }] },
    { s: 4, by: '', t: "Yesterday's front page is on the step, folded into a bird." }],
    end: 'A bird made of yesterday\'s news.', grow: '' },
  { talk: [
    { s: 0, t: 'Rini came first. I taught her nothing. I only stopped talking at the right time.' },
    { s: 3, t: 'I want to send that house something. What do you give a person you have never seen?', o: [
      { l: 'A question', r: 'Good. Questions do not go cold, like rice.', h: 'NEIGHBOUR SENDS LOCKED HOUSE A QUESTION', b: 'The question was: "Do you like tulsi in your tea?" It was put under the door, with a leaf.' },
      { l: 'A tulsi leaf', r: 'One leaf. It says enough, and it weighs nothing.', h: 'ONE LEAF DELIVERED', b: 'Mashima has sent a single tulsi leaf to the locked house. No explanation was given or needed.' }] },
    { s: 4, by: '', t: 'On the step, one small drop of blue paint. It is still shining.' }],
    end: 'Someone came as far as the step.', grow: '' },
  { talk: [
    { s: 3, t: 'An answer! No words, only a painting. My tulsi, my wall, and Mishti being rude.', o: [
      { l: 'Hang it by the door', r: 'Yes. Where people can be jealous.', h: 'TULSI SITS FOR ITS PORTRAIT', b: 'The painting is no bigger than a biscuit. Mashima has shown it to eleven people and one goat.' },
      { l: 'Keep it somewhere safe', r: 'In the rice tin, then. Nobody argues with the rice tin.', h: 'PAINTING KEPT IN RICE TIN', b: 'It is dry, dark and guarded there. Lunch was forty minutes late because of visitors.' }] },
    { s: 1, t: 'Everybody is getting pictures. I am not waiting for one. I only happen to be on the balcony.' },
    { s: 4, by: '', t: 'You can hear a brush being washed. Three taps on the edge of a glass.' }],
    end: 'She answers in pictures.', grow: '' },
  { talk: [
    { s: 0, t: 'One came for me. A classroom. Third bench, by the window. The bench is empty.', o: [
      { l: 'Who used to sit there?', r: 'Someone who drew in my margins. I gave her marks for it. Give me time, the name will come.', h: 'TEACHER SEARCHES FOR A NAME', b: 'Forty years of students, and he is going through them bench by bench. He has reached 1981.' },
      { l: 'You have gone quiet', r: 'I am not quiet. I am taking attendance.', h: 'TEACHER TAKES ATTENDANCE, FROM MEMORY', b: 'He was heard reading out names on his step this morning. Two people passing by said "present".' }] },
    { s: 2, t: 'Mastermoshai has not touched his tea. In twenty years this has not happened. Sit, drink his.', o: tea('Slowly. That is a historical tea.', 'Then I will drink it. It is still a good tea.') },
    { s: 4, by: '', t: 'A calf is looking at the padlock. It looks at you. Neither of you has the key.' }],
    end: 'Third bench, by the window.', grow: '' },
  { talk: [
    { s: 2, t: 'Mine came! My stall, my old roof, and me with hair. Look at that hair!', o: [
      { l: 'It suits you', r: 'It suited everyone. It was that kind of hair.', h: 'TEA STALL OWNER ONCE HAD HAIR', b: 'A small painting has proved it. He has hung it beside the sugar, where customers cannot avoid it.' },
      { l: 'Who is the girl on the bench?', r: 'What girl? Oh. Oh! She always sat there. Two sugars.', h: 'TWO SUGARS: A CLUE', b: 'A girl is sitting on the bench in the painting. Haru-da remembers her order, but not her name.' }] },
    { s: 3, t: 'The boys want their ball back from the pond. Kalu is sitting on it. Nobody is brave enough.' },
    { s: 4, by: '', t: 'The step has been swept in half circles. You can see where she stopped to look at the lane.' }],
    end: 'She used to sit on that bench.', grow: '' },
  { talk: [
    { s: 1, t: 'It came. My own clock, showing ten past six. Mine has been stopped at noon for years.', o: [
      { l: 'What happened at ten past six?', r: 'That is when you ring your bell. She paints when she hears it.', h: 'DOCTOR EXPLAINS TEN PAST SIX', b: 'The clock in the painting shows the minute the paperwala rings his bell. He is asked not to be late.' },
      { l: 'Will you mend the clock?', r: 'I mend people. Clocks have to be willing.', h: 'CLOCK REFUSES TREATMENT', b: 'Dr. Sen listened to it for a full minute and prescribed oil, rest and patience.' }] },
    { s: 0, t: 'I am at 1986. A very noisy year. I had forgotten the twins.' },
    { s: 4, by: '', t: 'It is ten past six. You ring. Upstairs, a chair is pulled to the window.' }],
    end: 'She begins when you arrive.', grow: '' },
  { talk: [
    { s: 0, t: 'Nirupama! Third bench. She drew a crow on my examination paper, and it was the best answer.' },
    { s: 2, t: 'Two weeks! I owe Gopal a rupee and a biscuit. Sit, help me feel better.', o: tea('There. The rupee is already forgotten. Not the biscuit.', 'He also leaves. Everyone leaves. The biscuit too.') },
    { s: 4, by: '', t: 'You know her name now. The door is the same door, but it looks different.', o: [
      { l: 'Say her name, softly', r: 'The brush stops. You count to five. The brush begins again.', h: 'A NAME IS SPOKEN AT THE LOCKED HOUSE', b: 'It was said once, and not loudly. Those who know about such things say once is plenty.' },
      { l: 'Ring the bell twice', act: 'bell', r: 'Two for hello. After a moment, two come back.', h: 'TWO RINGS MEAN HELLO', b: 'The lane has a new custom. Dr. Sen has already used it on three patients and a cow.' }] }],
    end: 'Her name is Nirupama.', grow: 'The boys are folding old newspapers by the pond.' },
  /* ---------- week three: what was behind the post box ---------- */
  { talk: [
    { s: 3, t: 'Mishti was at the bus stop again. She had no ticket and no regrets.', o: [
      { l: 'Where was she going?', r: 'She looked at the timetable for a long time. Then she ate it.', h: 'GOAT EATS BUS TIMETABLE', b: 'Buses are now arriving whenever they like. Regular passengers report no change.' },
      { l: 'I will bring her a map', r: 'Bring two. She will want something to eat on the way.', h: 'GOAT TO RECEIVE MAP', b: 'The paperwala has promised one. Mashima asks that it be printed on something digestible.' }] },
    { s: 0, t: 'The boys made boats out of my newspaper. I read the pond this morning. Good headlines.' },
    { s: 4, by: '', t: 'A saucer on the step, licked clean. There is one white hair in it. Putu has friends everywhere.' }],
    end: 'Even the cat has been invited.', grow: '' },
  { talk: [
    { s: 1, t: 'The ginger is finished in the whole bajar. Three patients came to me with the same cough: "no ginger".' },
    { s: 2, t: 'I have been thinking. She used to laugh, that Nirupama. Then one Sunday, the door was shut.', o: [
      { l: 'What happened that Sunday?', r: 'Nothing happened. That is what is strange. Nothing at all.', h: 'WHAT HAPPENED THAT SUNDAY?', b: 'Residents have been asked to remember a Sunday, eleven years ago, on which nothing took place.' },
      { l: 'Did anyone ask her?', r: 'We thought somebody else had. We each thought so. Hm.', h: 'EVERYBODY THOUGHT SOMEBODY HAD ASKED', b: 'Nobody had. The tea stall was unusually quiet for the rest of the morning.' }] },
    { s: 4, by: '', t: 'A new painting is leaning inside the window. Its face is turned to the wall.' }],
    end: 'One Sunday, the door was shut.', grow: '' },
  { talk: [
    { s: 2, t: 'Gopal took the old post box off its wall. Letters behind it! They fell down the back, years ago.', o: [
      { l: 'How many letters?', r: 'Forty-one. All the same hand, all for this lane. One has my name on it.', h: 'FORTY-ONE LOST LETTERS FOUND', b: 'They had slipped behind the old post box and stayed there for eleven years. Gopal has asked for a chair.' },
      { l: 'How is Gopal?', r: 'He has polished his badge twice. He says every letter goes out, today or tomorrow.', h: 'POSTMAN VOWS TO DELIVER, ELEVEN YEARS LATE', b: '"A letter is a letter," says Gopal. He has polished his badge and borrowed a bigger bag.' }] },
    { s: 3, t: 'Eleven years behind a wall! I have found things behind my cupboard, but never the whole village.' },
    { s: 4, by: '', t: 'There are forty-one stamps on forty-one envelopes. On each one she had drawn a small bird.' }],
    end: 'Forty-one letters, one small bird on each.', grow: 'The carpenter is measuring rope for a swing.' },
  { talk: [
    { s: 0, t: 'Read mine to me, son. My eyes are not good today.', o: [
      { l: 'Read it to him', act: 'read', r: '"An exhibition of my paintings. Sunday, four o\'clock. Please come." Oh, child.', h: '"PLEASE COME," SAID THE LETTERS', b: 'All forty-one were invitations to an exhibition of paintings. The Sunday was eleven years ago.' },
      { l: 'Read it slowly', act: 'read', r: '"Sunday, four o\'clock. Please come. There will be sweets." I would have come. I would have been early.', h: 'FORTY-ONE INVITATIONS, ELEVEN YEARS LATE', b: 'There were going to be paintings, and sweets. Not one invitation had reached its door.' }] },
    { s: 1, t: 'She put out forty-one chairs, and sat there until dark. My father told me that. I never knew why.' },
    { s: 4, by: '', t: 'You stand on the step longer than usual. All these years, she has thought that nobody came.' }],
    end: 'Nobody came, because nobody knew.', grow: '' },
  { talk: [
    { s: 1, t: 'Eleven years late is late. It is not never. I say this to patients about exercise.' },
    { s: 3, t: 'Somebody must tell her. But how do you say a thing like that through a door?', o: [
      { l: 'With her own letter', r: 'Yes. Let her see the stamp, and the dust. Dust does not tell lies.', h: 'LANE AGREES: SHE MUST BE TOLD', b: 'The meeting took place at Mashima\'s gate and lasted four minutes. Everyone spoke at once, and agreed.' },
      { l: 'All of us together', r: 'Forty-one people at one door? She will move to Bombay. No. You go. Quietly.', h: 'PAPERWALA CHOSEN TO CARRY THE NEWS', b: 'He is known to that door, and he does not shout. The vote was forty to nothing. Haru-da was pouring.' }] },
    { s: 4, by: '', t: 'Not today. It needs the right words. The door has waited eleven years. It waits one more morning.' }],
    end: 'Tomorrow, then.', grow: '' },
  { talk: [
    { s: 0, t: 'The school play is tonight. I am a tree. I have been told not to correct the others.' },
    { s: 2, t: 'Today you tell her? Drink something first. No, you are right. Go. Go!', o: tea('Quickly, then. Courage is mostly ginger.', 'Good. I would not have sat either.') },
    { s: 4, by: '', t: 'You have her letter in your bag. The stamp is brown, and the bird is still blue.', o: [
      { l: 'Slip it under the door', r: 'It goes in without a sound. No brush. No footsteps. Only a very long quiet.', h: 'A LETTER COMES HOME', b: 'It took eleven years to travel two hundred steps. The postman has asked for that not to be printed.' },
      { l: 'Write "Nobody knew" on it', act: 'knock', r: 'You knock once, and push it under. Upstairs, something falls and is not picked up.', h: '"NOBODY KNEW"', b: 'Two words were added to an old invitation this morning, and pushed under a door.' }] }],
    end: 'Now she knows.', grow: 'Mastermoshai is emptying a shelf.' },
  { talk: [
    { s: 0, t: 'I have put my old books in a box by the lane. Take one, leave one. No fines. I was never good at fines.' },
    { s: 3, t: 'I cooked for one more person today. I do not know why. My hands decided.' },
    { s: 4, by: '', t: "Yesterday's paper is still on the step. The curtain does not move.", o: [
      { l: 'Sit on the step a while', r: 'You read her the small ads, aloud. At the one about the dog, you think someone breathes out.', h: 'SMALL ADS READ TO A CLOSED DOOR', b: 'The paperwala sat on the step and read aloud. He says the goat news was especially well received.' },
      { l: 'Put the papers side by side', r: 'Straight edges, dry side up. That much you can do.', h: 'TWO PAPERS WAIT ON ONE STEP', b: 'For the first time in weeks, a paper was not taken in. The whole lane is walking softly.' }] }],
    end: 'The lane is holding its breath.', grow: '' },
  /* ---------- week four: four o'clock, please come ---------- */
  { talk: [
    { s: 1, t: 'I looked across last night. Her lamp was on until two. A lamp is a good sign. I am a doctor.' },
    { s: 2, t: 'Both papers are gone from the step. I am not crying, it is the onions. Yes, in the tea.', o: tea('No onions really. Do not tell people.', 'Go and look for yourself! Go!') },
    { s: 4, by: '', t: 'The padlock is hanging open. You look closer. It is rusted open. It was never locked at all.', o: [
      { l: 'Leave it as it is', r: 'It swings a little. All this time, anybody could have pushed.', h: 'THE PADLOCK WAS NEVER LOCKED', b: 'It has been open for eleven years. Nobody had tried it. Several people have gone home to think.' },
      { l: 'Turn it to face the wall', r: 'It was her secret. It can stay one for a little longer.', h: 'PAPERWALA NOTICES SOMETHING, SAYS NOTHING', b: 'Asked what he saw at the locked house, he said, "A door." He was smiling when he said it.' }] }],
    end: 'It was never locked.', grow: '' },
  { talk: [
    { s: 3, t: 'If she cannot go back to that Sunday, then we will bring the Sunday here.', o: [
      { l: 'An exhibition!', r: 'Everyone has one of her paintings now. We need a rope, some pegs and no rain.', h: 'LANE TO HOLD EXHIBITION', b: 'The paintings she sent will be hung along the lane. Mashima is providing the rope. Rain is not invited.' },
      { l: 'Will she come?', r: 'She does not have to. We have to. That was the whole trouble, wasn\'t it?', h: '"THIS TIME, WE WILL COME"', b: 'So said Mashima, and nobody could improve on it. An exhibition will be held along the lane.' }] },
    { s: 0, t: 'I will write the notice. Rini will write it again so that people can read it.' },
    { s: 4, by: '', t: 'A brush is tapping on a glass again. Three taps. You had missed that sound.' }],
    end: 'This time, they will come.', grow: 'Rini is nailing up a notice board.' },
  { talk: [
    { s: 0, t: 'The notice says "Four o\'clock. Please come." I wanted to add a poem. Rini has taken away the pen.' },
    { s: 1, t: 'I have been put in charge of chairs. How many does one need?', o: [
      { l: 'Forty-one', r: 'Of course. Forty-one. I will count them twice.', h: 'FORTY-ONE CHAIRS WANTED', b: 'Dr. Sen is collecting them from every house. Two are stools and one is a bucket. All are welcome.' },
      { l: 'Forty-two', r: 'One more than last time. Yes. In case somebody comes down.', h: 'FORTY-TWO CHAIRS, SAYS DOCTOR', b: 'Forty-one for the lane, and one kept empty near the front. He would not say who it is for.' }] },
    { s: 4, by: '', t: 'The notice has blown on to her step. You leave it there. The wind knows the address.' }],
    end: 'Four o\'clock. Please come.', grow: '' },
  { talk: [
    { s: 2, t: 'Rahim-chacha is giving fruit, Nimai wants to give fish. I said, brother, it is an art exhibition.', o: [
      { l: 'Fish is also art', r: 'That is what he said! With the same face!', h: 'IS FISH ART? BAJAR DIVIDED', b: 'Nimai says yes. Putu the cat strongly supports him. The committee will decide after lunch.' },
      { l: 'What are you giving?', r: 'Tea for forty-one. Free. I have not slept since I said it.', h: 'FREE TEA FOR FORTY-ONE', b: 'Haru-da made the offer in front of witnesses and has been sitting down ever since.' }] },
    { s: 3, t: 'I took the painting out of the rice tin. It smells of rice now. It is better.' },
    { s: 4, by: '', t: 'From inside comes the sound of boxes being moved. Big boxes, one after another.' }],
    end: 'What is in the boxes?', grow: '' },
  { talk: [
    { s: 1, t: 'I ironed the tablecloth, the notice, and Gopal. Tomorrow must go well.' },
    { s: 3, t: 'The rope is up between the lamp post and the bajar. Mishti has been given a talking to.' },
    { s: 4, by: '', t: 'A flat parcel, tied with a strip of red saree. On it, in blue: "For the line, if there is room."', o: [
      { l: 'There is room', r: 'You say it aloud, to the door. You hope it carries up the stairs.', h: '"IF THERE IS ROOM," SHE WROTE. THERE IS.', b: 'A parcel of paintings has come from the locked house. The rope has been made longer by six feet.' },
      { l: 'Carry it with both hands', r: 'You walk the bicycle all the way back. It is the lightest heavy thing you have carried.', h: 'PARCEL CARRIED ON FOOT', b: 'The paperwala was seen walking beside his bicycle, holding a parcel like a sleeping child.' }] }],
    end: 'She has sent something for the line.', grow: 'The paintings are going up along the lane.' },
  { talk: [
    { s: 0, t: 'You are in one of them, son. So am I. She has made us both look as if we know something.' },
    { s: 2, t: 'Four o\'clock today! I have washed the cups. Both sides! Sit, test one.', o: tea('Good? Good. Forty to go.', 'He trusts me. That is worse.') },
    { s: 4, by: '', t: 'Her window looks straight down the lane, to where the paintings are.', o: [
      { l: 'Point down the lane', r: 'You point, and hold up four fingers. The curtain moves, up and down. It is almost a nod.', h: 'EXHIBITION OPENS AT FOUR', b: 'Paintings of this lane, by one who has watched it every morning. Everybody is in them. Please come.' },
      { l: 'Leave a chair on the step', r: 'Dr. Sen\'s forty-second. It faces the right way.', h: 'ONE CHAIR FACES THE OTHER WAY', b: 'Forty-one chairs look at the paintings. One, on a doorstep, looks at the people who came.' }] }],
    job: { v: 2, load: 'banana', t: 'For the exhibition. A guest who is eating does not criticise.', l: 'Take the bananas', no: 'Then I will bring them at four, and stay.', thanks: 'For the guests! Mishti, you are not a guest. Mishti!' },
    end: 'Today, at four.', grow: '' },
  { talk: [
    { s: 1, t: 'They all came. Every chair, and the bucket. My patients stood up for each other. I have never seen it.' },
    { s: 3, t: 'I looked at each painting twice. In all of them the lamp is lit. Did you notice that?', o: [
      { l: 'I noticed', r: 'Of course you did. You are in the lane more than any of us.', h: 'EVERYONE CAME', b: 'Forty-one invitations, eleven years late. Every chair was filled. Kalu the buffalo watched from the pond.' },
      { l: 'Who was the last to leave?', r: 'Mastermoshai. He sat in front of the classroom until it was too dark to see.', h: 'LAST GUEST LEAVES AFTER DARK', b: 'A retired teacher stayed until the lamps were lit. He says the third bench is not empty any more.' }] },
    { s: 4, by: '', t: 'The chair on the step has been moved a little. In chalk, beside it: "I counted. Forty-one."' }],
    end: 'She counted them all.', grow: 'Something is being carried up to the window sill.' },
  { talk: [
    { s: 1, t: 'Listen. No, listen! The clock. It started by itself, at ten past six. I did nothing. I only apologised to it.', o: [
      { l: 'It is a good sign', r: 'In my professional opinion, yes.', h: 'CLOCK STARTS BY ITSELF', b: 'It had stood at noon for years. Dr. Sen takes no credit, and has told everyone so, one at a time.' },
      { l: 'It is two minutes slow', r: 'It has been away. Give it time.', h: 'CLOCK RETURNS, TWO MINUTES SLOW', b: 'After a long rest, the doctor\'s clock is moving again. Visitors are asked not to hurry it.' }] },
    { s: 2, t: 'An order came down from that house. On paper, with a bird. One tea. Two sugars!' },
    { s: 4, by: '', t: 'There are flowers on the upstairs sill, and the shutters are wide open. You can see the ceiling. It is painted like a sky.' }],
    end: 'One tea. Two sugars.', grow: '' },
  { talk: [
    { s: 0, t: 'Thirty rounds. I have marked your attendance. Full marks, and I do not give those.' },
    { s: 3, t: 'You came as the new boy. When did you stop being the new boy? I missed it.' },
    { s: 4, by: 'Nirupama, from the window', t: 'Good morning, paperwala. Forgive my voice. It has been folded away for a long time.', o: [
      { l: 'Good morning, Nirupama-di', act: 'bell', r: 'Same time tomorrow? I have a whole year paid for. I would like to read it properly.', h: '"GOOD MORNING," SAYS THE LOCKED HOUSE', b: 'The words were heard at ten past six. The door is still shut. But nobody calls it the locked house now.' },
      { l: 'You are on the front page', r: 'Then fold it once, not twice. I heard that is how it is done.', h: 'THIRTY ROUNDS, AND A VOICE', b: 'The paperwala has completed thirty mornings. On the last one, somebody at a window said good morning back.' }] }],
    end: 'The door is still shut. It is only a door now.', grow: '' },
];

// Used after the written story runs out, so a morning is never empty.
export const QUIET = [
  { s: 0, t: 'Nothing in the news today. The best kind of news.' },
  { s: 1, t: 'Early today. Or my clock is late. Do not tell me which.' },
  { s: 2, t: 'Tea is ready. It has been ready since four.' },
  { s: 3, t: 'Mishti ate the calendar. As far as she is concerned, it is still Monday.' },
  { s: 4, by: '', t: 'A brush is drying on the window sill.' },
];
// Why the bundle arrived in pieces, on Torn Page mornings.
export const TORN = [
  'Mishti reached the bundle first. She has read most of it.', 'Bhulu wanted the paper. So did Putu.', 'The wind opened the bundle before you did.', 'Two crows had a dispute over the front page.',
  'The calf was only being curious.', 'The string was tight. The paper was not.', 'Bablu wanted to make a boat. He is very sorry.', 'Kalu the buffalo sat down. The bundle was already there.',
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
  // from day 9, one for every second day
  { w: 2, t: 'First in class! I plan to be humble about it, starting tomorrow.' },
  { w: 1, t: 'That bird on the envelopes. I have carried it once a month for years. I never asked. I should have asked.' },
  { w: 0, t: 'Ten past six, exactly. I set my radio by you. The radio disagrees.' },
  { w: 2, t: 'I am a bush in the school play. Mastermoshai is a tree. We have no scenes together.' },
  { w: 1, t: 'Forty-one letters. I was not the postman then. I am the postman now, so they are mine.' },
  { w: 1, t: 'I delivered the last one yesterday. The old man read it at the gate, and held my hand.' },
  { w: 0, t: 'Nobody is talking loudly today. Even my radio is whispering.' },
  { w: 2, t: 'I have written the notice nine times. "Please" is a difficult word to draw.' },
  { w: 0, t: 'I am lending my chair. The one with three legs. It needs a confident person.' },
  { w: 2, t: 'She painted me with a book in my hand. I am going to become that person.' },
  { w: 0, t: 'Two sugars, carried up to that window by Haru himself. He came back walking like a bridegroom.' },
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
export const NIGHT_LOCK = ['There is no lamp to light here. But upstairs, a window is already glowing.', 'A shadow turns a page. It is this morning\'s paper.', 'Something small bleats in its sleep. Upstairs, somebody says "shh".', 'The shadow is folding a blanket. Three folds, very neat.', 'A plate is on the sill, with one pithe left. Someone is saving it.', 'The shadow dips a brush in water. You can hear it touch the glass.', 'She is painting by lamplight. The lamp in the picture is yours.',
  'She is folding a sheet of newspaper. Once, twice. It has wings now.', 'The window is open by the width of a finger. The blue smell of paint comes down.', 'She has a tulsi leaf in a glass. She is looking at it, not painting it.', 'The shadow is sitting very straight, like somebody in a classroom.', 'Two sugars. You can hear the spoon.', 'A chair stands ready at the window, for the morning.', 'She is writing a name in the corner of a painting. It takes her a long time.',
  'Two shadows tonight. One of them has a tail.', 'A row of paintings, all facing the wall. She walks past them slowly.', 'She is humming. She stops, and begins the same line again.', 'She does not know yet. The light looks the same as always.', 'You ride past quietly, with the thing you have to tell her.', 'The brush is not moving tonight. But the lamp is on.', 'The lamp is still on. She has the letter in her lap.',
  'She is carrying the lamp from room to room, looking at things.', 'Three taps on a glass. She is working again.', 'She holds the notice up to the light, and reads it twice.', 'Boxes everywhere. The shadow is on its knees among them.', 'Her window is dark blue. She is looking out at the empty rope.', 'She has not gone to bed. Neither has anybody who was there today.', 'Forty-one small marks on the wall. She touches the last one.', 'Both windows are lit tonight. The house looks awake.', '"Good night, paperwala," says the window. "Mind the goat."'];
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
