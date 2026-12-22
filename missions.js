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
  'Commit to the jump'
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
