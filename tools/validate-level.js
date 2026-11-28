#!/usr/bin/env node
/* English Path — level data checker
   Usage:  node tools/validate-level.js [A1|A2|B1|B2 ...] [--require-exam]
   With no level given, every file found in levels/ is checked.
   Exit code 0 = no errors, 1 = errors found. Warnings never fail the run.
   It only READS levels/*.js. It does not change any file. */
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const args = process.argv.slice(2);
const requireExam = args.includes('--require-exam');
let codes = args.filter(a => /^[ABC][12]$/i.test(a)).map(a => a.toUpperCase());
if (!codes.length) codes = fs.readdirSync(path.join(root, 'levels')).filter(f => /^[abc][12]\.js$/i.test(f)).map(f => f.slice(0, 2).toUpperCase()).sort();

/* expected reading length (words) per level — a wide, sanity-check range */
const READ_WORDS = { A1: [50, 150], A2: [110, 240], B1: [190, 330], B2: [280, 520], C1: [350, 700], C2: [400, 800] };
let errors = 0, warnings = 0;
const err = (where, msg) => { errors++; console.log('  ERROR  ' + where + ': ' + msg); };
const warn = (where, msg) => { warnings++; console.log('  warn   ' + where + ': ' + msg); };
const wc = s => String(s).trim().split(/\s+/).length;
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const bi = (x, where, what) => { if (!x || !x.en || !x.th) err(where, what + ' needs both en and th'); };

function checkQuestions(qs, where, min) {
  if (!Array.isArray(qs) || qs.length < min) err(where, 'needs at least ' + min + ' questions (has ' + (qs ? qs.length : 0) + ')');
  (qs || []).forEach((x, i) => {
    const at = where + ' Q' + (i + 1);
    if (!x.q || typeof x.q !== 'string') err(at, 'missing question text');
    if (x.t === 'mc') {
      if (!Array.isArray(x.o) || x.o.length !== 4) err(at, 'multiple choice needs exactly 4 options');
      else {
        if (new Set(x.o).size !== 4) err(at, 'options are not all different');
        if (!Number.isInteger(x.a) || x.a < 0 || x.a > 3) err(at, 'answer index must be 0–3');
      }
    } else if (x.t === 'tf') {
      if (typeof x.a !== 'boolean') err(at, 'true/false answer must be true or false');
    } else err(at, 'type must be "mc" or "tf"');
    bi(x.why, at, 'reason (why)');
  });
}
function checkWriting(w, where, nFill, nOrder, nTr) {
  const f = w.fills || [], o = w.orders || [], t = w.translate || [];
  if (f.length < nFill || o.length < nOrder || t.length < nTr) err(where, 'writing needs ≥' + nFill + ' fills, ≥' + nOrder + ' orders, ≥' + nTr + ' translations');
  f.forEach((x, i) => { if (!/___/.test(x.q || '')) err(where + ' fill ' + (i + 1), 'question needs ___'); if (!Array.isArray(x.a) || !x.a.length) err(where + ' fill ' + (i + 1), 'needs answers'); bi(x.why, where + ' fill ' + (i + 1), 'reason'); });
  o.forEach((x, i) => { if (!x.s || !x.th) err(where + ' order ' + (i + 1), 'needs s and th'); bi(x.why, where + ' order ' + (i + 1), 'reason'); });
  t.forEach((x, i) => { if (!x.th || !Array.isArray(x.a) || !x.a.length) err(where + ' translate ' + (i + 1), 'needs th and answers'); bi(x.why, where + ' translate ' + (i + 1), 'reason'); });
}

for (const code of codes) {
  console.log('\n=== ' + code + ' ===');
  const file = path.join(root, 'levels', code.toLowerCase() + '.js');
  if (!fs.existsSync(file)) { err(code, 'file levels/' + code.toLowerCase() + '.js not found'); continue; }
  global.window = {};
  try { require(file); } catch (e) { err(code, 'file has a syntax/runtime error: ' + e.message); continue; }
  const D = window.LEVEL_DATA && window.LEVEL_DATA[code];
  if (!D || !Array.isArray(D.units)) { err(code, 'window.LEVEL_DATA.' + code + '.units not found'); continue; }
  const range = READ_WORDS[code] || [0, 9999], ids = new Set();
  D.units.forEach((u, n) => {
    const id = u.id || ('unit' + (n + 1));
    if (ids.has(id)) err(id, 'duplicate unit id'); ids.add(id);
    if (id !== code.toLowerCase() + 'u' + (n + 1)) warn(id, 'id is not ' + code.toLowerCase() + 'u' + (n + 1));
    if (!u.title || !u.grammar) err(id, 'needs title and grammar');
    /* brief (intro page) */
    ['vocab', 'listening', 'reading', 'writing', 'speaking'].forEach(s => {
      const b = u.brief && u.brief[s];
      if (!b) return err(id, 'brief.' + s + ' missing');
      bi(b.goal, id + ' brief.' + s, 'goal');
      if (!Array.isArray(b.points) || !b.points.length) err(id + ' brief.' + s, 'needs key points');
      (b.points || []).forEach((p, k) => bi(p, id + ' brief.' + s + ' point ' + (k + 1), 'point'));
    });
    /* vocabulary */
    const v = u.vocab || [], seen = new Set();
    if (v.length !== 12) err(id, 'vocabulary must have 12 words (has ' + v.length + ')');
    v.forEach(x => {
      if (seen.has(x.w)) err(id, 'duplicate word "' + x.w + '"'); seen.add(x.w);
      ['th', 'en', 'e', 'ex', 'exTh'].forEach(k => { if (!x[k]) err(id + ' "' + x.w + '"', 'missing ' + k); });
      if (x.ex && !new RegExp('(^|[^A-Za-z])' + esc(x.w) + '([^A-Za-z]|$)', 'i').test(x.ex)) err(id + ' "' + x.w + '"', 'example sentence must contain the exact word');
    });
    /* listening */
    const L = u.listening || {};
    if (!L.text || !L.textTh || !L.gist) err(id + ' listening', 'needs text, textTh, gist');
    else if (L.text.split('\n').length !== L.textTh.split('\n').length) err(id + ' listening', 'Thai and English have a different number of lines');
    checkQuestions(L.questions, id + ' listening', code[0] === 'A' ? 4 : 8);
    if (!Array.isArray(L.dictation) || L.dictation.length !== 4) err(id + ' listening', 'needs exactly 4 dictation sentences');
    /* reading */
    const R = u.reading || {};
    if (!R.text || !R.textTh || !R.gist || !R.tip) err(id + ' reading', 'needs text, textTh, gist, tip');
    else {
      const n = wc(R.text); if (n < range[0] || n > range[1]) err(id + ' reading', n + ' words (expected ' + range[0] + '–' + range[1] + ' for ' + code + ')');
      bi(R.tip, id + ' reading', 'tip');
    }
    checkQuestions(R.questions, id + ' reading', code[0] === 'A' ? 4 : 8);
    /* writing + speaking */
    checkWriting(u.writing || {}, id + ' writing', 4, 2, 2);
    const fr = (u.writing || {}).free;
    if (!fr || !fr.prompt || !fr.sample || !Array.isArray(fr.checklist) || fr.checklist.length < 3) err(id + ' writing', 'free writing needs prompt, sample, and ≥3 checklist items');
    else { bi(fr.prompt, id + ' free', 'prompt'); fr.checklist.forEach((c, k) => bi(c, id + ' free checklist ' + (k + 1), 'item')); }
    const sp = u.speaking || {};
    if (!Array.isArray(sp.sentences) || sp.sentences.length !== 5) err(id + ' speaking', 'needs exactly 5 sentences');
    if (!sp.question || !sp.question.q || !sp.question.sample) err(id + ' speaking', 'needs a question with q and sample');
  });
  console.log('  ' + D.units.length + ' unit(s) checked' + (D.units.length < 12 ? ' (level will have 12 when finished)' : ''));
  /* level exam bank */
  const E = D.exam;
  if (!E) { (requireExam ? err : warn)(code, 'no level exam yet (LEVEL_DATA.' + code + '.exam)'); continue; }
  checkQuestions(E.vocab, code + ' exam vocab', 20); checkQuestions(E.grammar, code + ' exam grammar', 20);
  [['reading', 4], ['listening', 4]].forEach(([k, min]) => {
    const arr = E[k] || [];
    if (arr.length < min) err(code + ' exam ' + k, 'needs ≥' + min + ' texts (has ' + arr.length + ')');
    arr.forEach((p, i) => { if (!p.title || !p.text || !p.textTh) err(code + ' exam ' + k + ' ' + (i + 1), 'needs title, text, textTh'); checkQuestions(p.questions, code + ' exam ' + k + ' ' + (i + 1), 4); if (p.questions && p.questions.length !== 4) warn(code + ' exam ' + k + ' ' + (i + 1), 'exam texts normally have exactly 4 questions'); });
  });
  const ew = E.writing || [];
  if (ew.length < 8) err(code + ' exam writing', 'needs ≥8 items (has ' + ew.length + ')');
  ew.forEach((x, i) => {
    const at = code + ' exam writing ' + (i + 1);
    if (x.k === 'fill') { if (!/___/.test(x.q || '') || !x.a || !x.a.length) err(at, 'fill needs q with ___ and answers'); }
    else if (x.k === 'order') { if (!x.s || !x.th) err(at, 'order needs s and th'); }
    else if (x.k === 'translate') { if (!x.th || !x.a || !x.a.length) err(at, 'translate needs th and answers'); }
    else err(at, 'k must be fill, order or translate');
    bi(x.why, at, 'reason');
  });
  if (!Array.isArray(E.speaking) || E.speaking.length < 2) err(code + ' exam speaking', 'needs ≥2 sentences');
}
console.log('\n' + (errors ? 'FAILED' : 'OK') + ' — ' + errors + ' error(s), ' + warnings + ' warning(s)');
process.exit(errors ? 1 : 0);
