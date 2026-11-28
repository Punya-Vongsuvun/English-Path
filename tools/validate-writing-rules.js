#!/usr/bin/env node
/* English Path — checker for the free writing check (writingcheck.js + levels/writing-rules.js)
   Usage:  node tools/validate-writing-rules.js
   It only READS files. Exit code 0 = all good, 1 = something failed.
   1. The example answer of every unit (all levels) must pass every check with no tip.
   2. Every "need" rule must NOT pass on nonsense text (so a rule can never be always true).
   3. A few typical slips must raise the expected tip. */
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
global.window = {};
const load = f => new Function('window', fs.readFileSync(path.join(root, f), 'utf8'))(window);
['a1', 'a2', 'b1', 'b2', 'c1', 'c2'].forEach(c => { if (fs.existsSync(path.join(root, 'levels', c + '.js'))) load('levels/' + c + '.js'); });
load('writingcheck.js'); load('levels/writing-rules.js');
const WC = window.WritingCheck, RULES = window.WRITING_RULES;
const t = x => (x && typeof x === 'object') ? x.en : x;
let fails = 0, units = 0, ruled = 0;
const fail = m => { fails++; console.log('  FAIL  ' + m); };

Object.keys(window.LEVEL_DATA).forEach(code => {
  (window.LEVEL_DATA[code].units || []).forEach(u => {
    if (u.soon || !u.writing || !u.writing.free) return;
    units++;
    const f = u.writing.free, r = RULES[u.id];
    if (r) ruled++;
    // 1. the example answer is clean
    const tips = WC.check(f.sample, u.id, t(f.prompt)).filter(x => !x.ok);
    if (tips.length) fail(u.id + ' example answer raises: ' + tips.map(x => x.en).join(' | '));
    // every message has English and Thai
    WC.check(f.sample, u.id, t(f.prompt)).forEach(x => { if (!x.en || !x.th) fail(u.id + ' message without en/th'); });
    // 2. need rules do not pass on nonsense
    if (r && r.need) {
      const bad = WC.check('Xyz abc def ghi jkl mno.', u.id, '');
      const failed = bad.filter(x => !x.ok).length;
      if (failed < r.need.length) fail(u.id + ' has a need rule that passes on nonsense text');
    }
    // a rule must have both messages
    (r && r.need || []).forEach(n => { if (!n.ok || !n.ok.en || !n.ok.th || !n.hint || !n.hint.en || !n.hint.th) fail(u.id + ' need rule missing ok/hint en+th'); });
    (r && r.avoid || []).forEach(n => { if (!n.hint || !n.hint.en || !n.hint.th) fail(u.id + ' avoid rule missing hint en+th'); });
  });
});

// 3. typical slips raise the expected tip
const must = [
  ['a1u3', 'my mother is a teacher', 'capital'],
  ['a1u3', 'I have a brother. I have a sister. My mother is a teacher', 'End every sentence'],
  ['a1u3', 'i have a brother. I have a sister. My mother is a teacher.', 'Write “I”'],
  ['a1u3', 'I have the the brother. I have a sister. My mother is a teacher.', 'repeated word'],
  ['a1u3', 'I have a brother.', 'at least 3 sentences'],
  ['a1u4', 'I am a artist. He am a driver. She is a nurse.', 'Check a / an'],
  ['a1u4', 'I am an driver. My friend is a nurse. She is a teacher.', 'Check a / an'],
  ['a1u4', 'He am a driver. My friend is a nurse. She is a teacher.', 'Check am / is / are'],
  ['a1u6', 'I have any rice. We have some bread. I have some milk.', 'usually for questions'],
  ['a1u6', 'I have rice. We have bread. I have milk.', 'could not find “some”'],
  ['a1u11', 'I can swimming. The bank is near the market. Turn left at the park.', 'base verb'],
  ['a2u1', 'My city is more bigger than my town. The train is faster than the bus. My cousin is funnier than me.', 'Short adjectives'],
  ['a2u1', 'My city is bigger than my town. The train is fast. My cousin is funnier than me.', 'than” in each sentence'],
  ['a2u4', 'You should to rest. You should drink water. You should sleep.', 'base verb'],
  ['a2u7', 'I have went to Japan. I have never been to Peru. She has visited five countries.', 'past participle'],
  ['a2u8', 'The market is the most big place. The bus is the cheapest way. The café is the best place.', 'Short adjectives use -est'],
  ['a2u11', 'If I will walk to school, I will not make pollution. If we recycle, there will be less rubbish. I will take a bag if I go.', 'present simple after'],
  ['b1u1', 'I have visited Japan last year. I have never tried skiing. I went to the beach two years ago. I learned to swim in 2015.', 'finished time'],
  ['b1u1', 'I have went to Japan. I have never tried skiing. Last year I went to the beach. I learned to swim when I was seven.', 'past participle'],
  ['b1u1', 'I went to Japan. I tried skiing. Last year I went to the beach. I learned to swim when I was seven.', 'two sentences with have'],
  ['b1u2', 'I use to live in a small town. I used to walk to school. Now I live in a city. I am getting used to the traffic.', 'used to'],
  ['b1u2', 'I used to living in a small town. I used to walk to school. Now I live in a city. I am getting used to the traffic.', 'base verb'],
  ['b1u2', 'I used to live in a small town. I used to walk to school. Now I live in a city. It is fine.', 'be / get used to'],
  ['b1u3', 'When I got to the station, the train had already left. I had went home. After I had waited an hour, I took a bus. I had never been so tired.', 'past participle'],
  ['b1u3', 'The train left. I forgot my ticket. I waited an hour. I took a bus.', 'had + past participle twice'],
  ['b1u4', 'I have been walking every morning for two months. I have been eat more fruit. I have been sleeping better since June. I have been drinking more water.', 'add -ing'],
  ['b1u4', 'I have been walking every morning since two months. I have been eating more fruit. I have been sleeping better. I have been drinking water.', 'length of time'],
  ['b1u4', 'I walk every morning. I eat more fruit. I sleep better. I drink more water.', 'three times'],
  ['b1u5', 'Students must to wear a uniform. They mustn’t use phones in class. They are allowed to eat lunch outside. They don’t have to stay late.', 'base verb'],
  ['b1u5', 'Students must wear a uniform. She have to wear a hat. They mustn’t use phones. They don’t have to stay late.', 'has to'],
  ['b1u5', 'Students wear a uniform. They use phones in class. They eat lunch outside. They stay late.', 'could not find must or have to'],
  ['b1u6', 'I enjoy to learn new words. I hope to travel one day. I plan to take a course. I want to improve my speaking.', 'use -ing'],
  ['b1u6', 'I enjoy learning new words. I hope travelling one day. I plan to take a course. I want to improve my speaking.', 'use to + verb'],
  ['b1u6', 'I enjoy learning new words. I hope to travel one day. I plan to take a course. I want to improve my speaking.', 'after a preposition'],
  ['b1u8', 'If I had a lot of money, I would buy a small house. If I had more free time, I would learn the guitar. I would travel. I would help my family.', 'if … were'],
  ['b1u7', 'Rice is grow in many countries. The news is read by millions of people. Photos are shared online every day. Yesterday a new video was posted.', 'past participle'],
  ['b1u7', 'Rice is grown in many countries. The news is read by millions. People watch videos online. We like it.', 'three passive'],
  ['b1u7', 'Rice is grown in many countries. The news was happened yesterday. Photos are shared online. A video was posted.', 'no passive form'],
  ['b1u8', 'If I would have a lot of money, I would buy a small house. If I had more free time, I would learn the guitar. I would travel.', 'in the “if” part'],
  ['b1u8', 'If I have a lot of money, I buy a house. If I have more time, I learn the guitar. I travel.', 'past simple twice'],
  ['b1u8', 'If I had a lot of money, I would bought a small house. If I had more free time, I would learn the guitar. I would travel.', 'base verb'],
  ['b1u9', 'Our library is a place who people can study. There is a volunteer who shows visitors around. She has a map that helps people. I like it.', 'which” or “that” for things'],
  ['b1u9', 'Our library is a place where people can study. There is a volunteer which shows visitors around. She has a map that helps people. I like it.', 'who” (or “that”) for people'],
  ['b1u10', 'We made enough soup for six people. I put too much salt in it. The soup was hot enough. A few salt was in it. We ate it.', 'a little'],
  ['b1u10', 'We made soup for six people. It was nice. We ate it. We liked it.', 'could not find “enough”'],
  ['b1u10', 'We made enough soup for six people. I put too many salt in it. My friend added a little water. It was nice.', 'many” with countable'],
  ['b1u11', 'The club run has moved to Sunday. The organiser said me the park was wet. She asked runners to arrive by nine. The place is the same.', 'told” with a person'],
  ['b1u11', 'The club run has moved to Sunday. The organiser said the park was wet. She asked where did the runners meet. The place is the same.', 'statement word order'],
  ['b1u11', 'The club run has moved to Sunday. The park was wet. Runners arrive by nine. The place is the same.', 'reported statement'],
  ['b1u12', 'I am going to read a book. I am meeting a friend on Tuesday. The book might to take longer. If it is hard, I will try a short one.', 'base verb'],
  ['b1u12', 'I read a book. I meet a friend on Tuesday. It takes time. It is hard.', 'could not find an intention'],
  ['b2u1', 'Ellie waited for a bus. She had already called a friend. She noticed a sign. She stopped. She met someone. She changed her routine.', 'past continuous'],
  ['b2u1', 'Ellie was waiting for a bus. She called a friend. She noticed a sign. She stopped. She met someone. She changed her routine.', 'past perfect'],
  ['b2u1', 'Ellie was waiting for a bus. She had went home. She noticed a sign. She stopped. She met someone. She changed her routine.', 'past participle'],
  ['b2u2', 'Some visitors thought the hall would close. Lena said it would stay open. We will update the page. The sign will be ready soon. Thank you.', 'three reporting verbs'],
  ['b2u2', 'Lena confirmed it. Priya asked where did the sign go. Tomas offered to make one. We will update the page. Thank you. Bye.', 'statement word order'],
  ['b2u2', 'Lena confirmed it. Priya asked whether we need a sign. Tomas suggested to make one. We will update the page. Thank you. Bye.', 'suggested making'],
  ['b2u2', 'Lena confirmed it. Priya asked whether we need a sign. Tomas offered making one. We will update the page. Thank you. Bye.', 'to + verb'],
  ['b2u4', 'We changed the time. More people will come. We will check the entrance. We will collect feedback. Thank you.', 'could not find a passive form'],
  ['b2u4', 'A new time has been approved. More people will come. The entrance should be checked. Feedback will be collected. Thank you.', 'expectation'],
  ['b2u4', 'A new time has been approved. It is hoped that more people will come. We will check the entrance. We will collect feedback. Thank you.', 'modal passive'],
  ['b2u4', 'A new time has be approved. It is hoped that more people will come. The entrance should be checked. Feedback will be collected. Thank you.', 'has / have been'],
  ['b2u4', 'A new time has been approved. It is hoped that more people will come. The entrance should be check. Feedback will be collected. Thank you.', 'will be made'],
  ['b2u5', 'We arrived late. If we would have checked the schedule, we would have left earlier. We might have caught a show if we had asked.', 'would” in the if-clause'],
  ['b2u5', 'We arrived late. If we had checked the schedule, we would have left earlier. We left late.', 'twice'],
  ['b2u5', 'We arrived late. If we had check the schedule, we would have left earlier. We might have caught a show if we had asked.', 'had check'],
  ['b2u5', 'We arrived late. If we had checked the schedule, we would have went earlier. We might have caught a show if we had asked.', 'would have gone'],
  ['b2u6', 'I wish our games night is closer. If only we’d asked people earlier. If we’d checked the timetable, we’d have more people now.', 'past form for the present'],
  ['b2u6', 'Our games night is far. We should have asked people earlier. If we’d checked the timetable, we’d have more people now.', 'could not find a wish'],
  ['b2u6', 'I wish our games night were closer. If only we had asked earlier. If we had checked the timetable, we would have asked earlier.', 'mixed conditional'],
  ['b2u6', 'I wish our games night were closer. I wish I would have asked. If we’d checked the timetable, we’d have more people now.', 'had + past participle'],
  ['b2u7', 'Someone must have dropped it. Ada might have returned it. It is in the library.', 'can’t have'],
  ['b2u7', 'Someone must of dropped it. Ada might have returned it. It can’t have stayed in the bag.', 'must of'],
  ['b2u7', 'It must have went. Ada might have returned it. It can’t have stayed in the bag.', 'must have gone'],
  ['b2u7', 'Someone must have dropped it. Ada might have returned it. It mustn’t have stayed in the bag.', 'can’t have'],
  ['b2u8', 'The concert will be at noon. Oak Hall is the venue. Maya runs the event. Doors open early.', 'two clauses'],
  ['b2u8', 'The concert will be at noon. Oak Hall, that has a larger stage, is the venue. Maya, who runs the event, says tickets are valid. Doors open early.', 'Do not use “that”'],
  ['b2u8', 'The concert will be at noon. Oak Hall, which has a larger stage, is the venue. Maya who runs the event says tickets are valid. Doors open early.', 'commas around'],
  ['b2u10', 'Both clubs want the hall. The late booking caused problems. The art club needs time. We need a gap of twenty minutes. We can test it for a month.', 'it-cleft'],
  ['b2u10', 'Both clubs want the hall. It was the late booking that caused problems. The art club needs time. We need a gap of twenty minutes. We can test it for a month.', 'what-cleft'],
  ['b2u11', 'The reading group meets in a dark room. Last week we replaced a lamp. We also moved the shelves. Next week we will ask the group. Thank you.', 'have / get something done'],
  ['b2u11', 'The reading group meets in a dark room. Last week we had a lamp replaced. We also moved the shelves. Next week we will ask the group. Thank you.', 'future form'],
  ['b2u11', 'The reading group meets in a dark room. Last week we had a lamp replaced. Next week we’ll get the light check. Then we will ask the group.', 'past participle'],
  ['c1u8', 'I went back to the bus stop. A red glove lay under the bench. I nearly walked away. Then I noticed a note. It was from the driver. Later I found my key.', 'participle clause'],
  ['c1u8', 'Having checked both pockets, I went back to the bus stop. A red glove lay under the bench. I nearly walked away. I noticed a note. It was from the driver. I found my key.', 'time phrase'],
  ['c1u8', 'Having checked both pockets, the bus arrived. A red glove lay under the bench. I nearly walked away. Then I noticed a note. It was from the driver. I found my key.', 'share one subject'],
  ['c1u8', 'Having check both pockets, I went back to the bus stop. A red glove lay under the bench. I nearly walked away. Then I noticed a note. It was from the driver. I found my key.', 'Having” use the past participle'],
  ['c1u8', 'Having checked both pockets, I went back to the bus stop. A red glove lay under the bench. I nearly walked away. Only then I noticed a note. It was from the driver. I found my key.', 'auxiliary before the subject'],
  ['c2u9', 'When the market opened that morning, there were stalls under every tree, a queue at the bread table and more children than anyone had expected. We were ready. They came to browse, they stayed to chat and they left with bags. Note: I would pause after “We were ready”.', 'could not find an inversion'],
  ['c2u9', 'When the market opened that morning, there were stalls under every tree, a queue at the bread table and more children than anyone had expected. Never we have seen so many neighbours. They came to browse, they stayed to chat and they left with bags. Note: I would pause after “ready”.', 'auxiliary comes before the subject'],
  ['c2u9', 'The market opened that morning. Never have so many neighbours turned up on a rainy day. They came to browse, they stayed to chat and they left with bags. Note: I would pause after “day”.', 'long flowing sentence'],
  ['c2u9', 'When the market opened that morning, there were stalls under every tree, a queue at the bread table and more children than anyone had expected. Never have so many neighbours turned up on a rainy day. They came to browse, they stayed to chat and they left with bags of vegetables from the market stall.', 'short punchy sentence'],
  ['c2u9', 'When the market opened that morning, there were stalls under every tree, a queue at the bread table and more children than anyone had expected. We were ready. Never have so many neighbours turned up on a rainy day. They came to browse, they stayed to chat and they left with bags of vegetables.', 'where you would pause'],
  ['b2u1', 'a short text here', 'capital']
];
must.forEach(([uid, text, expect]) => {
  const u = Object.values(window.LEVEL_DATA).flatMap(l => l.units).find(x => x.id === uid);
  const p = u ? t(u.writing.free.prompt) : '';
  const msgs = WC.check(text, uid, p).filter(x => !x.ok).map(x => x.en).join(' | ');
  if (!msgs.toLowerCase().includes(expect.toLowerCase())) fail(uid + ' "' + text + '" should raise "' + expect + '" but got: ' + (msgs || '(nothing)'));
});

// 4. good answers (written differently from the app's examples) must raise NO tip — guards against false alarms
const clean = [
  ['b1u3', 'The train had already left. I had lost my ticket. I had met a friend. I had bought a drink.'],
  ['b1u2', 'When I was young, I used to play outside every evening. We didn’t use to have a computer. These days I’m used to working with one. I’m not used to getting up early yet.'],
  ['b2u5', 'We went hiking without a map and got lost. If we hadn’t left so late, we could have reached the hut before dark. We wouldn’t have been so cold if we’d brought warmer clothes. Next time we will plan the route first.'],
  ['b2u6', 'I wish more people could join our chess club. I regret that we hadn’t advertised it sooner. If we had chosen a better day, we would have a bigger group now. Let’s move the meeting to Saturday.'],
  ['b2u7', 'My umbrella is missing. The cloakroom is empty, so I must have left it on the train. Sam was with me, so he may have picked it up. It can’t have been stolen, because nobody knew it was there.'],
  ['c1u8', 'After leaving the café, I walked to the station. My train had been cancelled, so I waited. Soon a stranger offered me an umbrella, and we talked until the rain stopped. Only later did I realise she was my new neighbour. We still say hello every morning, and I always smile. She even lends me books from her small shelf by the door, and I return them with a note, a biscuit or a flower from my balcony.'],
  ['c2u9', 'On the morning of the fair, the field was full of stalls, flags and families who had come early to find a good place. We were ready. Rarely have I seen the village so alive. We built it, we shared it and we loved it. Nobody had asked for prizes, speeches or photographs; they wanted bread, music and a place to sit together when the sun finally came out over the hill and the children ran across the grass towards the tea tent, laughing at nothing at all. Note: I would pause after “ready”, then slow down at “Rarely have I seen”.'],
  ['b2u11', 'Our club room is very cold in winter. Last month we got the windows repaired. We have also had a new heater installed. Next week we are going to have the carpet cleaned. In March we will ask members if the room feels warmer.']
];
clean.forEach(([uid, text]) => {
  const u = Object.values(window.LEVEL_DATA).flatMap(l => l.units).find(x => x.id === uid);
  const tips = WC.check(text, uid, u ? t(u.writing.free.prompt) : '').filter(x => !x.ok).map(x => x.en);
  if (tips.length) fail(uid + ' good answer raised: ' + tips.join(' | '));
});

console.log((fails ? 'FAILED' : 'OK') + ' — ' + units + ' units checked, ' + ruled + ' with unit rules, ' + fails + ' failures');
process.exit(fails ? 1 : 0);
