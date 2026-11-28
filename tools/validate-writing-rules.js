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
  ['b2u1', 'a short text here', 'capital']
];
must.forEach(([uid, text, expect]) => {
  const u = Object.values(window.LEVEL_DATA).flatMap(l => l.units).find(x => x.id === uid);
  const p = u ? t(u.writing.free.prompt) : '';
  const msgs = WC.check(text, uid, p).filter(x => !x.ok).map(x => x.en).join(' | ');
  if (!msgs.toLowerCase().includes(expect.toLowerCase())) fail(uid + ' "' + text + '" should raise "' + expect + '" but got: ' + (msgs || '(nothing)'));
});

console.log((fails ? 'FAILED' : 'OK') + ' — ' + units + ' units checked, ' + ruled + ' with unit rules, ' + fails + ' failures');
process.exit(fails ? 1 : 0);
