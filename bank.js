/* English Path — Placement Test question bank
   Levels: 1=A1, 2=A2, 3=B1, 4=B2, 5=C1, 6=C2
   s = section, l = level, q = question, o = options, a = index of correct option
   p = reading passage, t = listening script (spoken by the iPhone voice, not shown) */

const PLACEMENT_BANK = [
  // ---------- VOCABULARY ----------
  { id: 'v1', s: 'vocab', l: 1, q: "Choose the opposite of 'hot'.", o: ['cold', 'warm', 'big', 'fast'], a: 0 },
  { id: 'v2', s: 'vocab', l: 1, q: 'I drink ___ every morning.', o: ['coffee', 'chair', 'window', 'shoe'], a: 0 },
  { id: 'v3', s: 'vocab', l: 1, q: 'Which word is a colour?', o: ['green', 'table', 'happy', 'run'], a: 0 },
  { id: 'v4', s: 'vocab', l: 2, q: 'The train was late, so I ___ the meeting.', o: ['missed', 'lost', 'forgot', 'left'], a: 0 },
  { id: 'v5', s: 'vocab', l: 2, q: 'My sister is a ___. She works in a hospital.', o: ['nurse', 'pilot', 'farmer', 'chef'], a: 0 },
  { id: 'v6', s: 'vocab', l: 2, q: 'Can you ___ me the salt, please?', o: ['pass', 'take', 'carry', 'hold'], a: 0 },
  { id: 'v7', s: 'vocab', l: 3, q: 'We need to ___ a decision by Friday.', o: ['make', 'do', 'give', 'have'], a: 0 },
  { id: 'v8', s: 'vocab', l: 3, q: "Choose the closest meaning: 'reliable'", o: ['dependable', 'expensive', 'careless', 'temporary'], a: 0 },
  { id: 'v9', s: 'vocab', l: 3, q: 'She was ___ to hear that she had passed the exam.', o: ['relieved', 'relaxed', 'related', 'reliant'], a: 0 },
  { id: 'v10', s: 'vocab', l: 4, q: 'The new policy will ___ effect next month.', o: ['take', 'make', 'give', 'have'], a: 0 },
  { id: 'v11', s: 'vocab', l: 4, q: "Choose the closest meaning: 'reluctant'", o: ['unwilling', 'eager', 'confused', 'grateful'], a: 0 },
  { id: 'v12', s: 'vocab', l: 4, q: 'The engineer tried to ___ the cause of the fault.', o: ['identify', 'identical', 'identity', 'identically'], a: 0 },
  { id: 'v13', s: 'vocab', l: 5, q: 'The results were ___ with our earlier predictions.', o: ['consistent', 'persistent', 'insistent', 'resistant'], a: 0 },
  { id: 'v14', s: 'vocab', l: 5, q: "Choose the closest meaning: 'meticulous'", o: ['extremely careful and precise', 'slightly nervous', 'very generous', 'quick and careless'], a: 0 },
  { id: 'v15', s: 'vocab', l: 5, q: 'The company decided to ___ the project due to a lack of funding.', o: ['shelve', 'shelter', 'shell', 'shield'], a: 0 },
  { id: 'v16', s: 'vocab', l: 6, q: "Choose the closest meaning: 'ubiquitous'", o: ['found everywhere', 'extremely rare', 'easily broken', 'openly hostile'], a: 0 },
  { id: 'v17', s: 'vocab', l: 6, q: 'Her argument was so ___ that nobody could find a flaw in it.', o: ['cogent', 'tenuous', 'spurious', 'flimsy'], a: 0 },
  { id: 'v18', s: 'vocab', l: 6, q: "The minister's reply was seen as a ___ attempt to avoid the question.", o: ['thinly veiled', 'thickly veiled', 'thinly covered', 'lightly hidden'], a: 0 },

  // ---------- GRAMMAR ----------
  { id: 'g1', s: 'grammar', l: 1, q: 'She ___ a teacher.', o: ['is', 'are', 'am', 'be'], a: 0 },
  { id: 'g2', s: 'grammar', l: 1, q: 'I ___ to work every day.', o: ['go', 'goes', 'going', 'gone'], a: 0 },
  { id: 'g3', s: 'grammar', l: 1, q: 'There ___ two cats in the garden.', o: ['are', 'is', 'am', 'be'], a: 0 },
  { id: 'g4', s: 'grammar', l: 2, q: 'I ___ TV when the phone rang.', o: ['was watching', 'watched', 'am watching', 'watch'], a: 0 },
  { id: 'g5', s: 'grammar', l: 2, q: 'She is ___ than her brother.', o: ['taller', 'more tall', 'tallest', 'the taller'], a: 0 },
  { id: 'g6', s: 'grammar', l: 2, q: 'Have you ever ___ to Japan?', o: ['been', 'went', 'go', 'being'], a: 0 },
  { id: 'g7', s: 'grammar', l: 3, q: 'If it rains tomorrow, we ___ at home.', o: ['will stay', 'would stay', 'stayed', 'had stayed'], a: 0 },
  { id: 'g8', s: 'grammar', l: 3, q: 'This bridge ___ in 1990.', o: ['was built', 'built', 'has built', 'is building'], a: 0 },
  { id: 'g9', s: 'grammar', l: 3, q: "I'm used to ___ up early.", o: ['getting', 'get', 'got', 'have got'], a: 0 },
  { id: 'g10', s: 'grammar', l: 4, q: 'If I ___ about the problem earlier, I would have fixed it.', o: ['had known', 'knew', 'have known', 'would know'], a: 0 },
  { id: 'g11', s: 'grammar', l: 4, q: 'The report ___ by the time the manager arrives.', o: ['will have been finished', 'will finish', 'has finished', 'is finishing'], a: 0 },
  { id: 'g12', s: 'grammar', l: 4, q: 'Not only ___ late, but he also forgot the documents.', o: ['did he arrive', 'he arrived', 'he did arrive', 'arrived he'], a: 0 },
  { id: 'g13', s: 'grammar', l: 5, q: '___ the bad weather, the event went ahead as planned.', o: ['Notwithstanding', 'Although', 'Despite of', 'However'], a: 0 },
  { id: 'g14', s: 'grammar', l: 5, q: 'Had they checked the wiring, the fire ___.', o: ['might have been prevented', 'might be prevented', 'might prevent', 'had been prevented'], a: 0 },
  { id: 'g15', s: 'grammar', l: 5, q: "It's high time we ___ the old equipment.", o: ['replaced', 'replace', 'will replace', 'have replaced'], a: 0 },
  { id: 'g16', s: 'grammar', l: 6, q: 'Little ___ that the decision would change his life.', o: ['did he realise', 'he realised', 'he did realise', 'realised he'], a: 0 },
  { id: 'g17', s: 'grammar', l: 6, q: '___ the demand that the factory ran 24 hours a day.', o: ['Such was', 'So was', 'Such were', 'So much was'], a: 0 },
  { id: 'g18', s: 'grammar', l: 6, q: 'She would sooner resign than ___ to their demands.', o: ['give in', 'giving in', 'to give in', 'gave in'], a: 0 },

  // ---------- READING ----------
  { id: 'r1', s: 'reading', l: 1, p: 'Tom gets up at 7 o\'clock. He eats bread and drinks milk. Then he goes to work by bus.', q: 'How does Tom go to work?', o: ['By bus', 'By car', 'On foot', 'By train'], a: 0 },
  { id: 'r2', s: 'reading', l: 1, p: 'Anna has a small dog. Its name is Max. Max is brown and white. Anna walks Max every evening.', q: 'When does Anna walk her dog?', o: ['Every evening', 'Every morning', 'At lunchtime', 'Only on Sundays'], a: 0 },
  { id: 'r3', s: 'reading', l: 2, p: 'The shop is open from 9 a.m. to 6 p.m., Monday to Saturday. On Sunday it opens at 10 a.m. and closes at 4 p.m.', q: 'What time does the shop close on Sunday?', o: ['4 p.m.', '6 p.m.', '10 a.m.', 'It is closed on Sunday.'], a: 0 },
  { id: 'r4', s: 'reading', l: 2, p: "Dear Ben, I'm sorry I can't come to your party on Saturday. My parents are visiting and I have to meet them at the airport. Have a great time! — Lisa", q: "Why can't Lisa go to the party?", o: ['She has to meet her parents.', 'She is ill.', 'She has to work.', "She doesn't like parties."], a: 0 },
  { id: 'r5', s: 'reading', l: 3, p: 'Notice: The lift in Building B will be out of service from Monday to Wednesday for routine maintenance. Staff who need step-free access should use the lift in Building C, which is connected to Building B on the second floor.', q: 'What should a staff member who cannot use stairs do?', o: ['Use the lift in Building C.', 'Use the stairs in Building B.', 'Work from home on those days.', 'Ask for the lift to be repaired.'], a: 0 },
  { id: 'r6', s: 'reading', l: 3, p: 'Many people believe that drinking coffee makes you dehydrated. However, recent studies suggest that moderate amounts of coffee provide almost as much water to the body as plain water does.', q: 'What do recent studies suggest?', o: ['Moderate coffee drinking does not cause dehydration.', 'Coffee is better for you than water.', 'People should stop drinking coffee.', 'Coffee contains no water.'], a: 0 },
  { id: 'r7', s: 'reading', l: 4, p: 'Although remote working has given employees greater flexibility, some managers argue that it has weakened team communication. Others counter that the problem lies not in remote work itself, but in the lack of clear processes for sharing information.', q: 'According to the second group, what is the real cause of poor communication?', o: ['Unclear processes for sharing information', 'Remote working itself', 'Too much flexibility', 'Weak managers'], a: 0 },
  { id: 'r8', s: 'reading', l: 4, p: 'Predictive maintenance uses sensor data to estimate when a machine is likely to fail. Rather than replacing parts on a fixed schedule, technicians intervene only when the data indicates a rising risk, which can reduce both downtime and unnecessary costs.', q: 'What is the main advantage described in the text?', o: ['Parts are replaced only when needed.', 'Machines never fail.', 'Parts are replaced more often.', 'No technicians are required.'], a: 0 },
  { id: 'r9', s: 'reading', l: 5, p: "The author's tone throughout the essay is one of guarded optimism: while she acknowledges the considerable obstacles facing renewable energy adoption, she maintains that none of them is insurmountable, provided that policy keeps pace with technology.", q: "Which best describes the author's view?", o: ['Cautiously positive, with conditions', 'Completely pessimistic', 'Enthusiastic without any doubts', 'Neutral and uninterested'], a: 0 },
  { id: 'r10', s: 'reading', l: 5, p: 'Critics of the scheme were quick to point out that its headline figures masked a less flattering reality: once inflation was taken into account, the supposed increase in funding amounted to a modest cut in real terms.', q: 'What does the text imply about the funding?', o: ['In real terms, it actually decreased.', 'It increased significantly.', 'It stayed exactly the same.', 'The critics invented the figures.'], a: 0 },
  { id: 'r11', s: 'reading', l: 6, p: "To dismiss the novel as mere escapism is to overlook the subtlety with which it interrogates the very desire to escape; its fantastical settings serve less as a refuge than as a mirror held up to the reader's own evasions.", q: "What is the writer's main point?", o: ['The novel questions escapism rather than simply offering it.', 'The novel is pure escapism.', 'The novel has no fantastical settings.', 'Readers should avoid the novel.'], a: 0 },
  { id: 'r12', s: 'reading', l: 6, p: "The committee's findings, though couched in the measured language customary for such reports, amounted to a scathing indictment of the board's oversight.", q: 'What does the sentence suggest about the report?', o: ['Its calm wording contained very strong criticism.', 'It praised the board.', 'It used aggressive language.', 'It reached no conclusion.'], a: 0 },

  // ---------- LISTENING ----------
  { id: 'l1', s: 'listening', l: 1, t: 'Hello, my name is Sara. I am from Canada. I am twenty-five years old.', q: 'Where is Sara from?', o: ['Canada', 'China', 'Spain', 'Australia'], a: 0 },
  { id: 'l2', s: 'listening', l: 1, t: 'The meeting is at three o\'clock in room ten.', q: 'What time is the meeting?', o: ["Three o'clock", "Ten o'clock", "Two o'clock", "Twelve o'clock"], a: 0 },
  { id: 'l3', s: 'listening', l: 2, t: 'Excuse me, how do I get to the station? ... Go straight on, then turn left at the bank. The station is opposite the supermarket.', q: 'Where is the station?', o: ['Opposite the supermarket', 'Next to the bank', 'Behind the school', 'Opposite the bank'], a: 0 },
  { id: 'l4', s: 'listening', l: 2, t: "I'd like two coffees and one orange juice, please. ... That's seven dollars fifty.", q: 'How much does the order cost?', o: ['$7.50', '$5.70', '$2.50', '$17.50'], a: 0 },
  { id: 'l5', s: 'listening', l: 3, t: 'Attention, passengers. The ten fifteen train to Manchester will now depart from platform six instead of platform two. We apologise for any inconvenience.', q: 'What has changed?', o: ['The platform', 'The departure time', 'The destination', 'The train has been cancelled'], a: 0 },
  { id: 'l6', s: 'listening', l: 3, t: 'I was going to buy the blue jacket, but they only had it in large, so I got the black one in medium instead.', q: "Why didn't the speaker buy the blue jacket?", o: ["It wasn't available in the right size.", 'It was too expensive.', "The speaker didn't like the colour.", 'The shop was closed.'], a: 0 },
  { id: 'l7', s: 'listening', l: 4, t: "Honestly, the training was useful, but it would have been far more effective if we'd had a chance to practise on the actual equipment rather than just watching slides.", q: "What is the speaker's main criticism?", o: ['There was no hands-on practice.', 'The training was too long.', 'The slides were badly designed.', 'The training was useless.'], a: 0 },
  { id: 'l8', s: 'listening', l: 4, t: "We've decided to postpone the launch until the spring. The product itself is ready, but our supplier can't guarantee enough components before then.", q: 'Why has the launch been postponed?', o: ['A problem with the supply of components', "The product isn't ready", 'Bad weather', 'A lack of customers'], a: 0 },
  { id: 'l9', s: 'listening', l: 5, t: "I wouldn't go so far as to say the proposal is flawed, but I do think it rests on some rather optimistic assumptions about how quickly customers will adapt.", q: "What is the speaker's attitude to the proposal?", o: ['Doubtful about some of its assumptions', 'Completely against it', 'Fully supportive', 'Not interested'], a: 0 },
  { id: 'l10', s: 'listening', l: 5, t: 'Had we been informed of the change in specifications earlier, we could have adjusted the design without incurring any additional costs.', q: 'What does the speaker imply?', o: ['They were told about the change too late.', 'The design cost nothing.', 'They ignored the specifications.', 'The change was never made.'], a: 0 },
  { id: 'l11', s: 'listening', l: 6, t: 'Far from being the unmitigated success its supporters claim, the reform has, by most accounts, merely shifted the burden from one group of taxpayers to another.', q: 'What does the speaker suggest about the reform?', o: ['It moved costs rather than reducing them.', 'It was a complete success.', 'It reduced all taxes.', 'It has not started yet.'], a: 0 },
  { id: 'l12', s: 'listening', l: 6, t: "She's hardly one to mince her words, so the fact that she kept her comments so diplomatic speaks volumes about how delicate the situation must be.", q: 'What can be inferred?', o: ['The situation is very sensitive.', 'She usually speaks diplomatically.', 'She did not attend.', 'The situation is unimportant.'], a: 0 }
];

/* Speaking practice in the placement test — not scored */
const PLACEMENT_SPEAKING = [
  'I would like to improve my English every day.',
  'The engineer checked the machine before starting work.'
];

/* Test plan: 8 + 8 + 6 + 6 + 2 = 30 items */
const PLACEMENT_PLAN = [
  ...Array(8).fill('vocab'),
  ...Array(8).fill('grammar'),
  ...Array(6).fill('reading'),
  ...Array(6).fill('listening'),
  ...Array(2).fill('speaking')
];
