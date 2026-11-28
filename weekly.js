/* English Path — Weekend Words (Phase 6)
   10 words every weekend: study → test (3 ways) → quick recheck after 2 days → "Locked in".
   Loaded BEFORE app.js (only declarations here). app.js calls weeklyRegister() once at start-up.
   It only uses words the learner has already learned (state.vocab) and the existing review system (Leitner boxes).
   New data lives only in state.weekly (a new topic inside englishPath.v1):
     state.weekly = { sets: { '<Saturday date>': { id, created, makeup, words:[{w,k}], study, test, recheck, locked:[] } } }
   Thai readings come from levels/readings.js (window.READINGS, keyed by the lowercase word). */
'use strict';

const WW = { SIZE: 10, MIN: 5, GAP: 2, TYPES: ['mean', 'type', 'listen'] };

/* ---------- small helpers ---------- */
const wwSets = () => { if (!state.weekly || !state.weekly.sets) state.weekly = { sets: {} }; return state.weekly.sets; };
let wwIdxCache = null, wwByWordCache = null;
const wwIdx = () => wwIdxCache || (wwIdxCache = wordIndex());
function wwByWord() {
  if (wwByWordCache) return wwByWordCache;
  const m = {};
  Object.keys(wwIdx()).forEach(k => { const lc = wwIdx()[k].w.w.toLowerCase(); (m[lc] = m[lc] || []).push(k); });
  return (wwByWordCache = m);
}
const wwReadingHtml = w => {
  const r = (window.READINGS || {})[String(w).toLowerCase()];
  return r ? esc(r).replace(/\*([^*]+)\*/g, '<b>$1</b>') : '';
};
function wwEntry(it) { const e = wwIdx()[it.k]; return e ? e.w : { w: it.w, en: '', th: '', ex: '', exTh: '' }; }
/* The Saturday on or before a date = the id of that weekend's set */
function wwWeekId(d = new Date()) {
  const x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  x.setDate(x.getDate() - ((x.getDay() + 1) % 7));
  return dateKey(x);
}
const wwIsWeekend = () => [0, 6].includes(new Date().getDay());
const wwFmt = key => fmtDate(key + 'T12:00:00');
const wwLearnedCount = () => new Set(Object.keys(state.vocab).filter(k => wwIdx()[k]).map(k => wwIdx()[k].w.w.toLowerCase())).size;
function wwCanMakeUp(id) {
  if (wwIsWeekend()) return false;
  try { return dateKey(new Date(state.createdAt)) <= id; } catch { return false; }
}

/* ---------- choosing the 10 words ---------- */
function wwPick(weekId) {
  const idx = wwIdx(), V = state.vocab, today = todayKey();
  const best = {};   // word → its learned entry with the lowest box
  Object.keys(V).forEach(k => {
    const e = idx[k]; if (!e) return;
    const lc = e.w.w.toLowerCase(), b = best[lc];
    if (!b || V[k].box < V[b].box || (V[k].box === V[b].box && V[k].due < V[b].due)) best[lc] = k;
  });
  const locked = new Set();
  Object.values(wwSets()).forEach(s => (s.locked || []).forEach(w => locked.add(w)));
  const recentFrom = addDays(weekId, -6);
  const rows = shuffle(Object.keys(best)).map(lc => { const k = best[lc], v = V[k]; return { w: lc, k, box: v.box, due: v.due || '', added: v.added || '', lk: locked.has(lc) }; });
  if (rows.length < WW.MIN) return [];
  const byOrder = (a, b) => a.box - b.box || a.due.localeCompare(b.due);
  const A = rows.filter(r => !r.lk && r.added >= recentFrom).sort(byOrder);            // learned this week, lowest box first
  const inA = new Set(A.map(r => r.w));
  const B = rows.filter(r => !r.lk && !inA.has(r.w) && r.due <= today).sort(byOrder);  // older words that are due for review
  const inAB = new Set([...inA, ...B.map(r => r.w)]);
  const C = rows.filter(r => !inAB.has(r.w)).sort(byOrder);                            // last resort: any other learned word
  return A.concat(B, C).slice(0, WW.SIZE);
}
function wwCreate(id, makeup) {
  const picked = wwPick(id);
  if (picked.length < WW.MIN) return null;
  const s = {
    id, created: todayKey(), makeup: !!makeup, words: picked.map(r => ({ w: r.w, k: r.k })),
    study: { order: picked.map((_, i) => i), first: picked.length, idx: 0, again: [], pass2: false, done: false },
    test: null, recheck: null, locked: []
  };
  wwSets()[id] = s; save();
  return s;
}
/* A word that did not pass goes back to the normal Review (box 1, due tomorrow) */
function wwToReview(lc) {
  const t = todayKey();
  (wwByWord()[lc] || []).forEach(k => { const v = state.vocab[k]; if (v) { v.box = 1; v.due = addDays(t, 1); v.last = t; } });
}

/* ---------- status (used by Home card and the hub) ---------- */
function wwPending() {
  const t = todayKey();
  return Object.values(wwSets()).filter(s => s.test && s.test.done && s.recheck && !s.recheck.done && s.recheck.due <= t)
    .sort((a, b) => a.recheck.due.localeCompare(b.recheck.due));
}
function wwLabel() {
  const id = wwWeekId(), S = wwSets()[id], pend = wwPending();
  if (pend.length) return `Quick recheck ready · ${pend[0].recheck.items.length} words`;
  if (S) {
    if (!S.study.done) return S.study.idx > 0 ? 'Continue studying your 10 words' : 'Your words are ready to study';
    if (!S.test) return 'Ready for the test';
    if (!S.test.done) return 'Test in progress';
    if (S.recheck && !S.recheck.done) return `Recheck on ${wwFmt(S.recheck.due)}`;
    return `Locked in ${(S.locked || []).length} of ${S.words.length}`;
  }
  if (wwLearnedCount() < WW.MIN) return 'Finish a Vocabulary lesson first';
  if (wwIsWeekend()) return 'New words are open this weekend!';
  if (wwCanMakeUp(id)) return "Last weekend's words — you can still do them";
  return `Next words open on ${wwFmt(addDays(id, 7))}`;
}
function weeklyHomeCard() {
  return `<button class="list-item wk-home" id="q-weekly"><span class="wk-ic" aria-hidden="true">🗓️</span>
    <div class="grow"><b>Weekend Words</b><div class="small muted">${esc(wwLabel())}</div></div></button>`;
}

/* ---------- the hub page ---------- */
function wwHub(view) {
  const id = wwWeekId(), S = wwSets()[id], pend = wwPending();
  const card = (icon, title, text, btnId, btnLabel, extra = '') => `<div class="card wk-card"><div class="wk-ic big" aria-hidden="true">${icon}</div>
    <h2>${esc(title)}</h2><p class="muted">${esc(text)}</p>${btnId ? `<button class="btn" id="${btnId}">${esc(btnLabel)}</button>` : ''}${extra}</div>`;
  let html = `<h1>Weekend Words</h1>
    <p class="muted" style="margin-top:-4px">10 words every weekend. Learn them, test yourself, then check again after 2 days.</p>`;
  pend.forEach((p, i) => {
    html += card('🔒', 'Quick recheck', `${p.recheck.items.length} words from ${wwFmt(p.id)}. Pass this check to make each word “Locked in”.`, 'recheck' + i, 'Start recheck');
  });
  if (S) {
    const done = S.test && S.test.done;
    if (!S.study.done) html += card('📖', S.makeup ? "Last weekend's words" : 'This weekend’s words', `${S.words.length} words you have already learned. Look, listen and say each word out loud.`, 'study', S.study.idx > 0 ? 'Continue studying' : 'Start studying');
    else if (!S.test) html += card('📝', 'Ready for the test', 'Answer questions about your words in 3 different ways.', 'test', 'Start the test');
    else if (!done) html += card('📝', 'Test in progress', 'Your place is saved.', 'test', 'Continue the test');
    else html += card(S.recheck && !S.recheck.done ? '⏳' : '🎉', S.recheck && !S.recheck.done ? 'Test done' : 'All done this week',
      S.recheck && !S.recheck.done ? `You remembered ${S.test.passed.length} of ${S.words.length} words. Quick recheck opens on ${wwFmt(S.recheck.due)}.`
        : `Locked in ${(S.locked || []).length} of ${S.words.length} words.`, 'sum', 'See my results');
  } else if (wwLearnedCount() < WW.MIN) {
    html += card('📚', 'Learn some words first', `Weekend Words uses words you have already learned. Finish a Vocabulary lesson in Learn first (at least ${WW.MIN} words).`, 'tolearn', 'Go to Learn');
  } else if (wwIsWeekend()) {
    html += card('✨', 'New words are open!', 'Your 10 words for this weekend are ready. They stay open until Sunday night.', 'new', 'Start Weekend Words');
  } else if (wwCanMakeUp(id)) {
    html += card('🕘', "Last weekend's words", 'You can still do them. Your words are chosen from what you have learned.', 'makeup', 'Do them now');
  } else {
    html += card('🗓️', 'Next weekend', `Your next 10 words open on Saturday ${wwFmt(addDays(id, 7))}.`, '');
  }
  const hist = Object.values(wwSets()).filter(s => s.id !== id).sort((a, b) => b.id.localeCompare(a.id)).slice(0, 5);
  if (hist.length) {
    html += `<h3 style="margin-top:20px">Earlier weekends</h3>` + hist.map(s => {
      let t;
      if (!s.test || !s.test.done) t = 'Not finished';
      else if (s.recheck && !s.recheck.done) t = `Test: ${s.test.passed.length} of ${s.words.length} · recheck waiting`;
      else t = `Locked in ${(s.locked || []).length} of ${s.words.length}`;
      return `<div class="card wk-hist"><b>${esc(wwFmt(s.id))}</b><span class="small muted">${esc(t)}</span></div>`;
    }).join('');
  }
  view.innerHTML = html;
  const on = (sel, fn) => { const b = $(sel, view); if (b) b.onclick = fn; };
  pend.forEach((p, i) => on('#recheck' + i, () => wwStartRecheck(p)));
  on('#study', () => go('weeklyplay/' + id + '/study'));
  on('#test', () => go('weeklyplay/' + id + '/test'));
  on('#sum', () => go('weeklyplay/' + id + '/summary'));
  on('#tolearn', () => go('learn'));
  on('#new', () => { if (wwCreate(id, false)) go('weeklyplay/' + id + '/study'); else toast('Not enough learned words yet'); });
  on('#makeup', () => { if (wwCreate(id, true)) go('weeklyplay/' + id + '/study'); else toast('Not enough learned words yet'); });
}

/* ---------- play routes ---------- */
function wwTop(view, pos, total, onQuit, langChip) {
  view.innerHTML = `<div class="test-top">
      <button class="icon-btn" id="quit" aria-label="Stop for now">${I.close}</button>
      <div class="bar"><i style="width:${Math.round(pos / Math.max(1, total) * 100)}%"></i></div>
      <span class="small muted">${Math.min(pos + 1, total)}/${total}</span>
      ${langChip ? `<button class="chip lang-chip" id="lang" aria-label="Help language">${state.settings.helpLang === 'th' ? 'ไทย' : 'EN'}</button>` : ''}
    </div><div id="ex"></div>`;
  $('#quit').onclick = onQuit;
  const l = $('#lang');
  if (l) l.onclick = () => {
    state.settings.helpLang = state.settings.helpLang === 'th' ? 'en' : 'th'; save();
    l.textContent = state.settings.helpLang === 'th' ? 'ไทย' : 'EN';
    toast('Help language will change from the next question');
  };
  return $('#ex', view);
}
async function wwQuit() {
  const ok = await confirmModal({ title: 'Stop for now?', text: 'Your place is saved. You can continue later.', okText: 'Stop for now' });
  if (ok) { TTS.stop(); go('weekly'); }
}

function wwPlay(view, [id, phase]) {
  const s = wwSets()[id], cur = wwWeekId();
  if (!s) { go('weekly'); return; }
  if (phase === 'recheck') { wwRecheckView(view, s); return; }
  if (phase === 'summary') { wwSummary(view, s); return; }
  if (s.id !== cur && !(s.test && s.test.done)) { go('weekly'); return; }       // an unfinished old weekend has closed
  if (phase === 'study') { wwStudy(view, s); return; }
  if (phase === 'test') { if (!s.study.done) { go('weekly'); return; } wwTestView(view, s); return; }
  go('weekly');
}

/* ---------- 1. study ---------- */
function wwStudy(view, s) {
  const S = s.study;
  if (S.idx >= S.order.length) {
    if (!S.pass2 && S.again.length) { S.pass2 = true; S.order = S.order.concat(S.again); save(); wwStudy(view, s); return; }
    S.done = true; save(); go('weeklyplay/' + s.id + '/test'); return;
  }
  const total = S.order.length, wi = S.order[S.idx], e = wwEntry(s.words[wi]), rd = wwReadingHtml(e.w);
  const box = wwTop(view, S.idx, total, () => { TTS.stop(); go('weekly'); }, false);
  const second = S.idx >= S.first;
  box.innerHTML = `<span class="chip">${second ? 'Second look' : `Word ${S.idx + 1} of ${S.first}`}</span>
    <div class="flash wk-flash">
      <div class="flash-w">${esc(e.w)}</div>
      ${rd ? `<div class="wk-cap small muted">Thai reading</div><div class="wk-read" lang="th">${rd}</div>` : ''}
      <div class="row wk-btns"><button class="btn small secondary" data-say="w">${I.volume} Normal</button><button class="btn small secondary" data-say="ws">${I.volume} Slow</button></div>
      <div class="flash-m" lang="th">${esc(e.th)}</div>
      <p class="wk-en">${esc(e.en)}</p>
      <p class="flash-ex">“${esc(e.ex)}”</p>
      <p class="muted small" lang="th" style="margin-top:0">${esc(e.exTh)}</p>
      <div class="row wk-btns"><button class="btn small secondary" data-say="x">${I.volume} Sentence</button><button class="btn small secondary" data-say="xs">${I.volume} Slow</button></div>
    </div>
    <p class="small muted center">Listen, then say the word out loud two times. Then tell yourself how it went.</p>
    <div class="sticky-bottom" data-bottom><div class="grid2"><button class="btn secondary" id="again">Not sure yet</button><button class="btn" id="know">I know it</button></div></div>`;
  const say = { w: [e.w], ws: [e.w, { rate: 0.6 }], x: [e.ex], xs: [e.ex, { rate: 0.6 }] };
  $$('[data-say]', box).forEach(b => b.onclick = () => TTS.speak(...say[b.dataset.say]));
  const nextCard = unsure => {
    if (unsure && !S.pass2 && !S.again.includes(wi)) S.again.push(wi);
    S.idx++; save(); render();
  };
  $('#know', box).onclick = () => nextCard(false);
  $('#again', box).onclick = () => nextCard(true);
}

/* ---------- 2. test (and the recheck uses the same question screen) ---------- */
function wwStep(s, it) {
  const e = wwEntry(s.words[it.i]), t = WW.TYPES[it.t];
  const answers = [e.w]; if (/-/.test(e.w)) answers.push(e.w.replace(/-/g, ' '));
  if (t === 'mean') {
    const others = shuffle(s.words.filter((_, j) => j !== it.i)).slice(0, 3).map(wwEntry);
    const all = shuffle([e, ...others]);
    return { k: 'mc', instr: 'meaning', word: e.w, options: all.map(x => ({ en: x.en, th: x.th })), a: all.indexOf(e) };
  }
  if (t === 'type') return { k: 'type', instr: 'meaningType', q: { en: e.en, th: e.th }, answers };
  return { k: 'type', instr: 'dictWord', audioText: e.w, answers };
}
/* Different words next to each other where possible */
function wwSpread(items) {
  for (let n = 0; n < 30; n++) {
    const a = shuffle(items);
    if (a.every((x, i) => i === 0 || x.i !== a[i - 1].i)) return a;
  }
  return shuffle(items);
}
function wwQueue(n) {
  const ids = [...Array(n).keys()], first = shuffle(ids), base = {};
  first.forEach((wi, j) => { base[wi] = j % 3; });
  let second = shuffle(ids);
  if (n > 1 && second[0] === first[n - 1]) second = second.slice(1).concat(second[0]);
  const q1 = first.map(wi => ({ i: wi, t: base[wi] }));
  // Round 2: a different type from round 1 for the same word, and never the same type twice in a row
  const used = [0, 0, 0], q2 = [];
  let prev = q1[q1.length - 1].t;
  second.forEach(wi => {
    const c = [0, 1, 2].filter(t => t !== base[wi] && t !== prev);
    const pool = c.length ? c : [0, 1, 2].filter(t => t !== base[wi]);
    const low = Math.min(...pool.map(t => used[t]));
    const t = shuffle(pool.filter(x => used[x] === low))[0];
    used[t]++; prev = t; q2.push({ i: wi, t });
  });
  return q1.concat(q2);
}
function wwRetryItems(s) {
  const T = s.test, items = [];
  s.words.forEach((_, wi) => {
    const got = T.ok[wi] || [], need = 2 - got.length;
    if (need > 0) shuffle([0, 1, 2].filter(t => !got.includes(t))).slice(0, need).forEach(t => items.push({ i: wi, t }));
  });
  return wwSpread(items);
}
function wwFinishTest(s) {
  const T = s.test, t = todayKey();
  T.passed = []; T.failed = [];
  s.words.forEach((_, i) => ((T.ok[i] || []).length >= 2 ? T.passed : T.failed).push(i));
  T.done = true; T.date = t;
  T.failed.forEach(i => wwToReview(s.words[i].w));
  s.recheck = T.passed.length ? { due: addDays(t, WW.GAP), done: false, items: T.passed.slice(), queue: null, pos: 0, ok: {}, miss: {}, cur: null } : null;
}
function wwTestView(view, s) {
  const lang = state.settings.helpLang;
  if (s.test && s.test.done) { wwSummary(view, s); return; }
  if (!s.test) {
    const n = s.words.length, th = lang === 'th' ? ' lang="th"' : '';
    const lines = [
      [`You will answer questions about your ${n} words in 3 different ways.`, `คุณจะตอบคำถามเกี่ยวกับคำศัพท์ ${n} คำ ใน 3 รูปแบบ`],
      ['Each word must be correct in 2 different ways to pass.', 'แต่ละคำต้องตอบถูกอย่างน้อย 2 แบบที่ต่างกันจึงจะผ่าน'],
      ['Words you miss come back at the end.', 'คำที่ตอบพลาดจะวนมาถามอีกตอนท้าย'],
      ['Words that do not pass go to your Review. Words that pass are checked again after 2 days.', 'คำที่ไม่ผ่านจะเข้าไปใน Review คำที่ผ่านจะถูกเช็กซ้ำอีกครั้งหลังผ่านไป 2 วัน']
    ];
    const box = wwTop(view, 0, 1, () => go('weekly'), false);
    box.innerHTML = `<div class="center" style="padding-top:12px"><div style="font-size:60px">📝</div><h1>Ready for the test?</h1></div>
      <div class="card"><ul class="steps">${lines.map(x => `<li${th}>${esc(lang === 'th' ? x[1] : x[0])}</li>`).join('')}</ul></div>
      ${bottomHtml('Start the test')}`;
    $('[data-next]', box).onclick = () => {
      s.test = { queue: wwQueue(n), pos: 0, ok: {}, miss: {}, retry: false, cur: null, done: false };
      save(); render();
    };
    return;
  }
  wwQuestion(view, s, s.test, 'test');
}
function wwQuestion(view, s, R, mode) {
  const total = R.queue.length, pos = R.pos;
  const it = R.queue[pos];
  if (!R.cur || R.cur.pos !== pos) R.cur = { pos, st: wwStep(s, it), lang: state.settings.helpLang };   // question + language are locked when it first appears
  save();
  const box = wwTop(view, pos, total, wwQuit, true);
  exercise(box, R.cur.st, R.cur.lang, null, ok => {
    const got = R.ok[it.i] || (R.ok[it.i] = []);
    if (ok) { if (!got.includes(it.t)) got.push(it.t); } else R.miss[it.i] = (R.miss[it.i] || 0) + 1;
    R.pos++; R.cur = null;
    if (R.pos >= R.queue.length) {
      if (mode === 'test' && !R.retry) { R.retry = true; R.queue = R.queue.concat(wwRetryItems(s)); }
      if (R.pos >= R.queue.length) { if (mode === 'test') wwFinishTest(s); else wwFinishRecheck(s); }
    }
    save();
  }, () => render(), 'Continue');
}

/* ---------- 3. recheck after 2 days ---------- */
function wwStartRecheck(s) {
  const C = s.recheck;
  if (!C.queue) { C.queue = wwSpread(C.items.map(i => ({ i, t: Math.floor(Math.random() * 3) }))); C.pos = 0; C.cur = null; save(); }
  go('weeklyplay/' + s.id + '/recheck');
}
function wwFinishRecheck(s) {
  const C = s.recheck;
  C.done = true; C.date = todayKey();
  const lockedIdx = C.items.filter(i => (C.ok[i] || []).length >= 1);
  s.locked = lockedIdx.map(i => s.words[i].w);
  C.items.filter(i => !lockedIdx.includes(i)).forEach(i => wwToReview(s.words[i].w));
}
function wwRecheckView(view, s) {
  const C = s.recheck;
  if (!C || (!C.done && C.due > todayKey())) { go('weekly'); return; }
  if (C.done) { wwSummary(view, s); return; }
  if (!C.queue) { C.queue = wwSpread(C.items.map(i => ({ i, t: Math.floor(Math.random() * 3) }))); C.pos = 0; C.cur = null; save(); }
  wwQuestion(view, s, C, 'recheck');
}

/* ---------- summary ---------- */
const wwPlayed = new Set();
function wwSummary(view, s) {
  const kid = state.settings.mode === 'kid', T = s.test;
  if (!T || !T.done) { go('weekly'); return; }
  const n = s.words.length, final = !!(s.recheck && s.recheck.done) || !s.recheck;
  const row = (i, mark) => {
    const e = wwEntry(s.words[i]), rd = wwReadingHtml(e.w);
    return `<div class="wk-row"><span class="wk-mark" aria-hidden="true">${mark}</span>
      <div class="grow"><b>${esc(e.w)}</b>${rd ? ` <span class="wk-read-sm" lang="th">${rd}</span>` : ''}<div class="small muted" lang="th">${esc(e.th)}</div></div>
      <button class="icon-btn" data-say="${esc(e.w)}" aria-label="Hear ${esc(e.w)}">${I.volume}</button></div>`;
  };
  let html;
  if (final && s.recheck) {
    const lockedI = s.words.map((x, i) => i).filter(i => s.locked.includes(s.words[i].w));
    const rest = s.words.map((x, i) => i).filter(i => !lockedI.includes(i));
    html = `<div class="center" style="padding-top:12px"><div style="font-size:64px">${kid ? '🎉' : '🔒'}</div><h1>Locked in ${lockedI.length} of ${n}</h1>
      <p class="muted">${lockedI.length === n ? 'You remembered every word. Great memory!' : 'These words passed the test and the recheck.'}</p></div>
      ${lockedI.length ? `<div class="card"><h3>Locked in 🔒</h3>${lockedI.map(i => row(i, '🔒')).join('')}</div>` : ''}
      ${rest.length ? `<div class="card"><h3>Back to Review 🔁</h3><p class="small muted" style="margin-top:0">These words will come back in your Review tab.</p>${rest.map(i => row(i, '🔁')).join('')}</div>` : ''}`;
  } else {
    html = `<div class="center" style="padding-top:12px"><div style="font-size:64px">${kid ? '🎉' : '🎯'}</div><h1>Test finished</h1>
      <p class="muted">You remembered <b>${T.passed.length} of ${n}</b> words today.${kid ? ' Super memory!' : ''}</p></div>
      ${T.passed.length ? `<div class="card"><h3>Passed ✅</h3>${T.passed.map(i => row(i, '✅')).join('')}
        <p class="small muted" style="margin-bottom:0">${s.recheck ? `Come back on ${esc(wwFmt(s.recheck.due))} for a quick recheck. Pass it to make a word “Locked in”.` : ''}</p></div>` : ''}
      ${T.failed.length ? `<div class="card"><h3>To review 🔁</h3><p class="small muted" style="margin-top:0">These words were added to your Review for tomorrow.</p>${T.failed.map(i => row(i, '🔁')).join('')}</div>` : ''}`;
  }
  view.innerHTML = html + `<button class="btn" id="fin">Done</button>`;
  $$('[data-say]', view).forEach(b => b.onclick = () => TTS.speak(b.dataset.say));
  $('#fin').onclick = () => go('weekly');
  const stage = s.id + (final ? ':final' : ':test');
  if (!wwPlayed.has(stage)) { wwPlayed.add(stage); SFX.play('done'); if (kid) confetti(30); }
}

/* ---------- hooks used by app.js ---------- */
function weeklyRegister() {
  ROUTES.weekly = wwHub;
  ROUTES.weeklyplay = wwPlay;
  NO_TAB_ROUTES.push('weeklyplay');
  TAB_OF.weekly = 'home'; TAB_OF.weeklyplay = 'home';
}
