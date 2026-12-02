/* ════════════════════════════════════════════════════════════
   DOODLE BRAIN™ — quiz data + engine
   6 quizzes · 48 questions · 24 devastating results
   ════════════════════════════════════════════════════════════ */

export const QUIZZES = [
  {
    id: 'brain-dead',
    emoji: '🧠',
    title: 'Brain-Dead-o-Meter',
    desc: 'How brain-dead are you, really? Our scientists (Gerald the goldfish) have questions.',
    accent: '#FF4D8D',
    badge: 'most taken!',
    questions: [
      { q: 'You walk into a room and forget why. You…', options: [
        { t: 'Stand there. Become furniture.', r: 3 },
        { t: 'Walk out. Walk back in. Still nothing.', r: 2 },
        { t: 'Pretend you meant to do that. Confidence is key.', r: 1 },
        { t: 'Remember instantly. I am built different.', r: 0 } ] },
      { q: 'Your phone is at 1%. You…', options: [
        { t: 'Watch it die like a tiny funeral.', r: 2 },
        { t: 'Panic-search "how to charge phone without charger"', r: 3 },
        { t: 'Find a cable. I have cables everywhere. I am prepared.', r: 0 },
        { t: 'Use it anyway. It\'s not dead until I say so.', r: 1 } ] },
      { q: 'Someone says "you too" when the waiter says "enjoy your meal." You…', options: [
        { t: 'Replay it in your head at 3 AM for the next 6 years.', r: 3 },
        { t: 'Laugh it off. We\'ve all been there.', r: 0 },
        { t: 'Say "you too" back. Double damage.', r: 2 },
        { t: 'It was a power move. I meant it.', r: 1 } ] },
      { q: 'Pick a superpower:', options: [
        { t: 'Perfect memory. I remember everything. Including this.', r: 0 },
        { t: 'Teleportation. I\'m late to everything.', r: 1 },
        { t: 'Time travel. To fix my mistakes. All of them.', r: 2 },
        { t: 'Invisibility. To avoid small talk.', r: 3 } ] },
      { q: 'You\'ve been staring at the fridge for 5 minutes. It contains…', options: [
        { t: 'Nothing I want. I just like the light.', r: 3 },
        { t: 'Exactly what I came for. Mission accomplished.', r: 0 },
        { t: 'Food I forgot I bought. Archaeology.', r: 1 },
        { t: 'A portal. I\'m not ready to talk about it.', r: 2 } ] },
      { q: 'Your Wi-Fi password is…', options: [
        { t: 'Written on a sticky note. On the router.', r: 2 },
        { t: 'Something I have to reset every single time.', r: 3 },
        { t: 'Memorized. I type it in my sleep.', r: 0 },
        { t: 'Shared with the entire neighborhood. Generosity.', r: 1 } ] },
      { q: 'You rehearse a phone call in your head. The call is…', options: [
        { t: '3 words long. I still rehearsed it.', r: 3 },
        { t: 'Important. I prepared. I nailed it.', r: 0 },
        { t: 'Never happened. I texted instead. Growth.', r: 1 },
        { t: 'A performance. The other person was just an audience.', r: 2 } ] },
      { q: 'Final boss: you\'re explaining something and say "you know, the thing." The thing is…', options: [
        { t: 'The thing. You know the one. Stop asking.', r: 3 },
        { t: 'A real thing with a real name that I know.', r: 0 },
        { t: 'Gone. It left my brain mid-sentence.', r: 2 },
        { t: 'The thing I\'m pointing at aggressively.', r: 1 } ] },
    ],
    results: [
      { emoji: '🤓', title: 'Certified Genius (Allegedly)', roast: 'You answered like a person who reads the terms and conditions. We don\'t trust you, but we respect you. Gerald the goldfish is taking notes. Gerald is impressed. Gerald has a 3-second memory, so this is huge.', bars: [['Brain Cells', 98], ['Chaos', 22], ['Confidence', 95], ['Snack Intake', 40]] },
      { emoji: '🥔', title: 'Potato With Wi-Fi', roast: 'You function. Barely. But you function, and honestly? That\'s inspiring. You\'re the friend who shows up, sits down, and says "so… what are we doing?" You\'re not lost. You\'re just… loading.', bars: [['Brain Cells', 45], ['Chaos', 55], ['Confidence', 60], ['Snack Intake', 80]] },
      { emoji: '🫧', title: 'Smooth Brain Energy', roast: 'Your brain has no wrinkles. It\'s a water balloon in a world of walnuts. You\'re out here vibing, forgetting, and thriving anyway. Science can\'t explain you. Science has stopped trying.', bars: [['Brain Cells', 18], ['Chaos', 78], ['Confidence', 88], ['Snack Intake', 92]] },
      { emoji: '🐠', title: 'Legally A Goldfish', roast: 'Gerald has reviewed your answers and Gerald is… concerned. You have the memory of a snack and the attention span of a TikTok. But look — you finished this quiz. That\'s more than most goldfish can say. Gerald is proud. Gerald forgot why.', bars: [['Brain Cells', 4], ['Chaos', 97], ['Confidence', 99], ['Snack Intake', 100]] },
    ],
  },
  {
    id: 'gremlin',
    emoji: '👹',
    title: 'What Kind Of Gremlin Are You?',
    desc: 'Deep inside you, something small and chaotic lives. Let\'s find out what it eats.',
    accent: '#4D7CFE',
    badge: 'fan favorite',
    questions: [
      { q: 'It\'s 2 AM. You are…', options: [
        { t: 'Asleep. I have a bedtime. I\'m an adult.', r: 0 },
        { t: 'Eating cereal over the sink like a raccoon.', r: 2 },
        { t: 'Reorganizing my entire room. At 2 AM.', r: 1 },
        { t: 'Watching videos about a topic I learned 20 minutes ago.', r: 3 } ] },
      { q: 'Your ideal weekend:', options: [
        { t: 'Nature. Fresh air. I touch grass voluntarily.', r: 0 },
        { t: 'Couch. Blanket. Snacks within arm\'s reach.', r: 2 },
        { t: 'A chaotic adventure I\'ll regret by Monday.', r: 3 },
        { t: 'Disappearing. No one knows where I went. Perfect.', r: 1 } ] },
      { q: 'Someone eats the last slice of pizza. You…', options: [
        { t: 'Say "it\'s fine" and remember it forever.', r: 1 },
        { t: 'Order more. I\'m not a monster.', r: 0 },
        { t: 'Stare at them. The stare does the talking.', r: 3 },
        { t: 'Eat the box. I\'m not proud of it.', r: 2 } ] },
      { q: 'Your room\'s natural state:', options: [
        { t: 'Clean. Everything has a place. I\'m organized.', r: 0 },
        { t: 'A "floordrobe" situation. The floor is my closet.', r: 2 },
        { t: 'Chaos, but I know where everything is. Probably.', r: 3 },
        { t: 'Empty. I live out of a bag. Freedom.', r: 1 } ] },
      { q: 'Pick a snack strategy:', options: [
        { t: 'One bowl. Portioned. Sensible.', r: 0 },
        { t: 'Eat from the bag. The bag is the bowl.', r: 2 },
        { t: 'Graze all day like a cow. No meals, just snacks.', r: 3 },
        { t: 'I forget to eat until I\'m feral.', r: 1 } ] },
      { q: 'Your group chat role:', options: [
        { t: 'The planner. I organize everything.', r: 0 },
        { t: 'The ghost. I read everything. I reply never.', r: 1 },
        { t: 'The meme cannon. I fire at random intervals.', r: 3 },
        { t: 'The chaos agent. I derail every conversation.', r: 2 } ] },
      { q: 'You\'re told to "just relax." You…', options: [
        { t: 'Relax. Easy.', r: 0 },
        { t: 'Relax harder. This is now a competition.', r: 3 },
        { t: 'Become more tense out of spite.', r: 2 },
        { t: 'Leave the room. I\'m relaxed now. Alone.', r: 1 } ] },
      { q: 'Your energy level right now:', options: [
        { t: 'Fully charged. Let\'s go.', r: 0 },
        { t: 'Running on fumes and spite.', r: 3 },
        { t: 'A battery at 1%. I\'m conserving.', r: 2 },
        { t: 'I don\'t know what energy is.', r: 1 } ] },
    ],
    results: [
      { emoji: '😇', title: 'The Harmless Houseplant', roast: 'You\'re not a gremlin. You\'re a well-watered plant with opinions. You thrive on sunlight, snacks, and being left alone. The other gremlins fear you because you\'re… stable. Terrifying.', bars: [['Gremlin', 8], ['Chaos', 15], ['Snacks', 50], ['Cuddles', 95]] },
      { emoji: '👻', title: 'Ghost Gremlin', roast: 'You don\'t enter rooms. You haunt them. You reply in 3-5 business days, attend events as a rumor, and vanish mid-conversation. People don\'t know if you\'re coming. You don\'t either. Iconic.', bars: [['Gremlin', 62], ['Chaos', 48], ['Snacks', 35], ['Cuddles', 20]] },
      { emoji: '🍕', title: 'Snack Gremlin', roast: 'You are powered by snacks and spite. Your love language is "I saved you the last one" (you didn\'t). You\'ve eaten food you found. You\'d eat food you didn\'t find. We\'re not judging. We\'re just… concerned.', bars: [['Gremlin', 84], ['Chaos', 66], ['Snacks', 100], ['Cuddles', 45]] },
      { emoji: '🔥', title: 'Chaos Gremlin', roast: 'You are the reason the group chat has a "what did you do" thread. You reorganize furniture at 2 AM, start hobbies you abandon in 48 hours, and thrive in disorder. The world is your playground. The world is tired.', bars: [['Gremlin', 99], ['Chaos', 100], ['Snacks', 70], ['Cuddles', 30]] },
    ],
  },
  {
    id: 'menace',
    emoji: '😈',
    title: 'Certified Menace Check',
    desc: 'Are you a menace? A mild inconvenience? A walking red flag in a trench coat?',
    accent: '#FFD02F',
    badge: 'new!',
    questions: [
      { q: 'You\'re in a quiet place. You…', options: [
        { t: 'Whisper. I respect the silence.', r: 0 },
        { t: 'Whisper loudly. It\'s a skill issue.', r: 2 },
        { t: 'Play a video with no headphones. Bold.', r: 3 },
        { t: 'Hum. Constantly. It\'s a lifestyle.', r: 1 } ] },
      { q: 'Your texting style:', options: [
        { t: 'Complete sentences. Punctuation. I\'m an adult.', r: 0 },
        { t: 'One word. "k." That\'s it. That\'s the message.', r: 1 },
        { t: '17 messages in a row. Each one shorter.', r: 3 },
        { t: 'Voice notes. 4 minutes long. For "hey."', r: 2 } ] },
      { q: 'Someone is talking. You…', options: [
        { t: 'Listen. Nod. Engage.', r: 0 },
        { t: 'Interrupt with "that reminds me of…"', r: 2 },
        { t: 'Check my phone. I\'m listening. (I\'m not.)', r: 3 },
        { t: 'Wait. Then say something completely unrelated.', r: 1 } ] },
      { q: 'Your driving / walking style:', options: [
        { t: 'I follow the rules. I signal. I\'m a citizen.', r: 0 },
        { t: 'I walk in the middle of the sidewalk. It\'s mine.', r: 3 },
        { t: 'I take up two seats. The bag needs a seat too.', r: 2 },
        { t: 'I\'m slow. Deliberately. In doorways.', r: 1 } ] },
      { q: 'You\'re asked to bring something to the party. You bring…', options: [
        { t: 'Exactly what was asked. I read the list.', r: 0 },
        { t: 'Something better. I upgraded the plan.', r: 2 },
        { t: 'Nothing. I said I would. I lied.', r: 3 },
        { t: 'A story. I arrive with drama.', r: 1 } ] },
      { q: 'Your kitchen habits:', options: [
        { t: 'Clean as I go. The sink is empty. I\'m at peace.', r: 0 },
        { t: 'I leave the pan to "soak." It\'s been 3 days.', r: 3 },
        { t: 'I taste everything with the same spoon.', r: 2 },
        { t: 'I cook. I leave. Someone else cleans. Circle of life.', r: 1 } ] },
      { q: 'Pick a crime (affectionate):', options: [
        { t: 'I commit no crimes. I\'m a good person.', r: 0 },
        { t: 'I steal fries off plates. It\'s a tax.', r: 1 },
        { t: 'I take the last slice and deny everything.', r: 2 },
        { t: 'I\'m the reason there are rules.', r: 3 } ] },
      { q: 'Your apology style:', options: [
        { t: 'Sincere. Direct. I mean it.', r: 0 },
        { t: '"Sorry you feel that way." Classic.', r: 3 },
        { t: 'A meme. The meme is the apology.', r: 2 },
        { t: 'I wait until it\'s funny, then apologize.', r: 1 } ] },
    ],
    results: [
      { emoji: '🌿', title: 'Harmless Houseplant', roast: 'You are so well-behaved it\'s almost suspicious. You signal. You whisper. You clean the pan. Who hurt you? (Nobody. You\'re fine.) The menaces in this quiz respect you and also fear you.', bars: [['Menace', 5], ['Chaos', 12], ['Apologies', 90], ['Fries Stolen', 0]] },
      { emoji: '😐', title: 'Mild Inconvenience', roast: 'You\'re not a menace. You\'re a slow walker in a doorway. A "k." texter. A voice-note sender. You cause small ripples of annoyance wherever you go, and honestly? That\'s a talent.', bars: [['Menace', 38], ['Chaos', 42], ['Apologies', 55], ['Fries Stolen', 30]] },
      { emoji: '🚩', title: 'Walking Red Flag', roast: 'You have 17 unread messages, a pan soaking since Tuesday, and a story for every occasion. You\'re not evil — you\'re just… a lot. People love you. People also need a nap after seeing you.', bars: [['Menace', 72], ['Chaos', 80], ['Apologies', 25], ['Fries Stolen', 75]] },
      { emoji: '😈', title: 'Public Nuisance (Affectionate)', roast: 'You are the reason there are rules. You play videos without headphones, interrupt stories, and deny the pizza crime with a straight face. The world needs you. The world also needs a break from you. Both can be true.', bars: [['Menace', 100], ['Chaos', 95], ['Apologies', 8], ['Fries Stolen', 100]] },
    ],
  },
  {
    id: 'spirit-animal',
    emoji: '🦥',
    title: 'Your Spirit Animal Is Disappointed',
    desc: 'Your spirit animal watched you live your life. It has notes. It has feelings.',
    accent: '#3DDC97',
    badge: 'deep lore',
    questions: [
      { q: 'Your spirit animal sees your sleep schedule. It…', options: [
        { t: 'Nods approvingly. I sleep like a baby.', r: 0 },
        { t: 'Sighs. I sleep when the sun does.', r: 2 },
        { t: 'Files a formal complaint. I sleep at 4 AM.', r: 3 },
        { t: 'Doesn\'t know. I nap in 20-minute bursts.', r: 1 } ] },
      { q: 'Pick a habitat:', options: [
        { t: 'A cozy burrow. Snacks. Blankets. Peace.', r: 1 },
        { t: 'A rooftop. City lights. Main character energy.', r: 2 },
        { t: 'A tree. I climb. I judge from above.', r: 3 },
        { t: 'A garden. I water myself. I bloom.', r: 0 } ] },
      { q: 'Your diet:', options: [
        { t: 'Balanced. I eat vegetables. I\'m a functioning adult.', r: 0 },
        { t: 'Whatever I find. Trash is a buffet.', r: 3 },
        { t: 'Snacks. Only snacks. Meals are a social construct.', r: 2 },
        { t: 'Leaves. I\'m slow. I\'m peaceful. I\'m fine.', r: 1 } ] },
      { q: 'Your social style:', options: [
        { t: 'I flock. I dance. I\'m dramatic about it.', r: 2 },
        { t: 'I\'m a lone wolf. I communicate via vibes.', r: 3 },
        { t: 'I\'m friendly but I need a nap after.', r: 1 },
        { t: 'I coo at people. It works. Don\'t question it.', r: 0 } ] },
      { q: 'Your biggest strength:', options: [
        { t: 'I can sleep anywhere. Anywhere.', r: 1 },
        { t: 'I survive on crumbs and confidence.', r: 3 },
        { t: 'I\'m dramatic and I own it.', r: 2 },
        { t: 'I\'m chill. Nothing bothers me. Nothing.', r: 0 } ] },
      { q: 'Your spirit animal\'s biggest complaint:', options: [
        { t: '"You move too fast. Slow down."', r: 0 },
        { t: '"You don\'t move at all. Ever."', r: 1 },
        { t: '"You\'re too loud. The whole street knows."', r: 2 },
        { t: '"You eat everything. Including the evidence."', r: 3 } ] },
      { q: 'You\'re in a group project. You are…', options: [
        { t: 'The leader. I assign tasks. I delegate.', r: 2 },
        { t: 'The one who does everything at 3 AM.', r: 3 },
        { t: 'The one who shows up and vibes.', r: 1 },
        { t: 'The one who actually does the work.', r: 0 } ] },
      { q: 'Final: your spirit animal says one word. It\'s…', options: [
        { t: '"Icon."', r: 0 },
        { t: '"Tired."', r: 1 },
        { t: '"Loud."', r: 2 },
        { t: '"Hungry."', r: 3 } ] },
    ],
    results: [
      { emoji: '🦩', title: 'Sleepy Sloth', roast: 'Your spirit animal moves at the speed of "eventually" and has never once hurried. It loves you. It also fell asleep during your last big moment. You\'re a vibe. A slow, beautiful vibe.', bars: [['Sleepiness', 98], ['Chaos', 20], ['Drama', 35], ['Snacks', 60]] },
      { emoji: '🦩', title: 'Dramatic Flamingo', roast: 'You stand on one leg in a room full of chairs and somehow make it fashion. Your spirit animal is dramatic, pink, and fully committed to the bit. The bit is "everything is a performance." It\'s working.', bars: [['Sleepiness', 30], ['Chaos', 55], ['Drama', 100], ['Snacks', 45]] },
      { emoji: '🦝', title: 'Unhinged Raccoon', roast: 'Your spirit animal wears a mask, washes its food, and has never once paid for anything. It sees you and sees itself. You two are the same creature in different tax brackets. The trash can is your temple.', bars: [['Sleepiness', 45], ['Chaos', 92], ['Drama', 70], ['Snacks', 100]] },
      { emoji: '🐦', title: 'Confused Pigeon', roast: 'Your spirit animal coos at strangers, pecks at nothing, and has seen things. It\'s you. You\'re a pigeon in a human suit, navigating the city on pure vibes and crumbs. The city respects you. The city fears you.', bars: [['Sleepiness', 60], ['Chaos', 75], ['Drama', 50], ['Snacks', 85]] },
    ],
  },
  {
    id: 'ghosting',
    emoji: '👻',
    title: 'Ghosting Probability',
    desc: 'How likely are you to ghost your own friends? Science wants to know. So do we.',
    accent: '#9B5DE5',
    badge: 'spicy',
    questions: [
      { q: 'A friend texts "hey." You reply…', options: [
        { t: 'Immediately. With a full sentence.', r: 0 },
        { t: 'In 3-5 business days. With "hey."', r: 2 },
        { t: 'Never. I read it. That\'s enough.', r: 3 },
        { t: 'With a voice note. 4 minutes. About nothing.', r: 1 } ] },
      { q: 'You make plans. Then the day arrives. You…', options: [
        { t: 'Show up. On time. I\'m a legend.', r: 0 },
        { t: 'Show up. Late. With a story.', r: 1 },
        { t: 'Cancel with "something came up." Nothing came up.', r: 3 },
        { t: 'Vanish. I\'m a rumor now.', r: 2 } ] },
      { q: 'Your read receipts are…', options: [
        { t: 'On. I\'m transparent. I\'m honest.', r: 0 },
        { t: 'Off. I read in the shadows.', r: 3 },
        { t: 'On. I read instantly and reply never.', r: 2 },
        { t: 'I don\'t know what that is.', r: 1 } ] },
      { q: 'A friend sends a long message. You…', options: [
        { t: 'Read it. Reply thoughtfully. I\'m a good friend.', r: 0 },
        { t: 'Heart-react it. That\'s my reply now.', r: 1 },
        { t: 'Screenshot it and send it to another friend.', r: 3 },
        { t: 'Save it for later. Later never comes.', r: 2 } ] },
      { q: 'You\'re invited to something you don\'t want to attend. You…', options: [
        { t: 'Decline politely. I\'m an adult.', r: 0 },
        { t: 'Say "maybe" and never mention it again.', r: 2 },
        { t: 'Say yes. Then ghost the event.', r: 3 },
        { t: 'Go. Then complain about it for a week.', r: 1 } ] },
      { q: 'Your last message to a friend was…', options: [
        { t: 'Recent. We talk. We\'re close.', r: 0 },
        { t: 'A meme. It was a great meme.', r: 1 },
        { t: 'Weeks ago. We\'re both pretending it\'s fine.', r: 2 },
        { t: 'I don\'t remember. That\'s the problem.', r: 3 } ] },
      { q: 'Someone calls you. You…', options: [
        { t: 'Answer. I like talking to humans.', r: 0 },
        { t: 'Stare at it. Let it ring. Text "what\'s up?"', r: 3 },
        { t: 'Answer. Then regret it immediately.', r: 1 },
        { t: 'Decline. Then feel guilty for 3 days.', r: 2 } ] },
      { q: 'Your friends describe you as…', options: [
        { t: '"Reliable." I show up. I reply. I\'m there.', r: 0 },
        { t: '"Hard to reach." I\'m a mystery.', r: 2 },
        { t: '"A ghost." I haunt the group chat.', r: 3 },
        { t: '"Chaotic but loving." I\'m a lot, but I care.', r: 1 } ] },
    ],
    results: [
      { emoji: '💬', title: 'Never Ghosts (Suspicious)', roast: 'You reply instantly, show up on time, and answer calls. Either you\'re a saint or you\'re planning something. Your friends trust you completely, which means the betrayal, when it comes, will be legendary.', bars: [['Ghosting', 3], ['Reply Speed', 100], ['Reliability', 98], ['Suspicion', 85]] },
      { emoji: '📬', title: 'Replies In 3-5 Business Days', roast: 'You\'re not ghosting. You\'re "processing." Your friends have learned to send messages like letters — with patience and stamps. You care. You just care at your own speed, which is glacial.', bars: [['Ghosting', 42], ['Reply Speed', 45], ['Reliability', 60], ['Suspicion', 30]] },
      { emoji: '👻', title: 'Ghosts With Love', roast: 'You read everything. You reply to nothing. You love your friends deeply and from a distance — like the moon loves the earth. Your group chat has a memorial for your last message. It was a heart react.', bars: [['Ghosting', 78], ['Reply Speed', 15], ['Reliability', 35], ['Suspicion', 55]] },
      { emoji: '🏚️', title: 'Professional Ghost (You Haunt)', roast: 'You don\'t just ghost people. You haunt them. You attend events as a rumor, reply as a legend, and vanish like a plot twist. Your friends don\'t know if you\'re coming. You don\'t either. The group chat keeps a candle lit for you.', bars: [['Ghosting', 100], ['Reply Speed', 2], ['Reliability', 10], ['Suspicion', 90]] },
    ],
  },
  {
    id: 'documentary',
    emoji: '🎬',
    title: 'Your Life: The Documentary',
    desc: 'If your life was a nature documentary, what would it be called? David Attenborough is narrating.',
    accent: '#FF8A3D',
    badge: 'critics\' pick',
    questions: [
      { q: 'Your morning routine:', options: [
        { t: 'I wake up. I function. I\'m a person.', r: 0 },
        { t: 'I hit snooze 7 times. I\'m a legend.', r: 2 },
        { t: 'I wake up at noon. I\'m nocturnal now.', r: 3 },
        { t: 'I wake up early. I\'m suspicious. Who am I?', r: 1 } ] },
      { q: 'Your natural habitat:', options: [
        { t: 'The couch. It has claimed me.', r: 2 },
        { t: 'The kitchen. I forage.', r: 3 },
        { t: 'The great outdoors. I touch grass.', r: 0 },
        { t: 'My bed. I am the bed now.', r: 1 } ] },
      { q: 'Your diet in the wild:', options: [
        { t: 'Balanced meals. I\'m a functioning organism.', r: 0 },
        { t: 'Snacks. I graze. I\'m a cow.', r: 2 },
        { t: 'Whatever\'s in the fridge. Archaeology.', r: 3 },
        { t: 'Coffee. I photosynthesize.', r: 1 } ] },
      { q: 'Your mating dance (social skills):', options: [
        { t: 'I\'m smooth. I\'m charming. I\'m a catch.', r: 0 },
        { t: 'I say "you too" to everything.', r: 2 },
        { t: 'I rehearse conversations in the shower.', r: 3 },
        { t: 'I just… exist. And it works.', r: 1 } ] },
      { q: 'Your biggest predator:', options: [
        { t: 'My alarm clock. It hunts me daily.', r: 2 },
        { t: 'My own thoughts. They never sleep.', r: 3 },
        { t: 'Deadlines. They ambush me.', r: 1 },
        { t: 'I have no predators. I am the apex.', r: 0 } ] },
      { q: 'Your survival strategy:', options: [
        { t: 'I plan. I prepare. I thrive.', r: 0 },
        { t: 'I improvise. I panic. I survive.', r: 3 },
        { t: 'I nap. Napping is a strategy.', r: 1 },
        { t: 'I snack. Snacks are a strategy.', r: 2 } ] },
      { q: 'Your documentary narrator would say:', options: [
        { t: '"And here we see a magnificent specimen."', r: 0 },
        { t: '"It sleeps. It wakes. It snacks. It sleeps."', r: 1 },
        { t: '"Remarkably, it has survived this long."', r: 3 },
        { t: '"Scientists are baffled. Scientists are impressed."', r: 2 } ] },
      { q: 'Final scene of your documentary:', options: [
        { t: 'I achieve my dreams. The end.', r: 0 },
        { t: 'I nap. The credits roll.', r: 1 },
        { t: 'I snack. The credits roll.', r: 2 },
        { t: 'I disappear into the couch. Legend.', r: 3 } ] },
    ],
    results: [
      { emoji: '🌍', title: 'Planet Earth: But Make It Nap', roast: 'David Attenborough whispers: "Here we observe a creature in its natural habitat — horizontal." Your documentary is 90% sleeping, 5% snacking, 5% staring at the ceiling. It\'s a masterpiece. It\'s a classic. It\'s you.', bars: [['Action', 10], ['Naps', 100], ['Snacks', 75], ['Drama', 30]] },
      { emoji: '🍔', title: 'Man vs. Couch', roast: 'The couch won. It was never close. Your documentary follows a hero\'s journey from standing, to sitting, to becoming one with the cushions. Critics called it "relatable." Critics called it "too real."', bars: [['Action', 15], ['Naps', 85], ['Snacks', 90], ['Drama', 40]] },
      { emoji: '🏎️', title: 'Fast & Furious: Grocery Run', roast: 'Your life is a high-speed chase between you and the fridge. You move fast. You snack faster. David Attenborough is breathless. "It approaches the kitchen… at terrifying speed." Family. Food. Family.', bars: [['Action', 95], ['Naps', 20], ['Snacks', 85], ['Drama', 70]] },
      { emoji: '📺', title: 'The Office But It\'s Your Brain', roast: 'Your documentary is a mockumentary about a brain that has meetings with itself, misses its own deadlines, and has a 3 PM slump that lasts until bedtime. It\'s funny. It\'s painful. It\'s critically acclaimed.', bars: [['Action', 50], ['Naps', 60], ['Snacks', 55], ['Drama', 95]] },
    ],
  },
];

/* ── Engine ── */
const overlay = document.getElementById('quizOverlay');
const quizName = document.getElementById('quizName');
const quizCount = document.getElementById('quizCount');
const quizProgressFill = document.getElementById('quizProgressFill');
const quizBody = document.getElementById('quizBody');
const quizQnum = document.getElementById('quizQnum');
const quizQuestion = document.getElementById('quizQuestion');
const quizOptions = document.getElementById('quizOptions');
const quizResult = document.getElementById('quizResult');

let currentQuiz = null;
let currentIndex = 0;
let scores = [0, 0, 0, 0];
let answered = false;

export function openQuiz(quiz) {
  currentQuiz = quiz;
  currentIndex = 0;
  scores = [0, 0, 0, 0];
  quizName.textContent = quiz.title.toUpperCase();
  quizResult.hidden = true;
  quizBody.hidden = false;
  overlay.classList.add('open');
  overlay.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  renderQuestion(true);
}

export function closeQuiz() {
  overlay.classList.remove('open');
  overlay.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function renderQuestion(first = false) {
  const q = currentQuiz.questions[currentIndex];
  answered = false;
  quizCount.textContent = `${currentIndex + 1} / ${currentQuiz.questions.length}`;
  quizProgressFill.style.width = `${(currentIndex / currentQuiz.questions.length) * 100}%`;
  quizQnum.textContent = `QUESTION ${String(currentIndex + 1).padStart(2, '0')}`;
  quizQuestion.textContent = q.q;
  quizOptions.innerHTML = '';
  q.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'quiz-option';
    btn.setAttribute('data-hover', '');
    btn.innerHTML = `<span class="opt-letter">${'ABCD'[i]}</span><span>${opt.t}</span>`;
    btn.addEventListener('click', () => answer(opt.r, btn));
    quizOptions.appendChild(btn);
  });

  if (window.__gsap) {
    const g = window.__gsap;
    if (!first) {
      g.fromTo(quizBody, { x: 60, opacity: 0, rotate: 1 }, { x: 0, opacity: 1, rotate: 0, duration: .5, ease: 'power3.out' });
    }
    g.fromTo(quizQuestion, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: .5, ease: 'power3.out' });
    g.fromTo('.quiz-option', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: .45, stagger: .07, ease: 'back.out(1.7)' });
  }
}

function answer(resultIndex, btn) {
  if (answered) return;
  answered = true;
  scores[resultIndex] += 1;

  if (window.__gsap) {
    const g = window.__gsap;
    g.to(btn, { scale: .96, backgroundColor: '#FFD02F', duration: .12, yoyo: true, repeat: 1 });
    g.to('.quiz-option', { opacity: .35, duration: .25, delay: .15 });
  }

  setTimeout(() => {
    currentIndex += 1;
    if (currentIndex < currentQuiz.questions.length) {
      renderQuestion();
    } else {
      showResult();
    }
  }, 420);
}

function showResult() {
  quizProgressFill.style.width = '100%';
  quizBody.hidden = true;
  quizResult.hidden = false;

  const max = Math.max(...scores);
  const winner = scores.indexOf(max);
  const result = currentQuiz.results[winner];

  document.getElementById('resultEmoji').textContent = result.emoji;
  document.getElementById('resultTitle').textContent = result.title;
  document.getElementById('resultRoast').textContent = result.roast;

  const barsEl = document.getElementById('resultBars');
  barsEl.innerHTML = '';
  const colors = ['#FF4D8D', '#4D7CFE', '#FFD02F', '#3DDC97'];
  result.bars.forEach(([label, val], i) => {
    const row = document.createElement('div');
    row.className = 'result-bar-row';
    row.innerHTML = `<span>${label}</span><div class="result-bar-track"><div class="result-bar-fill" style="background:${colors[i % 4]}"></div></div><span>${val}%</span>`;
    barsEl.appendChild(row);
  });

  if (window.__gsap) {
    const g = window.__gsap;
    g.fromTo(quizResult, { scale: .9, opacity: 0 }, { scale: 1, opacity: 1, duration: .6, ease: 'back.out(1.7)' });
    g.fromTo('#resultEmoji', { scale: 0, rotate: -30 }, { scale: 1, rotate: 0, duration: .7, ease: 'elastic.out(1, .5)', delay: .15 });
    g.fromTo('#resultTitle', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: .5, delay: .25, ease: 'power3.out' });
    g.fromTo('#resultRoast', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: .5, delay: .35, ease: 'power3.out' });
    g.fromTo('.result-bar-fill', { width: 0 }, { width: (i, el) => result.bars[i][1] + '%', duration: 1, stagger: .12, delay: .45, ease: 'power3.out' });
    g.fromTo('.result-actions .btn', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: .4, stagger: .08, delay: .6, ease: 'back.out(2)' });
  }

  if (window.__confetti) window.__confetti(60);
}

export function initQuiz() {
  const grid = document.getElementById('quizGrid');
  QUIZZES.forEach((quiz, i) => {
    const card = document.createElement('article');
    card.className = 'quiz-card';
    card.style.setProperty('--accent', quiz.accent);
    card.setAttribute('data-tilt', '');
    card.setAttribute('data-hover', '');
    card.innerHTML = `
      <span class="quiz-card-badge">${quiz.badge}</span>
      <span class="quiz-card-emoji">${quiz.emoji}</span>
      <h3 class="quiz-card-title">${quiz.title}</h3>
      <p class="quiz-card-desc">${quiz.desc}</p>
      <div class="quiz-card-meta">
        <span>⏱ ${quiz.questions.length} QUESTIONS</span>
        <span>🎭 4 RESULTS</span>
        <span>🧠 0% USEFUL</span>
      </div>
      <button class="quiz-card-btn" data-hover>START THIS NONSENSE →</button>
    `;
    card.addEventListener('click', () => openQuiz(quiz));
    grid.appendChild(card);
  });

  document.getElementById('quizClose').addEventListener('click', closeQuiz);
  overlay.addEventListener('click', (e) => { if (e.target === overlay) closeQuiz(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && overlay.classList.contains('open')) closeQuiz(); });

  document.getElementById('retakeBtn').addEventListener('click', () => openQuiz(currentQuiz));
  document.getElementById('backToLobbyBtn').addEventListener('click', closeQuiz);
  document.getElementById('shareBtn').addEventListener('click', async () => {
    const max = Math.max(...scores);
    const result = currentQuiz.results[scores.indexOf(max)];
    const text = `I took the "${currentQuiz.title}" quiz on DOODLE BRAIN™ and got: ${result.title} ${result.emoji} — ${result.roast}`;
    try {
      await navigator.clipboard.writeText(text);
      if (window.__toast) window.__toast('📋 Your roast is copied. Go devastate someone\'s day.');
    } catch {
      if (window.__toast) window.__toast('📋 Copy failed. Screenshot it. Screenshot everything.');
    }
  });
}
