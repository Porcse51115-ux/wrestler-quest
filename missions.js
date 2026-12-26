/* Wrestler Quest content. Edit these lists to add or change quests.
   type: 'done' = tap "I did it" after doing it in real life
         otherwise the id of a mini game in app.js
   Daily deal: Go First every day + 3 other categories, new picks each day.
   Saturday adds a Boss quest from BOSSES. */

const CATS = {
  go:      { name: 'Go First' },
  pow:     { name: 'Power-Up' },
  brain:   { name: 'Brain Game' },
  reset:   { name: 'Respawn' },
  respect: { name: 'Respect' },
  life:    { name: 'Life Quest' },
  boss:    { name: 'Boss Day' }
};

const MISSIONS = [
  /* GO FIRST: starting, owning space, moving before you feel ready */
  { id: 'go1',  cat: 'go', type: 'done', xp: 15, title: 'Start the round', text: 'At practice, move the second your coach says go. Do it 3 times. Start before your brain has time to argue.' },
  { id: 'go2',  cat: 'go', type: 'whistle', xp: 15, title: 'Egg Launch', text: 'One tap and your egg rockets into space. Tap the instant the screen turns green. The faster you tap, the higher it flies.' },
  { id: 'go3',  cat: 'go', type: 'done', xp: 15, title: 'Own your spot', text: 'At practice, walk to your spot first. Chin up, shoulders back, like it belongs to you.' },
  { id: 'go4',  cat: 'go', type: 'done', xp: 15, title: 'Lead the pack', text: 'Be the first kid to start the warm-up today. Everyone else follows you.' },
  { id: 'go5',  cat: 'go', type: 'done', xp: 20, title: 'Three-second rule', text: 'When you get an idea in a drill, do it before you count to three. One, two, three, GO.' },
  { id: 'go6',  cat: 'go', type: 'done', xp: 20, title: 'Play-fight, go first', text: 'Play-wrestle with Dad for 30 seconds. Gentle and fun. Your only job is to move first.' },
  { id: 'go7',  cat: 'go', type: 'done', xp: 15, title: 'Say it, then do it', text: 'Say GO FIRST out loud, then be the first to do something today. First to answer, first to say hi, anything.' },
  { id: 'go8',  cat: 'go', type: 'done', xp: 15, title: 'Count-in champ', text: 'In a drill, count 3, 2, 1 with your partner. Take off right on go, with no waiting.' },
  { id: 'go9',  cat: 'go', type: 'done', xp: 15, title: 'Hunter eyes', text: 'Before a drill, look your partner in the eyes, smile, and take one big step toward them first.' },
  { id: 'go10', cat: 'go', type: 'done', xp: 20, title: 'First point', text: 'Ask your coach for a drill where the first point matters. Try to score it. Coach or Dad keeps track.' },
  { id: 'go11', cat: 'go', type: 'done', xp: 15, title: 'Speedy start', text: 'Before practice, do 10 fast jumping jacks, then be the first one on the mat.' },
  { id: 'go13', cat: 'go', type: 'done', xp: 20, title: 'Commit to the jump', text: 'A rider on a big ramp does not brake halfway. They commit. At practice, commit to your first move like that, all the way.' },
  { id: 'go14', cat: 'go', type: 'fishing', xp: 20, title: 'Fish fast, go first', text: 'Answer the scenario questions, then hook your catch as fast as you can. Quick hands catch rare fish.' },
  { id: 'go12', cat: 'go', type: 'done', xp: 20, title: 'Pretend crowd', text: 'Imagine a crowd cheering for your first move. Do 3 big starts at practice like the whistle just blew.' },

  /* POWER-UP: calm body, nerves into fuel */
  { id: 'pow1',  cat: 'pow', type: 'powerbar', xp: 15, title: 'Power Bar', text: 'Fill your power bar with 3 slow breaths. Watch the glowing ball.' },
  { id: 'pow2',  cat: 'pow', type: 'done', xp: 10, title: 'Shake it out', text: 'Shake your arms and legs for 20 seconds like a wet puppy. Then freeze like a statue. Ready.' },
  { id: 'pow3',  cat: 'pow', type: 'done', xp: 15, title: 'Butterflies are fuel', text: 'Say it 3 times: "My butterflies are rocket fuel." Then jump up and down 5 times.' },
  { id: 'pow4',  cat: 'pow', type: 'done', xp: 10, title: 'Hero pose', text: 'Stand tall with your hands on your hips for 30 seconds. Chest out, chin up.' },
  { id: 'pow5',  cat: 'pow', type: 'done', xp: 10, title: 'Balloon belly', text: 'Put your hands on your belly. Breathe in so it grows like a balloon. Let it out slowly. Do 5.' },
  { id: 'pow6',  cat: 'pow', type: 'matchday', xp: 25, title: 'Loadout check', text: 'Run your full Match Day Loadout one time. It takes about two minutes.' },
  { id: 'pow7',  cat: 'pow', type: 'done', xp: 10, title: 'Smile switch', text: 'Smile big for 10 seconds, even if you do not feel like it. Notice how your body wakes up.' },
  { id: 'pow8',  cat: 'pow', type: 'done', xp: 10, title: 'Five things', text: 'Look around and name 5 things you can see. It calms a racing brain.' },
  { id: 'pow9',  cat: 'pow', type: 'done', xp: 10, title: 'Water and breathe', text: 'Drink some water and take 3 big breaths before practice or school.' },
  { id: 'pow10', cat: 'pow', type: 'done', xp: 10, title: 'Stomp and roar', text: 'Do 5 big stomps and one quiet roar before practice. Get your power up.' },

  /* BRAIN GAMES: self-talk, visualizing, mantras */
  { id: 'brain1',  cat: 'brain', type: 'mindmovie', xp: 20, title: 'Mind Movie', text: 'Watch a short movie in your mind where you move first and feel awesome.' },
  { id: 'brain2',  cat: 'brain', type: 'mantra', xp: 15, title: 'Mantra Forge', text: 'Pick or make your power words, then say them 3 times.' },
  { id: 'brain3',  cat: 'brain', type: 'thoughtswap', xp: 15, title: 'Thought Swap', text: 'Turn worry thoughts into power thoughts. Pick the one that makes you move.' },
  { id: 'brain4',  cat: 'brain', type: 'done', xp: 10, title: 'Announcer voice', text: 'Be your own announcer. Say your name and three awesome things about you in a big voice.' },
  { id: 'brain5',  cat: 'brain', type: 'done', xp: 10, title: 'Wrestler nickname', text: 'Invent your wrestler nickname and your walkout style. Tell Dad all about it.' },
  { id: 'brain11', cat: 'brain', type: 'fishing', xp: 20, title: 'Lucky Lake', text: 'Answer wrestling scenarios, then cast your line. Better answers catch bigger fish.' },
  { id: 'brain6',  cat: 'brain', type: 'done', xp: 15, title: 'Highlight reel', text: 'Think of your best moment on the mat. Tell Dad every detail.' },
  { id: 'brain7',  cat: 'brain', type: 'done', xp: 20, title: 'Rewind and fix', text: 'Think of a time you waited too long. Now picture doing it again, but you go first. Tell Dad what you see.' },
  { id: 'brain8',  cat: 'brain', type: 'done', xp: 15, title: 'Mantra on the mat', text: 'Say your mantra in your head 3 times during practice today.' },
  { id: 'brain9',  cat: 'brain', type: 'done', xp: 15, title: 'Brave sentence', text: 'Finish this sentence out loud 3 different ways: "Today I am brave enough to..."' },
  { id: 'brain10', cat: 'brain', type: 'done', xp: 10, title: 'Pick a superpower', text: 'Choose a superpower for today: speed, strength, or fearless. Be that all practice.' },

  /* RESPAWN: bouncing back fast */
  { id: 'reset1',  cat: 'reset', type: 'respawn', xp: 15, title: 'Respawn', text: 'Something goes wrong. How fast can you bounce back? Race your own best time.' },
  { id: 'reset2',  cat: 'reset', type: 'done', xp: 15, title: 'Next point', text: 'When something goes wrong at practice, say NEXT in your head and keep going right away.' },
  { id: 'reset3',  cat: 'reset', type: 'done', xp: 20, title: 'Mistakes are XP', text: 'Try something a little scary in practice. If it does not work, you still earn XP for trying.' },
  { id: 'reset4',  cat: 'reset', type: 'done', xp: 20, title: 'Start behind', text: 'Ask your coach or Dad for a game where you start behind, and fight back.' },
  { id: 'reset5',  cat: 'reset', type: 'done', xp: 10, title: 'Shake it off', text: 'After a mistake, shake your hands and say "reset." Then go again.' },
  { id: 'reset6',  cat: 'reset', type: 'done', xp: 15, title: 'Short memory', text: 'Tell Dad about a tough moment and what you did next. What you did next is the important part.' },
  { id: 'reset7',  cat: 'reset', type: 'done', xp: 15, title: 'Wipeout, hop back on', text: 'In your favorite games, a wipeout means you hop right back on. Do that today: if you slip once, go again right away.' },
  { id: 'reset8',  cat: 'reset', type: 'done', xp: 15, title: 'New round', text: 'If a drill goes badly, say "new round!" and treat the next one like a brand new match.' },
  { id: 'reset9',  cat: 'reset', type: 'done', xp: 15, title: 'Count to two', text: 'When something goes wrong, count to 2 and go again. Never stay stuck longer than that.' },
  { id: 'reset10', cat: 'reset', type: 'done', xp: 20, title: 'Retry the flop', text: 'Pick something you messed up this week. Try it again today with a smile.' },

  /* RESPECT: good sport, strong and fair */
  { id: 'respect1',  cat: 'respect', type: 'done', xp: 10, title: 'Handshake hero', text: 'Shake your partner\'s hand before and after a drill and say "good job."' },
  { id: 'respect2',  cat: 'respect', type: 'done', xp: 10, title: 'Thank your coach', text: 'Say thank you to your coach after practice.' },
  { id: 'respect3',  cat: 'respect', type: 'done', xp: 15, title: 'Teammate boost', text: 'Tell a teammate one nice thing about how hard they tried.' },
  { id: 'respect4',  cat: 'respect', type: 'done', xp: 15, title: 'Win humble, lose strong', text: 'Win or lose today, shake hands and say "good match." Head up either way.' },
  { id: 'respect5',  cat: 'respect', type: 'done', xp: 10, title: 'Eyes on coach', text: 'When your coach talks, eyes on coach and body still. Hunters listen.' },
  { id: 'respect6',  cat: 'respect', type: 'done', xp: 10, title: 'Clean-up crew', text: 'Help put away gear or clean up the mat today.' },
  { id: 'respect7',  cat: 'respect', type: 'done', xp: 15, title: 'Loudest cheerer', text: 'Cheer loud for a teammate during their match or drill.' },
  { id: 'respect8',  cat: 'respect', type: 'done', xp: 10, title: 'Ref respect', text: 'Say thank you to the referee after a match, or say thanks to any helper today.' },
  { id: 'respect9',  cat: 'respect', type: 'done', xp: 15, title: 'Welcome wagon', text: 'Say hi to a newer kid and show them where to stand or where things go.' },
  { id: 'respect10', cat: 'respect', type: 'done', xp: 10, title: 'Strong and fair', text: 'Follow every rule today. Strong and fair is the best kind of strong.' },

  /* LIFE QUESTS: same mindset at school, home, with friends */
  { id: 'life1',  cat: 'life', type: 'done', xp: 15, title: 'Hand up first', text: 'At school, raise your hand first one time today.' },
  { id: 'life2',  cat: 'life', type: 'done', xp: 15, title: 'Say hi first', text: 'Say hi first to someone new, or someone you do not talk to much.' },
  { id: 'life3',  cat: 'life', type: 'done', xp: 20, title: 'Hard stuff first', text: 'Do the hardest homework or chore first, before the easy stuff.' },
  { id: 'life4',  cat: 'life', type: 'done', xp: 15, title: 'Speak up', text: 'Ask for something yourself today. A question, a snack, anything. Use a clear voice.' },
  { id: 'life5',  cat: 'life', type: 'done', xp: 15, title: 'Invite them in', text: 'Be the first to ask a friend or sibling to play something.' },
  { id: 'life6',  cat: 'life', type: 'done', xp: 20, title: 'Tiny brave thing', text: 'Do one small thing that makes you nervous. Tell Dad what it was.' },
  { id: 'life7',  cat: 'life', type: 'done', xp: 10, title: 'Finish strong', text: 'Finish a chore or task all the way, even the boring last part.' },
  { id: 'life8',  cat: 'life', type: 'done', xp: 10, title: 'Pick the game', text: 'Choose the game and start it when you play with friends or family.' },
  { id: 'life9',  cat: 'life', type: 'done', xp: 10, title: 'Eyes and voice', text: 'Look someone in the eyes and say "hello" in a strong voice.' },
  { id: 'life10', cat: 'life', type: 'done', xp: 10, title: 'Try something new', text: 'Try something new today: a food, a game, anything.' }
];

/* Saturday Boss quests. One per week, rotating. */
const BOSSES = [
  { id: 'boss1', cat: 'boss', type: 'matchday', xp: 50, title: 'Tournament morning', text: 'Run the whole Match Day Loadout like it is the morning of a real tournament.' },
  { id: 'boss2', cat: 'boss', type: 'done', xp: 50, title: 'Mock tournament', text: 'Dad is the announcer. Walk out, shake hands, then do 3 short, gentle play rounds. Go first every time.' },
  { id: 'boss3', cat: 'boss', type: 'whistle', xp: 40, title: 'Beat Dad\'s egg', text: 'Play Egg Launch, then have Dad try. Highest egg wins bragging rights.' },
  { id: 'boss4', cat: 'boss', type: 'done', xp: 40, title: 'Coach for a day', text: 'Teach Dad your mantra, your breathing, and your loadout like you are the coach.' },
  { id: 'boss5', cat: 'boss', type: 'done', xp: 50, title: 'Warm-up gauntlet', text: 'Do all of these in a row: Power Bar, Mind Movie, then say your mantra 3 times. Check them off with Dad.' }
];

const MANTRAS = [
  'GO FIRST!',
  'Fast feet, big heart',
  'I hunt the match',
  'Attack, smile, repeat',
  'Nerves are rocket fuel',
  'Next point!',
  'I set the speed',
  'Throw first, throw big',
  'Commit to the jump',
  'UP and GO!',
  'Never stay down'
];

/* Thought Swap: w = worry, p = power thought, x = two thoughts that wait or hide */
const SWAPS = [
  { w: 'What if I lose?', p: 'I will play my game and go first.', x: ['Maybe I should wait and see.', 'I hope nobody is watching.'] },
  { w: 'Everyone is watching me.', p: 'They came to see me go. Let\'s show them.', x: ['I will hide until it starts.', 'I hope it is over fast.'] },
  { w: 'He looks tough.', p: 'I am tough too. I move first.', x: ['I will let him start.', 'I will stay back a bit.'] },
  { w: 'I am nervous.', p: 'Nerves mean I care. They are my rocket fuel.', x: ['Nerves mean I will mess up.', 'Maybe I should sit this one out.'] },
  { w: 'I messed up.', p: 'Next point! I go again right now.', x: ['That ruined everything.', 'Now I will be careful and wait.'] },
  { w: 'What if I freeze?', p: 'I move first, so I never freeze.', x: ['I will wait until I feel ready.', 'I will watch and wait.'] },
  { w: 'I am not ready.', p: 'I am ready enough. I learn by doing.', x: ['I need more time to wait.', 'Maybe next time.'] },
  { w: 'I am behind.', p: 'There is still time. I am fighting back.', x: ['It is over.', 'I will stop trying.'] }
];

const RESPAWN_SCENES = [
  'The other kid scored the first point.',
  'You slipped and ended up on the mat.',
  'The ref made a call that went against you.',
  'You tried something and it did not work.',
  'You are behind with one minute left.',
  'You lost the first round.',
  'You bailed off a huge jump.',
  'Your bike flipped on the landing.'
];

/* Mind Movie scripts. gym, practice and rival rotate by day. short is used in Match Day. */
const MOVIES = {
  gym: { title: 'Tournament gym', lines: [
    'Sit comfy. Breathe in slowly. Breathe out even slower.',
    'See the big gym. Bright lights. Lots of mats.',
    'Hear the crowd. It sounds like a big game crowd.',
    'You stand tall and walk to the mat. Chin up.',
    'The whistle blows. You move FIRST, fast and strong.',
    'Feel your legs push. Feel your smile. This is fun.',
    'The match ends. You shake hands. You gave it everything.',
    'Open your eyes. You just did it once already.'
  ] },
  practice: { title: 'Practice room', lines: [
    'Breathe in. Breathe out. Let your shoulders drop.',
    'You are at practice. Your teammates are all around you.',
    'Your coach says, "Go!"',
    'You launch before anyone else, like a rocket.',
    'Every time you hear go, your body says yes.',
    'You smile, because you love this.',
    'Open your eyes. Your body remembers.'
  ] },
  rival: { title: 'Big match', lines: [
    'Breathe in slowly. Out even slower.',
    'You see the kid across from you. He is a little nervous too.',
    'You shake hands and say good luck.',
    'Whistle! You step forward first. You set the speed.',
    'If something goes wrong, you say NEXT and go again.',
    'You keep moving until the buzzer.',
    'Handshake. Win or lose, you are proud of how you tried.',
    'Open your eyes. Ready for the real thing.'
  ] },
  egg: { title: 'Egg launch', lines: [
    'Breathe in slowly. See an egg in your hand.',
    'Your heart is steady. Your arm is loose.',
    'The whistle blows. You throw first, with everything you have.',
    'Watch it climb past the buildings, through the clouds, into space.',
    'That is what your first move feels like. All power, no waiting.',
    'Open your eyes. Throw first, throw big.'
  ] },
  bike: { title: 'Big jump', lines: [
    'Breathe in slowly. Picture a huge dirt ramp.',
    'You roll up. You do not brake. You commit.',
    'You are in the air. It is quiet. It is awesome.',
    'You land. Maybe it wobbles. You ride right through it.',
    'If you wipe out, you hop right back on.',
    'Open your eyes. Commit to the first move.'
  ] },
  short: { title: 'Quick movie', lines: [
    'See yourself walk out tall.',
    'Hear the whistle.',
    'Watch yourself move first.',
    'Feel your smile.'
  ] }
};

/* ---------- Lucky Lake fishing game ---------- */
/* Classes from F (common) to S (legendary). Value is the score for each catch. */
const FISH_CLASSES = [
  { k: 'F', name: 'F class', color: '#aeb6d8', value: 1,  w: 34 },
  { k: 'D', name: 'D class', color: '#7bff4f', value: 2,  w: 26 },
  { k: 'C', name: 'C class', color: '#35c8ff', value: 3,  w: 18 },
  { k: 'B', name: 'B class', color: '#a58bff', value: 5,  w: 12 },
  { k: 'A', name: 'A class', color: '#ff7a1a', value: 8,  w: 7 },
  { k: 'S', name: 'S class', color: '#ffd23f', value: 15, w: 3 }
];
const FISH = [
  { id: 'f1', c: 'F', n: 'Soggy Sock' }, { id: 'f2', c: 'F', n: 'Rusty Can' }, { id: 'f3', c: 'F', n: 'Tangled Weed' },
  { id: 'd1', c: 'D', n: 'Minnow Mike' }, { id: 'd2', c: 'D', n: 'Puddle Perch' }, { id: 'd3', c: 'D', n: 'Silly Sardine' },
  { id: 'c1', c: 'C', n: 'Bluegill Bolt' }, { id: 'c2', c: 'C', n: 'Pixel Pike' }, { id: 'c3', c: 'C', n: 'River Trout' },
  { id: 'b1', c: 'B', n: 'Turbo Tuna' }, { id: 'b2', c: 'B', n: 'Dash Salmon' }, { id: 'b3', c: 'B', n: 'Stud Bass' },
  { id: 'a1', c: 'A', n: 'Comet Carp' }, { id: 'a2', c: 'A', n: 'Golden Egg Fish' }, { id: 'a3', c: 'A', n: 'Ramp Ray' },
  { id: 's1', c: 'S', n: 'Galaxy Whale' }, { id: 's2', c: 'S', n: 'Moon Marlin' }, { id: 's3', c: 'S', n: 'Go-First Shark' },
  { id: 'f4', c: 'F', n: 'Old Boot' }, { id: 'f5', c: 'F', n: 'Bubble Blob' }, { id: 'f6', c: 'F', n: 'Floppy Flip-Flop' },
  { id: 'd4', c: 'D', n: 'Tadpole Tim' }, { id: 'd5', c: 'D', n: 'Pebble Perch' }, { id: 'd6', c: 'D', n: 'Goldie Guppy' },
  { id: 'c4', c: 'C', n: 'Dart Darter' }, { id: 'c5', c: 'C', n: 'Sunny Snapper' }, { id: 'c6', c: 'C', n: 'Jelly Jumper' },
  { id: 'b4', c: 'B', n: 'Thunder Trout' }, { id: 'b5', c: 'B', n: 'Hustle Halibut' }, { id: 'b6', c: 'B', n: 'Blitz Bluefin' },
  { id: 'a4', c: 'A', n: 'Rocket Swordfish' }, { id: 'a5', c: 'A', n: 'Hero Hammerhead' }, { id: 'a6', c: 'A', n: 'Blaze Barracuda' },
  { id: 's4', c: 'S', n: 'Cosmic Kraken' }, { id: 's5', c: 'S', n: 'Sun Serpent' }, { id: 's6', c: 'S', n: 'Champion Dragonfish' }
];
/* Mindset scenarios only. p = the best answer, x = two weaker answers, why = one friendly line. */
const FISH_QS = [
  { q: 'The whistle blows and the other kid is just standing there. What do you do?', p: 'Move first with confidence.', x: ['Wait to see what he does.', 'Look over at your coach.'], why: 'The first mover sets the story of the match.' },
  { q: 'Your tummy feels fluttery before your match.', p: 'Say "nerves mean I care" and take 3 slow breaths.', x: ['Tell yourself you cannot do it.', 'Hold your breath and hope it goes away.'], why: 'Flutters are energy. Slow breaths turn it into power.' },
  { q: 'You get taken down in the first 10 seconds.', p: 'Say NEXT and go right back at it.', x: ['Think about the mistake all match.', 'Look at the crowd to see who saw.'], why: 'NEXT is a reset button. The match is still on.' },
  { q: 'You are warming up and the other kid looks bigger.', p: 'Focus on your own warm-up and your plan.', x: ['Decide it is too hard before you start.', 'Keep staring at how big he is.'], why: 'Your plan is the only thing you control.' },
  { q: 'The other kid says something mean before the match.', p: 'Ignore it, shake hands, and let your wrestling do the talking.', x: ['Say something mean back.', 'Get mad and try to hurt him.'], why: 'Staying calm and respectful makes you stronger.' },
  { q: 'You win your match.', p: 'Shake hands and say "good match."', x: ['Brag to everybody.', 'Ignore the other kid.'], why: 'Winners are good sports too.' },
  { q: 'You lose a close one.', p: 'Shake hands, say "good match," and ask what you learned.', x: ['Throw your headgear.', 'Say the ref was unfair.'], why: 'Every match teaches something. That makes you faster next time.' },
  { q: 'Your match is next and you are waiting by the mat.', p: 'Do your Mind Movie and say your mantra.', x: ['Think of all the ways it could go wrong.', 'Watch the other kids and get nervous.'], why: 'Wait time is prep time.' },
  { q: 'Your coach tells you something to fix between periods.', p: 'Listen, nod, and take one thing back out there.', x: ['Argue about it.', 'Stare at the floor and tune out.'], why: 'One clear thing beats ten worries.' },
  { q: 'You feel frozen at the start.', p: 'Breathe out, hands up, and take one step in.', x: ['Wait for him to come to you.', 'Wait for the ref to help.'], why: 'One step breaks the freeze.' },
  { q: 'It is the third period and you are tired.', p: 'Take one deep breath and say "one more push."', x: ['Slow way down and give up this round.', 'Hope the time runs out.'], why: 'Tired is when the push counts the most.' },
  { q: 'Your teammate just lost and looks sad.', p: 'Say "good try, I am proud of you."', x: ['Explain why he lost.', 'Walk away.'], why: 'Teammates lift each other up.' },
  { q: 'You make a mistake and everybody saw.', p: 'Mistakes happen to everybody. Say NEXT.', x: ['Hang your head.', 'Blame the mat.'], why: 'Everyone on the mat makes mistakes. Resetting fast is the skill.' },
  { q: 'You feel zero energy while warming up.', p: 'Jump, shake it out, and yell "LET\'S GO" to wake up your body.', x: ['Sit and wait to feel ready.', 'Decide it is a bad day.'], why: 'Move first, and the energy follows.' },
  { q: 'The bracket says you face the kid who beat you last time.', p: 'Think "new match, new me" and plan to go first.', x: ['Replay how he beat you.', 'Hope he does not show up.'], why: 'Last time is over. This is a brand new match.' },
  { q: 'The crowd is really loud.', p: 'Turn it into energy. The cheers are for you.', x: ['Let it scare you.', 'Cover your ears and freeze.'], why: 'Big crowds mean big energy to borrow.' },
  { q: 'Dad says, "I am proud of you no matter what."', p: 'Take a breath and wrestle free, with nothing to prove.', x: ['Feel even more pressure.', 'Wrestle scared to lose.'], why: 'Wrestling free is wrestling fast.' },
  { q: 'The ref says, "Shake hands."', p: 'Look him in the eyes and give a firm, friendly shake.', x: ['Skip it.', 'Squeeze way too hard.'], why: 'A good handshake is part of being a champ.' },
  { q: 'You score first!', p: 'Stay hungry and keep moving.', x: ['Relax and coast.', 'Stop to look at the crowd.'], why: 'Points are great. Keep the foot on the gas.' },
  { q: 'You are behind by 2 points.', p: 'Stay calm and keep going first.', x: ['Panic and rush wildly.', 'Give up.'], why: 'Calm and quick beats wild and rushed.' },
  { q: 'At practice you feel your fire. What about at the tournament?', p: 'Bring the same fire. The mat is the mat.', x: ['Save the fire for later.', 'Be careful and quiet.'], why: 'The fire you show at practice is already inside you.' },
  { q: 'You cannot sleep the night before a tournament.', p: 'Do slow breathing and picture your Mind Movie.', x: ['Stay up worrying about every kid.', 'Stay up late on a screen.'], why: 'Calm breathing and a good picture help your body rest.' },
  { q: 'Your practice partner is smaller than you.', p: 'Be a great partner. Go hard but stay safe.', x: ['Show off.', 'Go easy and do nothing.'], why: 'A great partner makes both kids better.' },
  { q: 'A kid falls down hard on the mat.', p: 'Stop, stay calm, and get a coach or the ref.', x: ['Laugh.', 'Keep going like nothing happened.'], why: 'Caring about the other kid is real strength.' },
  { q: 'Your coach asks, "Who wants to go first?"', p: 'Raise your hand and say "ME!"', x: ['Stay quiet in the back.', 'Wait until three kids go.'], why: 'Going first is a habit. Practice it everywhere.' },
  { q: 'Your brain says, "What if I lose?"', p: 'Swap it: "What if I go first and it works?"', x: ['Listen to it louder.', 'Argue with it all match.'], why: 'Swap the worry for a power thought.' },
  { q: 'The ref makes a call you do not like.', p: 'Take a breath, stay respectful, and keep wrestling.', x: ['Yell at the ref.', 'Quit the match.'], why: 'You cannot control calls. You can control you.' },
  { q: 'What makes your egg fly highest in Egg Launch?', p: 'Tap the instant you hear the whistle.', x: ['Wait to see if others tap.', 'Think about it first.'], why: 'Fast start, high egg. Same as on the mat.' },
  { q: 'You have 30 minutes before your next match.', p: 'Rest, stay loose, and think about your plan.', x: ['Worry about the next kid.', 'Think about the last match the whole time.'], why: 'Rest and a clear plan keep you ready.' },
  { q: 'You win and the other kid is crying.', p: 'Shake his hand and say "good match."', x: ['Celebrate right in front of him.', 'Tell him he was easy.'], why: 'Kind winners get the most respect.' },
  { q: 'You want to try your move but are afraid it might fail.', p: 'Try it! Trying beats waiting.', x: ['Wait for the perfect moment.', 'Skip it, just in case.'], why: 'A try that fails teaches you. No try teaches nothing.' },
  { q: 'Your mantra is GO FIRST. When do you say it?', p: 'Before the match and any time I feel stuck.', x: ['Only after I win.', 'Never. It is silly.'], why: 'Power words work best when you use them early and often.' },
  { q: 'A teammate is nervous before his match.', p: 'Say "you got this" and give a fist bump.', x: ['Tell him he looks scared.', 'Ignore him.'], why: 'A good teammate gives away courage.' },
  { q: 'Your heart is pounding before the match.', p: 'That is energy! Breathe slow and use it.', x: ['It means you will lose.', 'Try to make it stop by holding your breath.'], why: 'A pounding heart means your body is getting ready.' },
  { q: 'The kid across from you is on a big winning streak.', p: 'Treat him like anyone else and go first.', x: ['Wait and give him extra respect.', 'Get scared.'], why: 'Respect means a good handshake and a good effort.' },
  { q: 'You went first and it did not work.', p: 'Go first again, and learn as you go.', x: ['Stop going first.', 'Blame the move.'], why: 'Going first only works if you keep going first.' },
  { q: 'You blank on your plan.', p: 'Go back to basics: stance, hands up, move first.', x: ['Freeze until you remember.', 'Look at the stands for help.'], why: 'Simple and fast beats fancy and slow.' },
  { q: 'It is the last match of a long tournament and you are tired.', p: 'Remember why you love it and take it one match at a time.', x: ['Count how many matches are left.', 'Wish it were over.'], why: 'Love for the game is great fuel.' },
  { q: "The whistle is about to blow. What is your plan?", p: "Explode in the first second. Go, go, go!", x: ["Feel out the other kid for a few seconds.", "Wait and see what happens."], why: "The first second is yours if you take it." },
  { q: "Part of you wants to be careful so you do not mess up.", p: "Be bold. A fast try beats a slow wait.", x: ["Stay careful and small.", "Wait until you are totally sure."], why: "Bold starts beat careful waiting." },
  { q: "At practice you explode. At the match your legs feel heavy.", p: "Shake it out, breathe, and say GO FIRST.", x: ["Move slow to save your energy.", "Tell yourself it is not your day."], why: "Shaking and breathing wakes your body up." },
  { q: "Your coach says, \"Be aggressive.\" What does that mean for a good sport?", p: "Be fast, strong, and determined, and always respectful.", x: ["Be rough and mean.", "Be loud and trash talk."], why: "Aggressive means hungry for the first move, not mean." },
  { q: "How do you get more explosive off the whistle?", p: "Pretend the whistle is a starting gun and burst out.", x: ["Wait until you feel ready.", "Think through every step first."], why: "Starting guns do not wait for anyone." },
  { q: "The other kid is slow to get started.", p: "Take the lead right away.", x: ["Give him extra time to be nice.", "Watch him some more."], why: "Respect is a good handshake. After the whistle, go." },
  { q: "You win the first exchange.", p: "Turn it up and keep the pressure on.", x: ["Back off and relax.", "Look at your coach and celebrate."], why: "A good start is a launch pad." },
  { q: "It is getting hard and you want to quit.", p: "Say \"I am determined,\" breathe, and push through the next 10 seconds.", x: ["Slow down and hope it ends.", "Stop trying so hard."], why: "Ten more seconds is all it takes. Then you do ten more." },
  { q: "What does determined mean?", p: "Keep trying even when it is hard.", x: ["Win every time.", "Never get tired."], why: "Determined is about trying again, not winning every time." },
  { q: "Your coach yells, \"Finish it!\"", p: "Keep driving until the ref blows the whistle.", x: ["Stop halfway and look around.", "Ease off once you feel safe."], why: "Finish the job all the way to the whistle." },
  { q: "You knew your moves at practice, but on the mat your mind goes blank.", p: "Breathe out and say one word: GO. Then just move.", x: ["Try to remember every single step.", "Freeze until it comes back."], why: "One word is easier than ten steps. Your body knows more than you think." },
  { q: "Your mind shouts, \"I forgot everything!\"", p: "You did not forget. Your body remembers. Trust it and move.", x: ["Panic and look at your coach.", "Stop and think really hard."], why: "Practice is stored in your body. Moving wakes it up." },
  { q: "Does your practice disappear when you step on the mat?", p: "No. It is stored in your body, and it shows up when you move.", x: ["Yes, it is gone.", "Only the easy parts stay."], why: "Your body remembers more than your brain does in the moment." },
  { q: "Before the match, what helps you remember your plan?", p: "One word or a short mantra: GO FIRST.", x: ["A long list of everything to do.", "Nothing. Just hope."], why: "Short and simple works under pressure." },
  { q: "Your mind is racing right before the whistle.", p: "Slow breath out, feet planted, one word: GO.", x: ["Think faster.", "Keep adding more rules."], why: "Slow breath, simple word." },
  { q: "Your coach yells lots of instructions at once.", p: "Pick one thing and do it.", x: ["Try to do all of it.", "Freeze up."], why: "One clear job beats ten blurry ones." },
  { q: "You are sitting on the mat and the other kid is behind you.", p: "Do not wait. Move right now and fight to get back to your stance.", x: ["Wait to see what he does.", "Stay low and hope he lets go."], why: "The kid who moves first has the edge, even from down there." },
  { q: "You are down and the other kid has control from behind.", p: "Think UP. Start fighting to your feet right away.", x: ["Get ready to be pinned.", "Wait for the ref to restart."], why: "Every second you wait makes it harder. Start the second you are down." },
  { q: "You feel yourself going down toward your stomach.", p: "Keep fighting. Your job is to get back to your stance.", x: ["Relax and let it happen.", "Close your eyes."], why: "Fighting never stops until the whistle." },
  { q: "You end up on your back and it feels scary.", p: "Breathe, stay calm, and fight to get out. Scary is just energy.", x: ["Stop moving.", "Hope the ref ends it fast."], why: "Calm and moving beats frozen." },
  { q: "You are on your stomach and the other kid is on top.", p: "Start fighting right away. The sooner you move, the better.", x: ["Wait until he gets tired.", "Stay still and rest."], why: "Move now, not later." },
  { q: "You keep getting stuck on the bottom.", p: "Make a deal: every time I am down, I fight UP right away.", x: ["Just accept it.", "Wish you were on top."], why: "A deal with yourself turns into a habit." },
  { q: "When you are down, what is your word?", p: "UP!", x: ["Later.", "Maybe."], why: "UP is your reset word. Say it and move." },
  { q: "Your coach taught you a way to get out from the bottom. Now you are down in a match.", p: "Use it right away with all your energy.", x: ["Save it for later.", "Wait until you feel sure."], why: "Practice only helps when you use it. Go right away." },
  { q: "The ref says \"ready\" and you are in the down position.", p: "Be explosive on the whistle. Fast start, fast up.", x: ["Stay slow and wait.", "Wait for him to move first."], why: "Down does not mean slow." },
  { q: "You got out and back to your feet!", p: "Stay in your stance, hands up, and be ready to go.", x: ["Relax and look around.", "Celebrate right away."], why: "Getting up is great. Staying ready is even better." },
  { q: "You got flattened and it feels bad.", p: "Say NEXT. Fight back to your feet and take a breath.", x: ["Stay down and sulk.", "Blame the other kid."], why: "NEXT is a reset button." },
  { q: "From the bottom your brain says, \"He is too strong.\"", p: "Swap it: \"I am fast and I am getting up.\"", x: ["Believe it.", "Stop fighting."], why: "Swap the worry for a power thought." },
  { q: "When you practice getting up from the bottom, how should you do it?", p: "Fast with GO energy, like the whistle just blew.", x: ["Slow and sloppy.", "Skip it."], why: "How you practice is how you show up." },
  { q: "How do you look when you walk to the mat?", p: "Tall, chin up, shoulders back, ready to go.", x: ["Head down and eyes on the floor.", "Slumped and slow."], why: "Tall body, tall mind." },
  { q: "You do not feel confident today.", p: "Act confident anyway. Stand tall and the feeling follows.", x: ["Wait until you feel it.", "Skip your warm-up."], why: "Confidence is something you do first and feel second." },
  { q: "You have won a match before. What does that tell you?", p: "I can do it again.", x: ["It was just luck.", "I will probably lose now."], why: "You have already done it once." },
  { q: "Someone says, \"He is the best in the bracket.\"", p: "Great, a chance to show what I can do.", x: ["Then I have no chance.", "Then I should not try."], why: "Big challenges make big stories." },
  { q: "You feel shy about starting first.", p: "Start first anyway. Courage means doing it while nervous.", x: ["Wait until you are not shy.", "Let the other kid start."], why: "Brave is doing it with butterflies." },
  { q: "Who is your biggest fan?", p: "Me. I can cheer for myself in my head.", x: ["Only the crowd.", "Nobody."], why: "Your own voice is the loudest one." },
  { q: "Which one is a confident thought?", p: "I have practiced, I am ready, and I will go first.", x: ["I hope I do not lose.", "Do not mess up."], why: "Say what you want to do, not what you fear." },
  { q: "You are proud of a move you did in practice.", p: "Say \"I did that. I can do it again.\"", x: ["Say it was an accident.", "Forget about it."], why: "Remembering your wins builds confidence." },
  { q: "It is match day morning.", p: "Warm up, breathe, and keep it fun.", x: ["Worry about every possible mistake.", "Stay quiet and stiff."], why: "A loose body is a fast body." },
  { q: "The match before yours ends in a quick pin.", p: "Stay in your own bubble and breathe.", x: ["Decide you will get pinned too.", "Stare at the other kid's winner."], why: "Your match is your match." },
  { q: "You win the first period but you are tired.", p: "Take a breath and keep going first.", x: ["Slow down to rest.", "Let him come to you."], why: "Tired is when your push counts most." },
  { q: "You lose your first match at a tournament.", p: "Shake it off. The next match is a new start.", x: ["Decide the whole day is ruined.", "Quit and go home."], why: "Every match is brand new." },
  { q: "The ref blows the whistle and you are not sure what to do.", p: "Move first anyway and let your body take over.", x: ["Stand there and think.", "Wait for the other kid."], why: "Moving first clears your head." },
  { q: "Your teammate beats a kid you lost to.", p: "Cheer for him and use it as fuel.", x: ["Feel jealous.", "Say it was luck."], why: "Teammates win together." },
  { q: "A scared feeling shows up at the bracket.", p: "Name it: \"That is energy.\" Then breathe and go.", x: ["Push it down and hold your breath.", "Tell yourself to stop feeling."], why: "Naming a feeling makes it smaller." },
  { q: "At the end of the day, what is the best question to ask yourself?", p: "Did I go first and give it my all?", x: ["Did I win every match?", "Did I look cool?"], why: "Effort and first moves you control. Scores you do not." },
  { q: "Practice feels boring today.", p: "Make it a game. Race the clock or beat your last try.", x: ["Go slow and sloppy.", "Daydream the time away."], why: "Games make practice fast." },
  { q: "Ten seconds left and you are behind.", p: "Explode! Go all out until the whistle.", x: ["Give up. It is too late.", "Slow down and save energy."], why: "The last ten seconds belong to the kid who keeps going." },
  { q: "Your opponent starts faster than you.", p: "Match his speed and go harder.", x: ["Back away from him.", "Wait for him to slow down."], why: "Speed is a decision." },
  { q: "After a loss, what is your next step?", p: "Shake hands, breathe, and get ready for what is next.", x: ["Replay it over and over.", "Be mad at everyone."], why: "Learn, then move on." },
  { q: "A parent shouts instructions from the stands.", p: "Listen to your coach and let the cheers be energy.", x: ["Stop and look at the stands.", "Get mad at them."], why: "Your coach is your guide. The crowd is your energy." }
];
