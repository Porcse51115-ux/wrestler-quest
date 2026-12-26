/* Wrestler Quest drills content. Built from Dad's Wrestling Training Guide (Age 8)
   and the Stance Training Plan. Edit this file to change sessions and the drill library.

   Step kinds:
     timer      secs
     intervals  work, rest, rounds
     circuit    items [{n, cue}], work, rest, rounds
     reps       count, sets (default 1), sides (true = do each side)
     signal     opens the Signal Caller
     note       just read and tap Done                                        */

const STANCE_POINTS = [
  'Feet a bit wider than shoulders, one foot slightly ahead.',
  'Knees bent, like sitting in a chair.',
  'Hips low, back flat, chest up.',
  'Head up, eyes on your partner\'s belt.',
  'Elbows in, hands out front at chest height, palms open.',
  'Weight on the balls of your feet, heels light.'
];

const CIRCUIT = [
  { n: 'Push-ups', cue: 'Body straight, chest to the floor. Knees are okay.' },
  { n: 'Squats', cue: 'Sit back, knees over toes, chest up.' },
  { n: 'Walking lunges', cue: 'Big step, back knee near the floor.' },
  { n: 'Plank', cue: 'Straight line from head to heels.' },
  { n: 'Wall sit', cue: 'Back on the wall, thighs flat like a chair.' },
  { n: 'Bear crawl', cue: 'Hips low, opposite hand and foot.' },
  { n: 'Burpee-sprawl', cue: 'Squat, kick back, sprawl, jump up.' },
  { n: 'Broad jump', cue: 'Swing your arms, land softly with bent knees.' },
  { n: 'One-foot balance', cue: 'Stand on one foot, eyes forward.' },
  { n: 'Superman hold', cue: 'Lie face down, lift arms and legs.' }
];

const SESSIONS = [
  { id: 'stance10', title: 'Stance 10', min: 10, blurb: 'The weekday stance plan. One cue: Hips down.', steps: [
    { t: 'Warm-up', kind: 'timer', secs: 60, say: 'Jumping jacks or a light jog in place.' },
    { t: 'Stance holds', kind: 'intervals', work: 20, rest: 20, rounds: 3, cue: 'Hips down', say: 'Hold your lowest stance. Use Dad\'s hand as the hip-height target.' },
    { t: 'Motion rounds', kind: 'intervals', work: 30, rest: 30, rounds: 3, cue: 'Hips down', say: 'Shuffle in every direction. No crossed feet.' },
    { t: 'Sprawls', kind: 'reps', count: 5, cue: 'Hips down', say: 'Five sprawls. Reset to your stance after each one.' },
    { t: 'Slow shots', kind: 'reps', count: 5, cue: 'Hips down', say: 'Five slow shots. Reset to your stance after each one.' },
    { t: 'The half', kind: 'reps', count: 5, sides: true, say: 'Set it, run on your toes, settle halfway, take it over slow. Keep it gentle and easy on the head.' },
    { t: 'Freeze game', kind: 'note', say: 'Move around. On "freeze," hold your lowest, best stance. Lowest wins.' }
  ] },

  { id: 'home20', title: 'Home 20', min: 20, blurb: 'The Tuesday and Friday session: stance, signals, one skill, a game.', steps: [
    { t: 'Warm-up', kind: 'timer', secs: 300, say: 'Jog, jumping jacks, high knees, bear crawl, inchworm.' },
    { t: 'Stance and movement', kind: 'timer', secs: 180, cue: 'Sit in the chair', say: 'Stance freeze, shuffle and level changes. Say the six stance points out loud.' },
    { t: 'Signal drill', kind: 'signal' },
    { t: 'One skill', kind: 'timer', secs: 240, say: 'Pick ONE skill his coach has taught: a sprawl, a shot, or a stand-up. Slow and clean first.' },
    { t: 'Game', kind: 'timer', secs: 120, say: 'Tail tag, or a sprawl challenge. How many clean sprawls in 30 seconds?' },
    { t: 'Cool-down', kind: 'timer', secs: 60, say: 'Easy stretch and slow breathing.' }
  ] },

  { id: 'strength', title: 'Strength circuit', min: 20, blurb: 'Bodyweight only. Thursday session on a non-practice day.', steps: [
    { t: 'Bodyweight circuit', kind: 'circuit', items: CIRCUIT, work: 30, rest: 30, rounds: 2, say: '30 seconds of work, 30 seconds of rest. Good form beats fast reps.' },
    { t: 'Conditioning game', kind: 'timer', secs: 300, say: 'Pick one: crab soccer, animal relay, sprawl challenge, jump rope, sumo, or an obstacle course.' }
  ] },

  { id: 'weekendAM', title: 'Weekend endurance', min: 15, blurb: 'Saturday or Sunday morning. Stamina and low stance.', steps: [
    { t: 'Warm-up', kind: 'timer', secs: 120, say: 'Jumping jacks, high knees, light jog.' },
    { t: 'Stance holds', kind: 'intervals', work: 30, rest: 20, rounds: 3, cue: 'Hips down', say: 'Beat last week\'s time.' },
    { t: 'Motion rounds', kind: 'intervals', work: 40, rest: 20, rounds: 4, cue: 'Hips down', say: 'Shuffle in every direction with a pillow or ball under your arm. No crossed feet.' },
    { t: 'Wall sit or squats', kind: 'reps', count: 10, sets: 3, say: '3 sets of 10. Chest up.' },
    { t: 'Mirror game', kind: 'timer', secs: 180, say: 'Dad leads, you copy. One point every round your hips stay low.' }
  ] },

  { id: 'weekendPM', title: 'Weekend technique', min: 15, blurb: 'Saturday or Sunday evening. Repeat what his coach taught.', steps: [
    { t: 'Warm-up', kind: 'timer', secs: 120, say: 'Jumping jacks, high knees, light jog.' },
    { t: 'Sprawls', kind: 'reps', count: 8, sets: 3, cue: 'Hips down', say: '3 sets of 8.' },
    { t: 'Flatten-out drill', kind: 'reps', count: 10, say: 'Dad gently pushes you down. You turn to your belly right away.' },
    { t: 'Slow shots', kind: 'reps', count: 5, sets: 3, say: '3 sets of 5. Slow and clean.' },
    { t: 'The half', kind: 'reps', count: 8, sides: true, say: 'Work the settle-then-squeeze timing. Keep it gentle and easy on the head.' },
    { t: 'Freeze game', kind: 'note', say: 'Move around. On "freeze," hold your lowest, best stance.' }
  ] },

  { id: 'dummy', title: 'Dummy session', min: 15, blurb: 'Grappling dummy. Trains starting fast and bouncing back, not new technique.', steps: [
    { t: 'Warm-up', kind: 'timer', secs: 120, say: 'Jumping jacks, high knees, bear crawl. Soft mat only. Dad stays in the room.' },
    { t: 'Dummy Dash', kind: 'reps', count: 5, cue: 'GO FIRST', say: 'Start 3 big steps back. When Dad says GO, touch the dummy in 3 seconds. Reset and go again.' },
    { t: 'Burst rounds', kind: 'intervals', work: 10, rest: 20, rounds: 4, cue: 'Go first, go big', say: 'All out for 10 seconds on the dummy, using only moves your coach has taught.' },
    { t: 'Pressure clock', kind: 'timer', secs: 30, say: 'Pick one move your coach taught. How many clean reps in 30 seconds? Remember it and beat it next time.' },
    { t: 'Respawn starts', kind: 'reps', count: 5, cue: 'Breathe out, hands up, NEXT', say: 'Start on your knees. At the buzzer, pop up to your stance and go first to the dummy.' },
    { t: 'Cool-down', kind: 'timer', secs: 60, say: 'Easy stretch and slow breathing.' }
  ] },

  { id: 'dummy2', title: 'Dummy session 2', min: 15, blurb: 'A different mix: whistle starts, fake-outs and stand-up races. Starting fast, staying calm.', steps: [
    { t: 'Warm-up', kind: 'timer', secs: 120, say: 'Jumping jacks, high knees, bear crawl. Soft mat only. Dad stays in the room.' },
    { t: 'Egg Launch dash', kind: 'reps', count: 5, cue: 'Whistle, GO', say: 'Dad blows the whistle at a surprise moment. Burst to the dummy and touch it. Faster tap, higher egg.' },
    { t: 'Fake-out listening', kind: 'reps', count: 6, cue: 'Real GO only', say: 'Dad mixes real GOs with trick words like GOAT and NO. Only move on a real GO, then go all the way.' },
    { t: 'Stand-up races', kind: 'reps', count: 6, cue: 'Pop up, go first', say: 'Start sitting, on knees, or belly-down. At GO, pop up and be first to the dummy.' },
    { t: 'Beat the Boss', kind: 'reps', count: 3, cue: 'Fast and clean', say: 'Dad calls a number from 1 to 5. Do that many quick bursts, back to stance each time. Beat the Boss clock.' },
    { t: 'Mantra start', kind: 'reps', count: 3, cue: 'Say it, then go', say: 'Say your mantra out loud, then go first to the dummy before the last word fades.' },
    { t: 'Calm hold', kind: 'timer', secs: 30, say: 'Use a position your coach taught. Hold steady while Dad counts to 10. Slow breaths out. Keep it gentle.' },
    { t: 'Cool-down', kind: 'timer', secs: 60, say: 'Easy stretch and slow breathing.' }
  ] }
];

/* Index = day of week, 0 is Sunday. Based on the weekly plan in the guide. */
const TODAY_PLAN = [
  { day: 'Sunday', title: 'Rest day', note: 'Rest is part of training. Water, sleep, a walk or a bike ride. Your body gets stronger on rest days.', sessions: [] },
  { day: 'Monday', title: 'Team practice day', note: 'Team practice comes first. If he still has energy, a short stance session is a nice extra.', sessions: ['stance10'] },
  { day: 'Tuesday', title: 'Home session', note: 'Stance, signals, one skill, then a game.', sessions: ['home20'] },
  { day: 'Wednesday', title: 'Team practice day', note: 'Team practice comes first. If he still has energy, a short stance session is a nice extra.', sessions: ['stance10'] },
  { day: 'Thursday', title: 'Strength and games', note: 'Bodyweight circuit, then a conditioning game.', sessions: ['strength'] },
  { day: 'Friday', title: 'Home session', note: 'Reaction games, shots and stand-ups. Add a dummy session if he feels good. Two different ones, so it stays fresh.', sessions: ['home20', 'dummy', 'dummy2'] },
  { day: 'Saturday', title: 'Match day or fun day', note: 'Match or tournament today? Run the Match Day loadout. Otherwise a short endurance session, then do something active and fun.', sessions: ['weekendAM'] }
];

/* Signal Caller. From the signal drill in the guide. Check the pairs with his coach or the video. */
const SIGNALS = [
  { sides: true,  call: s => s + ' hand slap',  ans: s => 'Downblock on the ' + s.toLowerCase() + ' side' },
  { sides: false, call: () => 'Two-hand slap',  ans: () => 'Sprawl: hips back and down, chest low' },
  { sides: true,  call: s => s + ' leg up',     ans: s => 'Sweep single on that ' + s.toLowerCase() + ' leg' },
  { sides: false, call: () => 'Partner stands up', ans: () => 'Level change, shoot a double, finish on knees' }
];

const SKILL_CHECKS = [
  'Names all six stance points',
  'Holds his stance for 30 seconds',
  'Level change without bending at the waist',
  'Answers the one-hand slap with the right downblock, left and right',
  'Sprawls on the two-hand slap',
  'Sweeps the single on the leg that goes up',
  'Shoots a double when the partner stands',
  'Does the signal drill in random order without help',
  'Clean forward roll and breakfall',
  'Completes the bodyweight circuit with good form',
  'Tells Dad what he did well and what to work on'
];

/* Each item: [name, how, cue]. */
const LIBRARY = [
  { id: 'stance', name: 'Stance and movement', items: [
    ['Stance freeze', 'Walk around the mat. On "freeze," drop into the perfect stance. Parent checks the six points.', 'Sit in the chair'],
    ['Stance hold', 'Hold the stance without moving. Start at 10 seconds, build to 30.', 'Chest up, hips low'],
    ['Shuffle', 'Move side to side and forward and back in stance, 10 steps each way. Feet never cross or hop together.', 'Step, then drag'],
    ['Mirror', 'Parent moves in stance. He copies direction and speed like a mirror.', 'Stay level with me'],
    ['Level change', 'From stance, bend the knees and drop the hips straight down, not bending forward. Then rise. 10 reps.', 'Elevator, not a bow'],
    ['Penetration step', 'From stance, step the lead knee deep toward a target on the mat. Back foot follows, back stays flat. 5 each side.', 'Step through the door'],
    ['Hand fight tag', 'Face each other in stance and tap wrists or shoulders without being tapped back. 20 seconds a round.', 'Fast hands, stay low']
  ] },
  { id: 'react', name: 'Reaction games', items: [
    ['Ball drop', 'Parent drops a tennis ball from shoulder height. He catches it before the second bounce. Start close, then step back.'],
    ['Color cones', 'Set up 4 colored cones. Parent calls a color. He shuffles to it in stance and touches it.'],
    ['Sprawl on the whistle', 'He jogs around the mat. On the whistle he sprawls, pops up, and jogs again.'],
    ['Red light, green light', 'Move in stance on green. Freeze in stance on red. Sprawl on yellow.'],
    ['Tail tag', 'Each tucks a sock or flag in the back of the waistband. Pull the other\'s without losing yours.'],
    ['Mat slap race', 'Face each other in push-up position. Try to slap the other\'s hand before it moves.'],
    ['Shadow wrestling', 'He moves alone in stance and acts out shots and sprawls to his own commands. 30 seconds.']
  ] },
  { id: 'skills', name: 'Skill reps (coach-taught only)', note: 'Let his coach teach the exact technique. Home time is for repeating what he already learned, slow and cooperative.', items: [
    ['Sprawl', '3 sets of 8. From stance, kick both feet back, drop hips to the mat, chest and hands down, pop back to stance.', 'Hips to the floor, then pop'],
    ['Down block', '3 sets of 5 each side. Partner bends at the waist. He pushes the head or shoulder down and steps away to a stance.', 'Push down, step back'],
    ['Penetration step and shot', '3 sets of 6. Shadow shot at nothing: level change, deep step, trail leg follows, head up.', 'Chest up, drive through'],
    ['Double leg (cooperative)', '3 sets of 4. Partner stands still. He steps in, grabs behind both knees, head to the side, drives forward, finishes on knees.', 'Head up, drive through'],
    ['Single leg (cooperative)', '3 sets of 4 each side. Partner holds one leg up. He cups the heel, brings it to his hip, stands up.', 'Heel to hip, then stand'],
    ['Stand up', '3 sets of 5. From hands and knees, post one hand, step one foot up, rise to stance.', 'Hands up, hips under'],
    ['Sit-out', '3 sets of 5 each side. From hands and knees, post and thread one leg through, turn to face the partner.', 'Slide, turn, face'],
    ['Forward roll and back roll', '5 each way on a soft mat. Tuck chin to chest, round the back, roll over a shoulder.', 'Chin tucked, round like a ball'],
    ['Breakfall practice', '5 each side. From a squat, fall to one side and slap the mat with a flat arm, chin tucked.', 'Slap and tuck'],
    ['Hip heist (shrimp)', '10 each side across the room. Lie on his back, push off both feet, slide his hips away from a line on the mat.', 'Push, shrimp, turn']
  ] },
  { id: 'hand', name: 'Hand fighting and setups', note: 'Win the wrist and arm battle first, then shoot from a good position. Gentle pulls only.', items: [
    ['Wrist control', 'In stance, grab the partner\'s wrist with both hands, pull it across, let go. Switch hands. 20 seconds.', 'Grab, pull, release'],
    ['Snap-down (gentle)', 'Cup the back of the partner\'s head and pull it down toward his chest, then step back in stance. Gentle pulls only.', 'Pull, then step back'],
    ['Clearing a tie', 'When the partner grabs his neck or arm, push the elbow up and out and step away.', 'Elbow up, step out'],
    ['Shot and re-shot', 'Shoot a single or double. Partner sprawls. He gets back to stance and shoots again.', 'Don\'t stop after one try'],
    ['Go-behind', 'When the partner sprawls and his head drops, slide to the side and wrap the waist from behind.', 'Slide to the side, hips behind'],
    ['Hand wrestling game', 'Right hands clasped, right feet touching on the outside. Make the partner step or lose balance without moving your own feet.', 'Push, pull, stay balanced'],
    ['Duck fight', 'Both in a full squat, hands on ankles. Knock the other off balance with shoulders only.', 'Stay low, no hands']
  ] },
  { id: 'bottom', name: 'Bottom and top positions', note: 'Ask his coach first. Some holds are illegal in kids\' divisions, and rules differ by league. Practice only what the coach has taught.', items: [
    ['Base', 'On hands and knees, bottom down, head up, weight off the hands, elbows slightly bent. Hold 20 seconds.', 'Head up, chest up'],
    ['Stand-up', 'From base, step one foot up, post and rise to stance, pulling the partner\'s wrist off his waist. Solo first, then with a partner.', 'Foot up, hand off, face him'],
    ['Switch', 'After a sit-out, hook the partner\'s arm and turn into him to land on top.', 'Sit out, turn in'],
    ['Keep moving', 'Never sit still on the bottom. Stay active and keep working to get out.', 'Always moving'],
    ['Stand-up race', 'From base, use the stand-up his coach taught to get to his feet and into stance before Dad counts to 5. Dad only counts and watches, with no pushing or holding. Solo first. Beat the last time.', 'UP and into stance'],
    ['Belly and back resets', 'Start on his belly or his back on a soft mat. At GO, get to base and up to stance using what his coach taught. Say UP out loud. Dad claps when his hands are up. Ask his coach to show the best ways out first.', 'UP, hands up, stance'],
    ['Top: starting position', 'Kneel beside and slightly behind the partner, one hand on the elbow, one on the belly button.', 'Stay behind his hips'],
    ['Top: tight waist', 'Wrap both arms around the waist and keep the chest on his back.', 'Chest on back'],
    ['Top: return to the mat', 'Keep the partner down when he tries to stand.', 'Hips down']
  ] },
  { id: 'strength', name: 'Bodyweight circuit', note: 'Bodyweight only at this age. No heavy weights and no max lifts.', items: [
    ['Push-ups', 'Body straight, chest to the floor. On knees if needed. Builds chest, arms, shoulders.'],
    ['Squats', 'Sit back, knees over toes, chest up. Builds legs for shots.'],
    ['Walking lunges', 'Big step, back knee near the floor. Builds legs and balance.'],
    ['Plank', 'Straight line from head to heels. Builds core.'],
    ['Wall sit', 'Back on the wall, thighs flat like a chair. Builds leg stamina.'],
    ['Bear crawl', 'Hips low, opposite hand and foot. Builds the whole body.'],
    ['Burpee-sprawl', 'Squat, kick back, sprawl, jump up. Builds sprawl power and stamina.'],
    ['Broad jump', 'Swing arms, land softly with bent knees. Builds explosive legs.'],
    ['Single-leg balance', 'Stand on one foot for 20 seconds, eyes forward. Builds balance.'],
    ['Superman hold', 'Lie face down, lift arms and legs. Builds the back.']
  ] },
  { id: 'bands', name: 'Resistance bands', note: 'Lightest band first. Check the band for nicks, make sure the anchor is solid, keep his face out of the line of the band, never let go while it is stretched, and keep a parent within arm\'s reach. Put bands away after each session. 2 sets of 10 to 12.', items: [
    ['Band pull-apart', 'Hold the band at chest height, arms straight, pull hands apart.', 'Squeeze shoulder blades'],
    ['Row', 'Anchor at chest height, pull handles to ribs, elbows tight.', 'Elbows by the ribs'],
    ['Chest press', 'Anchor behind him at chest height, push handles straight forward.', 'Push, don\'t shrug'],
    ['Band squat', 'Stand on the band, handles at shoulders, sit back and stand.', 'Sit in the chair'],
    ['Lateral band walk', 'Mini loop around the thighs or knees, step sideways in a half squat.', 'Low stance, steady steps'],
    ['Reverse lunge', 'Stand on the band, handles at shoulders, step back and rise.', 'Tall chest, soft knee'],
    ['Band snap-down', 'Anchor high, pull the band down toward his chest, stepping one foot back.', 'Pull, step back'],
    ['Band penetration step', 'Loop band around his waist, parent holds it behind. Level change and step forward against a light pull.', 'Drop, step through'],
    ['Chest pull', 'Elbows tucked, pull the band across the chest to keep the shoulders strong.', 'Slow and smooth']
  ] },
  { id: 'fun', name: 'Conditioning games', items: [
    ['Crab soccer', 'Play on hands and feet, hips up, kick a soft ball into a goal.'],
    ['Animal relay', 'Bear, crab, frog and bunny walks across the room.'],
    ['Sprawl challenge', 'How many clean sprawls in 30 seconds? Then try to beat the score.'],
    ['Jump rope', '20 seconds on, 20 seconds off, 3 rounds. Skipping builds quick feet.'],
    ['Sumo', 'Stand in a small circle and try to nudge a parent out of it by moving, not hitting.'],
    ['Obstacle course', 'Crawl under a chair, hop over a line, sprawl at the end, sprint back.']
  ] },
  { id: 'dummy', name: 'Grappling dummy', note: 'Soft mat only. Dad stays in the room. No lifting the dummy overhead, and only moves his coach has taught. These drills train starting fast and bouncing back, not new technique.', items: [
    ['Dummy Dash', 'Start 3 big steps back. When Dad says GO, touch the dummy within 3 seconds. Reset and repeat 5 times.', 'GO FIRST'],
    ['Burst rounds', 'All out on the dummy for 10 seconds, rest 20 seconds, 4 rounds.', 'Go first, go big'],
    ['Pressure clock', '30 seconds. One coach-taught move, as many clean reps as he can. Beat last time.', 'Clean beats fast'],
    ['Respawn starts', 'Start on his knees. At the buzzer, pop up to stance and go first to the dummy. Run the reset every time something goes wrong.', 'Breathe out, hands up, NEXT'],
    ['Egg Launch dash', 'Dad blows a whistle or says GO at a surprise moment. He bursts to the dummy and touches it as fast as he can. Faster tap, higher egg. Do 5 launches.', 'Whistle, GO'],
    ['Beat the Boss', 'Dad is the Boss and calls a number from 1 to 5. He does that many quick bursts to the dummy, back to stance each time, and tries to beat the Boss clock.', 'Fast and clean'],
    ['Stand-up races', 'Start sitting, on knees, or belly-down on the mat. At GO, pop up and be first to the dummy. Mix up the starts so he never knows which one is next.', 'Pop up, go first'],
    ['Fake-out listening', 'Dad says GO or a trick word like GOAT or NO. He only moves on a real GO. Trains listening and a fast, sure start, with no half-moves.', 'Real GO only'],
    ['Calm hold', 'Using a position his coach has taught, hold steady on the dummy while Dad counts to 10. Slow breaths out. Trains staying calm under pressure. Keep it gentle.', 'Slow breath, stay calm'],
    ['Mantra start', 'He says his mantra out loud, then goes first to the dummy before the last word fades. Words first, then action, just like on the mat.', 'Say it, then go']
  ] },
  { id: 'games', name: 'Stance games', items: [
    ['Freeze', 'He moves around. On "freeze," he holds his lowest, best stance. Lowest wins.'],
    ['Mirror', 'You lead, he copies. A point for every round his hips stay low.'],
    ['Beat the clock', 'Hold low for 20 seconds, then 30, then 40.']
  ] },
  { id: 'words', name: 'Wrestling words', items: [
    ['Stance', 'Ready position: knees bent, hips low, hands out front.'],
    ['Level change', 'Dropping the hips straight down before a shot.'],
    ['Penetration step', 'The deep first step into a shot.'],
    ['Shot', 'A fast attack at the legs.'],
    ['Single leg, double leg', 'Takedowns that grab one leg or both legs.'],
    ['Sprawl', 'Kicking the legs back and dropping the hips to stop a shot.'],
    ['Down block', 'Pushing the opponent\'s head or shoulder down to stop a shot.'],
    ['Hand fight, tie', 'Battle for grips on the wrists, arms or neck before a shot.'],
    ['Referee\'s position', 'Start position on the mat: one on hands and knees, one on top.'],
    ['Base', 'A strong, balanced position on hands and knees.'],
    ['Stand-up', 'Escape by rising to the feet from the bottom.'],
    ['Sit-out', 'Sliding a foot through to sit on the hip from the bottom.'],
    ['Switch', 'Escape that ends with the bottom wrestler on top.'],
    ['Near fall', 'Back held close to the mat, worth points.'],
    ['Pin (fall)', 'Both shoulders on the mat. Ends the match.']
  ] },
  { id: 'score', name: 'Scoring basics', note: 'Youth folkstyle. Takedowns are 3 points in his league.', items: [
    ['Takedown', '3 points. Takes the partner from standing to the mat and gains control.'],
    ['Escape', '1 point. The defensive wrestler gets free and back to neutral.'],
    ['Reversal', '2 points. The defensive wrestler gets out and ends up on top in control.'],
    ['Near fall', '2 or 3 points. The partner\'s back is held near the mat for 2 or 3 seconds.'],
    ['Pin (fall)', 'Match over. Both shoulders held to the mat.']
  ] }
];
