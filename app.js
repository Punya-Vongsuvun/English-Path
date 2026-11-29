/* English Path — Phase 1
   Screens: Welcome, Placement Test, Result, Home, Learn, Review, Profile
   Data is stored on this iPhone only (localStorage). Everything stays inside the app. */
'use strict';

const APP_VERSION = '3.2.0 (Weekend Words)';
const STORE_KEY = 'englishPath.v1';

const LEVELS = [
  { code: 'A1', name: 'Beginner', desc: 'Understand and use everyday expressions and very basic phrases.', descTh: 'เข้าใจและใช้สำนวนในชีวิตประจำวันและวลีพื้นฐานมาก' },
  { code: 'A2', name: 'Elementary', desc: 'Handle simple, routine tasks and short social exchanges.', descTh: 'จัดการเรื่องง่ายๆ ที่ทำเป็นประจำ และสนทนาสั้นๆ ทางสังคมได้' },
  { code: 'B1', name: 'Intermediate', desc: 'Deal with most everyday situations and describe experiences and plans.', descTh: 'รับมือสถานการณ์ในชีวิตประจำวันได้เกือบทั้งหมด และเล่าประสบการณ์และแผนการได้' },
  { code: 'B2', name: 'Upper-Intermediate', desc: 'Understand complex texts and speak fluently on a wide range of topics.', descTh: 'เข้าใจข้อความที่ซับซ้อน และพูดได้คล่องในหัวข้อที่หลากหลาย' },
  { code: 'C1', name: 'Advanced', desc: 'Use English flexibly and effectively for social, academic and work purposes.', descTh: 'ใช้ภาษาอังกฤษได้อย่างยืดหยุ่นและมีประสิทธิภาพ ทั้งในสังคม การเรียน และการทำงาน' },
  { code: 'C2', name: 'Proficient', desc: 'Understand virtually everything and express yourself precisely.', descTh: 'เข้าใจได้แทบทุกอย่างและแสดงออกได้อย่างแม่นยำ' }
];
const SECTION_NAMES = { vocab: 'Vocabulary', grammar: 'Grammar', reading: 'Reading', listening: 'Listening', speaking: 'Speaking' };
const SECTION_ORDER = ['vocab', 'grammar', 'reading', 'listening', 'speaking'];

/* ================= Icons ================= */
const I = {
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/></svg>',
  book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/></svg>',
  review: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-3-6.7"/><path d="M21 3v6h-6"/></svg>',
  user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/></svg>',
  volume: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>',
  mic: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4"/></svg>',
  rec: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="7"/></svg>',
  stop: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5 10 17l9-10"/></svg>',
  flame: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2s5 4.5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 1-3.5S9 11 10.5 11C10.5 7 12 2 12 2z"/></svg>',
  path: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="19" r="2.5"/><circle cx="18" cy="5" r="2.5"/><path d="M8.5 19H15a3.5 3.5 0 0 0 0-7H9a3.5 3.5 0 0 1 0-7h6.5"/></svg>',
  ear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8.5a6 6 0 1 1 12 0c0 3.5-3 4.5-3 7.5a3 3 0 0 1-6 0"/><path d="M9.5 8.5a2.5 2.5 0 0 1 5 0"/></svg>',
  pen: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>',
  target: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>'
};

/* ================= Helpers ================= */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const pad = n => String(n).padStart(2, '0');
const dateKey = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const todayKey = () => dateKey(new Date());
const yesterdayKey = () => { const d = new Date(); d.setDate(d.getDate() - 1); return dateKey(d); };
const shuffle = arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const fmtMin = sec => { const m = Math.floor(sec / 60); if (m < 60) return `${m} min`; return `${Math.floor(m / 60)} h ${m % 60} min`; };
const fmtDate = iso => { try { return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }); } catch { return iso; } };
const levelByIndex = n => LEVELS[clamp(n, 1, 6) - 1];
const levelIndex = code => LEVELS.findIndex(l => l.code === code) + 1;
const blankify = s => esc(s).replace(/_{3,}/g, '<span class="blank"></span>');

/* ================= Storage ================= */
function defaultState() {
  return {
    version: 1,
    onboarded: false,
    createdAt: new Date().toISOString(),
    settings: { voiceURI: '', rate: 0.9, theme: 'auto', dailyGoal: 15, helpLang: 'en', mode: 'adult', sfx: false },
    speechCheck: { recognition: 'unknown', recorder: 'unknown' },
    placement: { done: false, level: null, overall: null, date: null, sections: {}, history: [] },
    progress: { currentLevel: 'A1' },
    stats: { streak: 0, bestStreak: 0, lastActiveDate: null, secondsByDate: {}, totalSeconds: 0 },
    testSession: null,
    lessons: {},
    vocab: {},
    reviewLog: { date: '', count: 0 },
    activeLesson: null,
    lastResult: null,
    // Phase 2b (new sections only)
    exams: { session: null, lastResult: null },
    rewards: {
      badges: {}, trophies: {}, counters: { reviewed: 0 },
      gifts: { unopened: 0, opened: 0, stickers: [] },
      daily: null, missions: { date: '', list: [], claimed: false }, week: null
    },
    // Phase 6 (new topic only): Weekend Words
    weekly: { sets: {} },
    // Registration (new topic only): one account per device, approved once by the owner
    profile: { name: '', nick: '', registeredAt: null, approved: false }
  };
}
function deepMerge(base, extra) {
  if (!extra || typeof extra !== 'object' || Array.isArray(extra)) return extra === undefined ? base : extra;
  const out = Array.isArray(base) ? base.slice() : { ...base };
  for (const k of Object.keys(extra)) {
    const b = base ? base[k] : undefined;
    out[k] = (b && typeof b === 'object' && !Array.isArray(b) && extra[k] && typeof extra[k] === 'object' && !Array.isArray(extra[k]))
      ? deepMerge(b, extra[k]) : extra[k];
  }
  return out;
}
function loadState() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    return raw ? deepMerge(defaultState(), JSON.parse(raw)) : defaultState();
  } catch { return defaultState(); }
}
let state = loadState();
function save() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); }
  catch { toast('Could not save progress on this device'); }
}
// Ask iOS to keep our data (helps prevent automatic clearing)
try { navigator.storage && navigator.storage.persist && navigator.storage.persist(); } catch { }

/* ================= Theme ================= */
function applyTheme() {
  const t = state.settings.theme;
  document.documentElement.dataset.theme = t;
  const dark = t === 'dark' || (t === 'auto' && window.matchMedia('(prefers-color-scheme: dark)').matches);
  const meta = $('meta[name="theme-color"]');
  if (meta) meta.content = dark ? '#0f1222' : '#f5f6fb';
}
window.matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', applyTheme);

/* ================= Toast & Modal ================= */
let toastTimer;
function toast(msg) {
  const el = $('#toast'); el.textContent = msg; el.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
}
function openModal(html, onMount) {
  const root = $('#modal-root');
  root.innerHTML = `<div class="modal-back"><div class="modal" role="dialog" aria-modal="true">${html}</div></div>`;
  const back = $('.modal-back', root);
  back.addEventListener('click', e => { if (e.target === back) closeModal(); });
  onMount && onMount($('.modal', root));
}
function closeModal() { $('#modal-root').innerHTML = ''; }
function confirmModal({ title, text, okText = 'OK', danger = false, cancelText = 'Cancel' }) {
  return new Promise(resolve => {
    openModal(`<h2>${esc(title)}</h2><p class="muted">${esc(text)}</p>
      <div class="stack"><button class="btn ${danger ? 'danger' : ''}" data-ok>${esc(okText)}</button>
      <button class="btn secondary" data-cancel>${esc(cancelText)}</button></div>`, m => {
      $('[data-ok]', m).onclick = () => { closeModal(); resolve(true); };
      $('[data-cancel]', m).onclick = () => { closeModal(); resolve(false); };
    });
  });
}

/* ================= Speech: text-to-speech (free iPhone voices) ================= */
const TTS = {
  voices: [],
  supported: 'speechSynthesis' in window,
  load() {
    if (!this.supported) return;
    this.voices = speechSynthesis.getVoices().filter(v => /^en([-_]|$)/i.test(v.lang));
    this.voices.sort((a, b) => this.rank(b) - this.rank(a) || a.name.localeCompare(b.name));
  },
  quality(v) { return /premium/i.test(v.name) ? 'Premium' : /enhanced/i.test(v.name) ? 'Enhanced' : ''; },
  rank(v) {
    let r = 0;
    if (/premium/i.test(v.name)) r += 40; else if (/enhanced/i.test(v.name)) r += 30;
    if (/en[-_]US/i.test(v.lang)) r += 6; else if (/en[-_]GB/i.test(v.lang)) r += 5;
    if (/samantha|ava|zoe|evan|daniel|serena|karen|moira/i.test(v.name)) r += 3;
    if (v.localService) r += 1;
    return r;
  },
  current() {
    return this.voices.find(v => v.voiceURI === state.settings.voiceURI) || this.voices[0] || null;
  },
  speak(text, { rate, voice, onend } = {}) {
    if (!this.supported) { toast('Speech is not available on this device'); onend && onend(); return; }
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    const v = voice || this.current();
    if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'en-US';
    u.rate = rate ?? state.settings.rate;
    let done = false;
    const finish = () => { if (!done) { done = true; onend && onend(); } };
    u.onend = finish; u.onerror = finish;
    speechSynthesis.speak(u);
  },
  stop() { if (this.supported) speechSynthesis.cancel(); }
};
if (TTS.supported) {
  TTS.load();
  speechSynthesis.addEventListener?.('voiceschanged', () => { TTS.load(); if (currentRoute === 'welcome' || currentRoute === 'profile') render(); });
}

/* ================= Speech: recognition (Safari, free) ================= */
const ASR = {
  supported: !!(window.SpeechRecognition || window.webkitSpeechRecognition),
  active: null,
  listen({ onresult, onerror, onend }) {
    const R = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!R) { onerror && onerror('not-supported'); return; }
    TTS.stop();
    const r = new R();
    r.lang = 'en-US'; r.interimResults = false; r.maxAlternatives = 3; r.continuous = false;
    let got = false;
    r.onresult = e => { got = true; const a = e.results[0][0]; onresult && onresult(a.transcript, a.confidence); };
    r.onerror = e => { onerror && onerror(e.error || 'error'); };
    r.onend = () => { this.active = null; onend && onend(got); };
    try { r.start(); this.active = r; } catch (e) { onerror && onerror('start-failed'); }
  },
  stop() { try { this.active && this.active.stop(); } catch { } }
};
function asrErrorText(code) {
  if (code === 'not-allowed' || code === 'service-not-allowed') return 'Speech check is not allowed here. Use Record & Play instead, or allow Microphone and Speech Recognition for Safari in iPhone Settings.';
  if (code === 'no-speech') return "I didn't hear anything. Try again and speak clearly.";
  if (code === 'not-supported') return 'Speech check is not supported here. Use Record & Play instead.';
  return 'Speech check did not work this time. Try again, or use Record & Play.';
}

/* ================= Recorder (record your voice and play back) ================= */
const Recorder = {
  supported: !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder),
  rec: null, stream: null, chunks: [], url: null,
  async start() {
    TTS.stop();
    this.stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    let opts;
    if (MediaRecorder.isTypeSupported) {
      if (MediaRecorder.isTypeSupported('audio/mp4')) opts = { mimeType: 'audio/mp4' };
      else if (MediaRecorder.isTypeSupported('audio/webm')) opts = { mimeType: 'audio/webm' };
    }
    this.rec = new MediaRecorder(this.stream, opts);
    this.chunks = [];
    this.rec.ondataavailable = e => { if (e.data && e.data.size) this.chunks.push(e.data); };
    this.rec.start();
  },
  stop() {
    return new Promise(resolve => {
      if (!this.rec || this.rec.state !== 'recording') { resolve(this.url); return; }
      this.rec.onstop = () => {
        const blob = new Blob(this.chunks, { type: this.rec.mimeType || 'audio/mp4' });
        if (this.url) URL.revokeObjectURL(this.url);
        this.url = URL.createObjectURL(blob);
        this.stream && this.stream.getTracks().forEach(t => t.stop());
        resolve(this.url);
      };
      this.rec.stop();
    });
  },
  play() { if (this.url) { TTS.stop(); new Audio(this.url).play().catch(() => toast('Could not play the recording')); } },
  reset() { if (this.url) URL.revokeObjectURL(this.url); this.url = null; }
};

/* Compare what was heard with the target sentence, word by word */
const normWord = w => w.toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z0-9']/g, '');
function compareWords(target, heard) {
  const tokens = target.split(/\s+/).filter(Boolean);
  const t = tokens.map(normWord);
  const h = heard.split(/\s+/).map(normWord).filter(Boolean);
  const n = t.length, m = h.length;
  const dp = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--)
    dp[i][j] = (t[i] && t[i] === h[j]) ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const hit = new Array(n).fill(false);
  let i = 0, j = 0;
  while (i < n && j < m) {
    if (t[i] && t[i] === h[j]) { hit[i] = true; i++; j++; }
    else if (dp[i + 1][j] >= dp[i][j + 1]) i++; else j++;
  }
  const counted = t.filter(Boolean).length || 1;
  const matched = hit.filter((x, k) => x && t[k]).length;
  return { tokens, hit, score: Math.round(matched / counted * 100) };
}
function wordsHtml(res) {
  return `<div class="words">${res.tokens.map((w, k) => `<span class="${res.hit[k] ? 'hit' : 'miss'}">${esc(w)}</span>`).join(' ')}</div>`;
}

/* Speaking feedback: confidence label, tap a missed word to practise it */
const confLabel = c => !(c > 0) ? null : c >= 0.85 ? ['Clear', 'ok'] : c >= 0.6 ? ['Mostly clear', 'mid'] : ['Hard to hear', 'low'];
function speakWordsHtml(res) {
  return `<div class="words">${res.tokens.map((w, k) => !normWord(w) ? `<span>${esc(w)}</span>`
    : res.hit[k] ? `<span class="hit">${esc(w)}</span>`
    : `<button type="button" class="miss" data-w="${esc(w)}" aria-label="Practise the word ${esc(w)}">${esc(w)}</button>`).join(' ')}</div>`;
}
const reviewKeysFor = word => { const idx = wordIndex(); return Object.keys(state.vocab).filter(k => idx[k] && idx[k].w.w.toLowerCase() === word); };
function bindWordPractice(res) {
  const panel = $('[data-sp="wpanel"]', res);
  $$('.words button.miss', res).forEach(b => b.onclick = () => {
    const word = normWord(b.dataset.w), keys = reviewKeysFor(word);
    panel.innerHTML = `<div class="wpanel"><b style="font-size:20px">${esc(word)}</b>
      <div class="row" style="flex-wrap:wrap;margin-top:8px">
        <button class="btn small secondary" data-wp="say">${I.volume} Normal</button>
        <button class="btn small secondary" data-wp="slow">${I.volume} Slow</button>
        <button class="btn small" data-wp="try">${I.mic} Say this word</button>
        ${keys.length ? '<button class="btn small secondary" data-wp="rev">Add to Review</button>' : ''}
      </div><p class="small" data-wp="out" style="margin:8px 0 0"></p></div>`;
    const out = $('[data-wp="out"]', panel), tryBtn = $('[data-wp="try"]', panel);
    $('[data-wp="say"]', panel).onclick = () => TTS.speak(word);
    $('[data-wp="slow"]', panel).onclick = () => TTS.speak(word, { rate: 0.6 });
    tryBtn.onclick = () => {
      if (!ASR.supported) { out.textContent = asrErrorText('not-supported'); return; }
      tryBtn.disabled = true; out.innerHTML = '<span class="rec-dot"></span> Listening…';
      ASR.listen({
        onresult: text => { out.innerHTML = compareWords(word, text).score === 100 ? '✅ Got it!' : `Heard “${esc(text)}”. Listen again and try once more.`; },
        onerror: code => { out.textContent = asrErrorText(code); },
        onend: () => { tryBtn.disabled = false; }
      });
    };
    const rev = $('[data-wp="rev"]', panel);
    if (rev) rev.onclick = () => {
      const t = todayKey();
      keys.forEach(k => { const v = state.vocab[k]; if (v) { v.box = 1; v.due = addDays(t, 1); v.last = t; } });
      save(); rev.disabled = true; rev.textContent = 'Added to Review ✓'; toast('Added to Review for tomorrow');
    };
  });
}

/* Reusable speaking block: Listen / Speak (check) / Record & Play */
function speakingBlock(sentence, lang) {
  const th = lang === 'th';
  return `
  <div class="card">
    <p class="muted small" style="margin:0 0 6px"${th ? ' lang="th"' : ''}>${th ? 'พูดประโยคนี้' : 'Say this sentence'}</p>
    <div class="target-sentence">${esc(sentence)}</div>
    <div class="row" style="margin-top:14px; flex-wrap:wrap">
      <button class="btn small secondary" data-sp="listen">${I.volume} Listen</button>
      <button class="btn small" data-sp="speak">${I.mic} Speak</button>
    </div>
    <div data-sp="result" style="margin-top:12px"></div>
  </div>
  <div class="card">
    <h3${th ? ' lang="th"' : ''}>${th ? 'อัดเสียงแล้วเทียบ' : 'Record &amp; compare'}</h3>
    <p class="muted small" style="margin-top:0"${th ? ' lang="th"' : ''}>${th ? 'อัดเสียงตัวเอง แล้วเล่นย้อนฟังเทียบกับเสียงต้นฉบับ' : 'Record yourself, then play it back and compare with the original voice.'}</p>
    <div class="row" style="flex-wrap:wrap">
      <button class="btn small" data-sp="rec">${I.rec} Record</button>
      <button class="btn small secondary" data-sp="playme" disabled>${I.play} My voice</button>
      <button class="btn small secondary" data-sp="listen2">${I.volume} Original</button>
    </div>
    <p class="small muted" data-sp="recstate" style="margin-bottom:0"></p>
  </div>`;
}
function bindSpeaking(root, sentence, onScore) {
  const res = $('[data-sp="result"]', root);
  const speakBtn = $('[data-sp="speak"]', root);
  const recBtn = $('[data-sp="rec"]', root);
  const playMe = $('[data-sp="playme"]', root);
  const recState = $('[data-sp="recstate"]', root);
  $('[data-sp="listen"]', root).onclick = () => TTS.speak(sentence);
  $('[data-sp="listen2"]', root).onclick = () => TTS.speak(sentence);
  if (Recorder.url) playMe.disabled = false;

  speakBtn.onclick = () => {
    if (!ASR.supported) { res.innerHTML = `<p class="small muted">${esc(asrErrorText('not-supported'))}</p>`; state.speechCheck.recognition = 'no'; save(); return; }
    speakBtn.disabled = true;
    res.innerHTML = `<p class="small"><span class="rec-dot"></span> Listening… speak now</p>`;
    ASR.listen({
      onresult: (text, conf) => {
        const r = compareWords(sentence, text), cl = confLabel(conf);
        res.innerHTML = `${speakWordsHtml(r)}<p class="small" style="margin:8px 0 0"><b>${r.score}%</b> of words recognised${cl ? ` · <span class="conf ${cl[1]}">${cl[0]}</span>` : ''} · heard: “${esc(text)}”</p>
          ${r.hit.some((h, k) => !h && normWord(r.tokens[k])) ? '<p class="small muted" style="margin:4px 0 0">Tap a red word to practise it.</p>' : ''}
          <p class="small muted" style="margin:4px 0 0">This is an estimate — iPhone sometimes auto-corrects words.</p>
          <div data-sp="wpanel"></div>`;
        bindWordPractice(res);
        state.speechCheck.recognition = 'yes'; save();
        onScore && onScore(r.score);
      },
      onerror: code => {
        res.innerHTML = `<p class="small muted">${esc(asrErrorText(code))}</p>`;
        if (code === 'not-allowed' || code === 'service-not-allowed') { state.speechCheck.recognition = 'no'; save(); }
      },
      onend: () => { speakBtn.disabled = false; }
    });
  };

  let recording = false;
  recBtn.onclick = async () => {
    if (!Recorder.supported) { recState.textContent = 'Recording is not supported on this device.'; state.speechCheck.recorder = 'no'; save(); return; }
    if (!recording) {
      try {
        await Recorder.start();
        recording = true;
        recBtn.innerHTML = `${I.stop} Stop`;
        recState.innerHTML = '<span class="rec-dot"></span> Recording…';
      } catch {
        recState.textContent = 'Microphone access was not allowed. Allow Microphone for Safari in iPhone Settings.';
        state.speechCheck.recorder = 'no'; save();
      }
    } else {
      recording = false;
      await Recorder.stop();
      recBtn.innerHTML = `${I.rec} Record again`;
      recState.textContent = 'Recorded. Tap “My voice” to listen.';
      playMe.disabled = false;
      state.speechCheck.recorder = 'yes'; save();
    }
  };
  playMe.onclick = () => Recorder.play();
}

/* ================= Study time & streak ================= */
let lastInteract = Date.now();
['pointerdown', 'keydown', 'touchstart'].forEach(ev => addEventListener(ev, () => { lastInteract = Date.now(); }, { passive: true }));
function addStudySeconds(sec) {
  const st = state.stats, today = todayKey();
  st.secondsByDate[today] = (st.secondsByDate[today] || 0) + sec;
  st.totalSeconds += sec;
  if (st.lastActiveDate !== today) {
    st.streak = st.lastActiveDate === yesterdayKey() ? st.streak + 1 : 1;
    st.bestStreak = Math.max(st.bestStreak, st.streak);
    st.lastActiveDate = today;
  }
  const keys = Object.keys(st.secondsByDate).sort();
  while (keys.length > 400) delete st.secondsByDate[keys.shift()];
  save();
}
setInterval(() => {
  if (document.visibilityState === 'visible' && state.onboarded && Date.now() - lastInteract < 120000) {
    addStudySeconds(15);
    if (currentRoute === 'home') updateHomeRing();
  }
}, 15000);
function currentStreak() {
  const st = state.stats;
  return (st.lastActiveDate === todayKey() || st.lastActiveDate === yesterdayKey()) ? st.streak : 0;
}
const todaySeconds = () => state.stats.secondsByDate[todayKey()] || 0;

/* ================= Router ================= */
let currentRoute = '';
const ROUTES = {};
const NO_TAB_ROUTES = ['register', 'welcome', 'test', 'result', 'lesson', 'done', 'exam', 'examresult'];
const TAB_OF = { level: 'learn', unit: 'learn' };
function go(route) { if (location.hash === '#/' + route) render(); else location.hash = '#/' + route; }
function render() {
  TTS.stop(); ASR.stop();
  const parts = ((location.hash || '').replace(/^#\/?/, '') || 'home').split('/');
  let r = parts[0], args = parts.slice(1);
  if (!ROUTES[r]) { r = 'home'; args = []; }
  if (!state.profile.approved) { r = 'register'; args = []; }   // nothing opens until the owner has approved this device
  else if (!state.onboarded && !['welcome', 'test', 'result'].includes(r)) { r = 'welcome'; args = []; }
  if (state.onboarded) checkRewards();
  TAB_OF.rewards = state.settings.mode === 'kid' ? 'home' : 'profile';
  currentRoute = r;
  document.body.classList.toggle('no-tabs', NO_TAB_ROUTES.includes(r));
  $$('.tab').forEach(t => t.classList.toggle('active', t.dataset.route === (TAB_OF[r] || r)));
  const view = $('#view');
  view.innerHTML = '';
  ROUTES[r](view, args);
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', render);

/* Safety: never leave the app through a link */
document.addEventListener('click', e => {
  const a = e.target.closest && e.target.closest('a[href]');
  if (!a) return;
  const url = new URL(a.href, location.href);
  if (url.origin !== location.origin || a.target === '_blank') { e.preventDefault(); toast('External links are disabled in English Path'); }
});

/* ================= Registration (first run, once; owner approval) ================= */
// SHA-256 of 'englishpath-owner:' + the owner's code. The code itself is not stored in the app.
// This is a simple on-device gate: there is no server, so it is not strong security.
const OWNER_CODE_HASH = '486067e6d1cf9d8373957168948ece8c347cae178d2bbfc4a808baa6baf800af';
async function ownerCodeOk(code) {
  if (!(window.crypto && crypto.subtle)) return null;
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('englishpath-owner:' + code));
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('') === OWNER_CODE_HASH;
}
const nickName = () => state.profile.nick || '';
ROUTES.register = view => {
  const P = state.profile;
  if (!P.registeredAt) {
    view.innerHTML = `
      <div class="welcome-hero" style="padding-top:20px">
        <div class="app-logo">${I.path}</div>
        <h1${hlAttr()}>${hl('Create your account', 'สร้างบัญชีของคุณ')}</h1>
        <p class="muted"${hlAttr()}>${hl('You only do this once on this device.', 'ทำเพียงครั้งเดียวบนอุปกรณ์เครื่องนี้')}</p>
      </div>
      <div class="card">
        <div class="field"><label for="rg-name"${hlAttr()}>${hl('Your name', 'ชื่อของคุณ')}</label><input type="text" id="rg-name" maxlength="40" autocomplete="off" placeholder="${hl('Full name', 'ชื่อ-นามสกุล')}"></div>
        <div class="field"><label for="rg-nick"${hlAttr()}>${hl('Name we call you', 'ชื่อที่เราใช้เรียกคุณ')}</label><input type="text" id="rg-nick" maxlength="20" autocomplete="off" placeholder="${hl('Nickname', 'ชื่อเล่น')}"></div>
        <p class="small muted" id="rg-err" style="color:var(--bad);min-height:1.2em;margin:0"></p>
      </div>
      <button class="btn" id="rg-go"${hlAttr()}>${hl('Continue', 'ต่อไป')}</button>`;
    view.insertAdjacentHTML('afterbegin', langRowHtml());
    bindLangChip(view, ['#rg-name', '#rg-nick']);
    $('#rg-go').onclick = () => {
      const name = $('#rg-name').value.trim().replace(/\s+/g, ' '), nick = $('#rg-nick').value.trim().replace(/\s+/g, ' ');
      if (!name || !nick) { $('#rg-err').textContent = hl('Please fill in both names.', 'กรุณากรอกทั้งสองช่อง'); return; }
      P.name = name; P.nick = nick; P.registeredAt = new Date().toISOString(); save(); render();
    };
    return;
  }
  view.innerHTML = `
    <div class="welcome-hero" style="padding-top:20px">
      <div class="app-logo">${I.check}</div>
      <h1${hlAttr()}>${hl('Waiting for approval', 'รอการอนุมัติ')}</h1>
      <p class="muted"${hlAttr()}>${hl(`Hi ${esc(P.nick)}! The owner of English Path needs to approve this device. Ask the owner to enter the approval code.`, `สวัสดี ${esc(P.nick)}! เจ้าของ English Path ต้องอนุมัติอุปกรณ์เครื่องนี้ กรุณาให้เจ้าของใส่รหัสอนุมัติ`)}</p>
    </div>
    <div class="card">
      <div class="field"><label for="rg-code"${hlAttr()}>${hl('Approval code', 'รหัสอนุมัติ')}</label><input type="text" id="rg-code" inputmode="numeric" pattern="[0-9]*" maxlength="12" autocomplete="off" placeholder="${hl('Owner code', 'รหัสของเจ้าของ')}"></div>
      <p class="small muted" id="rg-err" style="color:var(--bad);min-height:1.2em;margin:0"></p>
    </div>
    <div class="stack"><button class="btn" id="rg-ok"${hlAttr()}>${hl('Approve', 'อนุมัติ')}</button></div>`;
  view.insertAdjacentHTML('afterbegin', langRowHtml());
  bindLangChip(view, ['#rg-code']);
  $('#rg-ok').onclick = async () => {
    const r = await ownerCodeOk($('#rg-code').value.trim());
    if (r === null) { $('#rg-err').textContent = hl('Approval needs a secure connection (https).', 'การอนุมัติต้องใช้การเชื่อมต่อที่ปลอดภัย (https)'); return; }
    if (!r) { $('#rg-err').textContent = hl('That code is not correct.', 'รหัสไม่ถูกต้อง'); return; }
    P.approved = true; save(); welcomeStep = 0; go(state.onboarded ? 'home' : 'welcome');
  };
};

/* ================= Welcome (first-run setup) ================= */
let welcomeStep = 0;
ROUTES.welcome = view => {
  const dots = `<div class="dots">${[0, 1, 2, 3, 4].map(i => `<i class="${i === welcomeStep ? 'on' : ''}"></i>`).join('')}</div>`;
  if (welcomeStep === 0) {
    view.innerHTML = `
      <div class="welcome-hero">
        <div class="app-logo">${I.path}</div>
        <h1>English <span class="grad-text">Path</span></h1>
        <p${hlAttr()}><b>${hl('Welcome', 'ยินดีต้อนรับ')}, ${esc(nickName())}!</b></p>
        <p class="muted"${hlAttr()}>${hl('Improve your English step by step, from A1 to C2 — the CEFR international standard.', 'พัฒนาภาษาอังกฤษของคุณทีละขั้น ตั้งแต่ A1 ถึง C2 ตามมาตรฐานสากล CEFR')}</p>
      </div>
      <div class="card">
        <div class="feature"><div class="fi">${I.target}</div><div><b>Placement test</b><div class="muted small"${hlAttr()}>${hl('Find the right level to start.', 'หาระดับที่เหมาะสมเพื่อเริ่มเรียน')}</div></div></div>
        <div class="feature"><div class="fi">${I.ear}</div><div><b${hlAttr()}>${hl('Listen, read, write &amp; speak', 'ฟัง อ่าน เขียน และพูด')}</b><div class="muted small"${hlAttr()}>${hl('Practise all four skills in every unit.', 'ฝึกครบทั้ง 4 ทักษะในทุกหน่วย')}</div></div></div>
        <div class="feature"><div class="fi">${I.check}</div><div><b>Level exams</b><div class="muted small"${hlAttr()}>${hl('Pass an exam to move up to the next level.', 'สอบผ่านเพื่อเลื่อนไประดับถัดไป')}</div></div></div>
      </div>
      ${dots}
      <button class="btn" id="next"${hlAttr()}>${hl('Get Started', 'เริ่มต้นใช้งาน')}</button>`;
    $('#next').onclick = () => { welcomeStep = 1; render(); };
  } else if (welcomeStep === 1) {
    const m = state.settings.mode;
    view.innerHTML = `
      <h1${hlAttr()}>${hl('Who is learning?', 'ใครเป็นผู้เรียน?')}</h1>
      <p class="muted"${hlAttr()}>${hl('Lessons and exams are the same for both. You can change this later in Profile.', 'บทเรียนและข้อสอบเหมือนกันทั้งสองแบบ เปลี่ยนภายหลังได้ใน Profile')}</p>
      <button class="list-item ${m === 'adult' ? 'current' : ''}" data-mode="adult"><div class="level-badge" style="font-size:30px">🙂</div>
        <div class="grow"><b${hlAttr()}>${hl('Adult', 'ผู้ใหญ่')}</b><div class="small muted"${hlAttr()}>${hl('Clean look · English help · 15-minute daily goal', 'หน้าตาเรียบง่าย · ตัวช่วยภาษาอังกฤษ · เป้าหมายรายวัน 15 นาที')}</div></div></button>
      <button class="list-item ${m === 'kid' ? 'current' : ''}" data-mode="kid"><div class="level-badge" style="font-size:30px">🧒</div>
        <div class="grow"><b${hlAttr()}>${hl('Kid', 'เด็ก')}</b><div class="small muted"${hlAttr()}>${hl('Bigger buttons · Thai help · fun sounds · 10-minute daily goal', 'ปุ่มใหญ่ขึ้น · ตัวช่วยภาษาไทย · เสียงสนุก · เป้าหมายรายวัน 10 นาที')}</div></div></button>
      ${dots}
      <div class="stack"><button class="btn" id="next"${hlAttr()}>${hl('Continue', 'ต่อไป')}</button>
      <button class="btn ghost" id="back"${hlAttr()}>${hl('Back', 'ย้อนกลับ')}</button></div>`;
    $$('[data-mode]', view).forEach(b => b.onclick = () => { setMode(b.dataset.mode); render(); });
    $('#next').onclick = () => { welcomeStep = 2; render(); };
    $('#back').onclick = () => { welcomeStep = 0; render(); };
  } else if (welcomeStep === 2) {
    view.innerHTML = `
      <h1${hlAttr()}>${hl('Choose a voice', 'เลือกเสียง')}</h1>
      <p class="muted"${hlAttr()}>${hl('This voice reads all listening exercises. Tap a voice to hear it.', 'เสียงนี้ใช้อ่านแบบฝึกฟังทั้งหมด แตะที่เสียงเพื่อฟังตัวอย่าง')}</p>
      ${voicePickerHtml()}
      ${rateFieldHtml()}
      ${voiceGuideHtml()}
      ${dots}
      <div class="stack"><button class="btn" id="next"${hlAttr()}>${hl('Continue', 'ต่อไป')}</button>
      <button class="btn ghost" id="back"${hlAttr()}>${hl('Back', 'ย้อนกลับ')}</button></div>`;
    bindVoicePicker(view); bindRateField(view);
    $('#next').onclick = () => { welcomeStep = 3; render(); };
    $('#back').onclick = () => { welcomeStep = 1; render(); };
  } else if (welcomeStep === 3) {
    const s = 'Hello, I am ready to learn English.';
    view.innerHTML = `
      <h1${hlAttr()}>${hl('Microphone check', 'ตรวจไมโครโฟน')}</h1>
      <p class="muted"${hlAttr()}>${hl(`Tap <b>Speak</b> and read the sentence. If Speak doesn't work on your iPhone, use <b>Record</b> instead — both are free.`, 'แตะ <b>Speak</b> แล้วอ่านประโยคนี้ ถ้า Speak ใช้ไม่ได้บน iPhone ให้ใช้ <b>Record</b> แทน — ใช้ฟรีทั้งคู่')}</p>
      ${speakingBlock(s, state.settings.helpLang)}
      ${dots}
      <div class="stack"><button class="btn" id="next"${hlAttr()}>${hl('Continue', 'ต่อไป')}</button>
      <button class="btn ghost" id="back"${hlAttr()}>${hl('Back', 'ย้อนกลับ')}</button></div>`;
    bindSpeaking(view, s);
    $('#next').onclick = () => { ASR.stop(); Recorder.stop(); welcomeStep = 4; render(); };
    $('#back').onclick = () => { welcomeStep = 2; render(); };
  } else {
    view.innerHTML = `
      <div class="welcome-hero" style="padding-top:20px">
        <div class="app-logo">${I.target}</div>
        <h1${hlAttr()}>${hl('Find your level', 'หาระดับของคุณ')}</h1>
        <p class="muted"${hlAttr()}>${hl('30 questions · about 15–20 minutes', '30 ข้อ · ประมาณ 15–20 นาที')}<br>Vocabulary · Grammar · Reading · Listening · Speaking</p>
      </div>
      <div class="card small">
        <ul class="steps">
          <li${hlAttr()}>${hl('Questions get harder or easier depending on your answers.', 'ข้อสอบจะยากขึ้นหรือง่ายลงตามคำตอบของคุณ')}</li>
          <li${hlAttr()}>${hl('Listening questions can be played <b>twice</b>.', 'ข้อสอบฟังเล่นเสียงได้ <b>2 ครั้ง</b>')}</li>
          <li${hlAttr()}>${hl('Speaking is practice only and is not scored.', 'การพูดเป็นการฝึก ไม่มีคะแนน')}</li>
          <li${hlAttr()}>${hl('You can stop and continue later.', 'หยุดแล้วกลับมาทำต่อทีหลังได้')}</li>
        </ul>
      </div>
      ${dots}
      <div class="stack"><button class="btn" id="start">Start Placement Test</button>
      <button class="btn secondary" id="skip"${hlAttr()}>${hl('Skip — start at A1', 'ข้าม — เริ่มที่ A1')}</button>
      <button class="btn ghost" id="back"${hlAttr()}>${hl('Back', 'ย้อนกลับ')}</button></div>`;
    $('#start').onclick = () => { state.onboarded = true; save(); startPlacement(); };
    $('#skip').onclick = () => { state.onboarded = true; state.progress.currentLevel = 'A1'; save(); welcomeStep = 0; go('home'); };
    $('#back').onclick = () => { welcomeStep = 3; render(); };
  }
  view.insertAdjacentHTML('afterbegin', `<div class="row" style="justify-content:flex-end">${langChipHtml()}</div>`);
  bindLangChip(view);
};

/* ---- Voice settings UI (used in Welcome and Profile) ---- */
function voicePickerHtml() {
  if (!TTS.supported) return `<div class="card"><p class="muted"${hlAttr()}>${hl('Speech is not available on this device.', 'อุปกรณ์นี้ไม่รองรับเสียงพูด')}</p></div>`;
  if (!TTS.voices.length) return `<div class="card"><p class="muted"${hlAttr()}>${hl('Loading voices… If nothing appears, close and reopen the app.', 'กำลังโหลดเสียง… ถ้าไม่มีอะไรขึ้น ให้ปิดแล้วเปิดแอปใหม่')}</p></div>`;
  const cur = TTS.current();
  const list = TTS.voices.slice(0, 12).map(v => `
    <button class="voice-opt ${cur && v.voiceURI === cur.voiceURI ? 'on' : ''}" data-voice="${esc(v.voiceURI)}">
      <span class="icon-btn" style="width:38px;height:38px">${I.volume}</span>
      <span class="grow"><b>${esc(v.name.replace(/\s*\((enhanced|premium)\)/i, ''))}</b>${TTS.quality(v) ? `<span class="tag">${TTS.quality(v)}</span>` : ''}
      <div class="small muted">${esc(v.lang)}</div></span>
      ${cur && v.voiceURI === cur.voiceURI ? `<span style="color:var(--p1)">${I.check}</span>` : ''}
    </button>`).join('');
  return `<div>${list}</div>`;
}
function bindVoicePicker(root) {
  $$('[data-voice]', root).forEach(b => b.onclick = () => {
    state.settings.voiceURI = b.dataset.voice; save();
    $$('[data-voice]', root).forEach(x => x.classList.toggle('on', x === b));
    TTS.speak('Hello! This is how I sound. Let\'s learn English together.');
  });
}
function rateFieldHtml() {
  return `<div class="card"><div class="row between"><b${hlAttr()}>${hl('Speech speed', 'ความเร็วเสียง')}</b><span class="chip" id="rate-val">${state.settings.rate.toFixed(2)}×</span></div>
    <input type="range" id="rate" min="0.6" max="1.2" step="0.05" value="${state.settings.rate}" aria-label="Speech speed">
    <div class="row between small muted"${hlAttr()}><span>${hl('Slower', 'ช้ากว่า')}</span><span>${hl('Natural', 'ธรรมชาติ')}</span></div></div>`;
}
function bindRateField(root) {
  const r = $('#rate', root); if (!r) return;
  r.oninput = () => { state.settings.rate = parseFloat(r.value); $('#rate-val', root).textContent = state.settings.rate.toFixed(2) + '×'; };
  r.onchange = () => { save(); TTS.speak('This is the new speed.'); };
}
function voiceGuideHtml() {
  return `<div class="card">
    <h3${hlAttr()}>${hl('Get a better voice (free)', 'ดาวน์โหลดเสียงที่ดีกว่า (ฟรี)')}</h3>
    <p class="small muted" style="margin:0"${hlAttr()}>${hl('If the voice sounds robotic, download a high-quality voice on your iPhone:', 'ถ้าเสียงฟังดูเหมือนหุ่นยนต์ ให้ดาวน์โหลดเสียงคุณภาพสูงบน iPhone:')}</p>
    <ol class="steps small">
      <li${hlAttr()}>${hl('Open <b>Settings</b> → <b>Accessibility</b> → <b>Spoken Content</b> → <b>Voices</b>', 'เปิด <b>Settings</b> → <b>Accessibility</b> → <b>Spoken Content</b> → <b>Voices</b>')}</li>
      <li${hlAttr()}>${hl('Choose <b>English</b>, then a voice marked <b>Enhanced</b> or <b>Premium</b> (e.g. Ava, Samantha, Daniel)', 'เลือก <b>English</b> แล้วเลือกเสียงที่มีป้าย <b>Enhanced</b> หรือ <b>Premium</b> (เช่น Ava, Samantha, Daniel)')}</li>
      <li${hlAttr()}>${hl('Tap download, then come back and pick it here', 'แตะดาวน์โหลด แล้วกลับมาเลือกเสียงนั้นที่นี่')}</li>
    </ol></div>`;
}

/* ================= Placement Test ================= */
function startPlacement() {
  state.testSession = {
    startedAt: new Date().toISOString(),
    index: 0,
    levelBySection: { vocab: 2, grammar: 2, reading: 2, listening: 2 },
    used: [],
    answers: [],
    currentId: null,
    order: null,
    plays: 0,
    speakingScores: []
  };
  save();
  go('test');
}
function pickQuestion(section, target, used) {
  const pool = PLACEMENT_BANK.filter(q => q.s === section && !used.includes(q.id));
  if (!pool.length) return null;
  const best = Math.min(...pool.map(q => Math.abs(q.l - target)));
  const near = pool.filter(q => Math.abs(q.l - target) === best);
  return near[Math.floor(Math.random() * near.length)];
}
ROUTES.test = view => {
  const S = state.testSession;
  if (!S) { go(state.onboarded ? 'home' : 'welcome'); return; }
  const total = PLACEMENT_PLAN.length;
  if (S.index >= total) { finishPlacement(); return; }
  const section = PLACEMENT_PLAN[S.index];
  const partNo = SECTION_ORDER.indexOf(section) + 1;
  const top = `
    <div class="test-top">
      <button class="icon-btn" id="quit" aria-label="Stop test">${I.close}</button>
      <div class="bar"><i style="width:${Math.round(S.index / total * 100)}%"></i></div>
      <span class="small muted">${S.index + 1}/${total}</span>
    </div>
    <span class="chip">Part ${partNo} of 5 · ${SECTION_NAMES[section]}</span>`;

  if (section === 'speaking') {
    const sIdx = S.index - PLACEMENT_PLAN.indexOf('speaking');
    const sentence = PLACEMENT_SPEAKING[sIdx];
    view.innerHTML = `${top}
      <p class="q-text">Read the sentence aloud.</p>
      <p class="small muted" style="margin-top:-8px">Practice only — not scored.</p>
      ${speakingBlock(sentence)}
      <div class="sticky-bottom"><button class="btn" id="next">${S.index === total - 1 ? 'Finish' : 'Next'}</button></div>`;
    bindSpeaking(view, sentence, sc => { S.speakingScores[sIdx] = sc; save(); });
    $('#next').onclick = () => { ASR.stop(); Recorder.stop(); S.index++; save(); render(); };
    bindQuit(view);
    return;
  }

  // Multiple-choice question
  let q = S.currentId && PLACEMENT_BANK.find(x => x.id === S.currentId);
  if (!q || q.s !== section) {
    // Reading & Listening start from the level shown in Vocabulary + Grammar
    if ((section === 'reading' || section === 'listening') && !S.answers.some(a => a.s === section)) {
      const e = ['vocab', 'grammar'].map(s => sectionEstimate(S.answers.filter(a => a.s === s))).filter(x => x !== null);
      if (e.length) S.levelBySection[section] = clamp(Math.floor(e.reduce((a, b) => a + b, 0) / e.length), 1, 6);
    }
    q = pickQuestion(section, S.levelBySection[section], S.used);
    if (!q) { S.index++; save(); render(); return; }
    S.currentId = q.id; S.order = shuffle(q.o.map((_, i) => i)); S.plays = 0; save();
  }
  const keys = ['A', 'B', 'C', 'D'];
  const opts = S.order.map((oi, k) => `<button class="option" data-oi="${oi}"><span class="key">${keys[k]}</span><span>${esc(q.o[oi])}</span></button>`).join('');

  let body = '';
  if (q.s === 'reading') {
    body = `<p class="small muted" style="margin:14px 0 6px">Read the text.</p><div class="passage">${esc(q.p)}</div><p class="q-text">${esc(q.q)}</p>`;
  } else if (q.s === 'listening') {
    body = `<p class="small muted center" style="margin:14px 0 0">Listen and answer. You can play it twice.</p>
      <button class="play-big" id="play" aria-label="Play audio">${I.play}</button>
      <p class="center small muted" id="plays">${2 - S.plays} play${2 - S.plays === 1 ? '' : 's'} left</p>
      <p class="q-text">${esc(q.q)}</p>`;
  } else {
    body = `<p class="q-text">${blankify(q.q)}</p>`;
  }
  view.innerHTML = `${top}${body}<div>${opts}</div>
    <div class="sticky-bottom"><button class="btn" id="next" disabled>Next</button></div>`;

  let chosen = null;
  $$('.option', view).forEach(b => b.onclick = () => {
    chosen = parseInt(b.dataset.oi, 10);
    $$('.option', view).forEach(x => x.classList.toggle('selected', x === b));
    $('#next').disabled = false;
  });
  if (q.s === 'listening') {
    const btn = $('#play');
    const upd = () => { $('#plays').textContent = `${Math.max(0, 2 - S.plays)} play${2 - S.plays === 1 ? '' : 's'} left`; btn.disabled = S.plays >= 2; btn.style.opacity = S.plays >= 2 ? .45 : 1; };
    upd();
    btn.onclick = () => {
      if (S.plays >= 2) return;
      S.plays++; save(); upd();
      btn.classList.add('playing');
      TTS.speak(q.t, { onend: () => btn.classList.remove('playing') });
    };
  }
  $('#next').onclick = () => {
    if (chosen === null) return;
    TTS.stop();
    const correct = chosen === q.a;
    S.answers.push({ id: q.id, s: q.s, l: q.l, correct });
    S.used.push(q.id);
    S.levelBySection[q.s] = clamp(q.l + (correct ? 1 : -1), 1, 6);
    S.currentId = null; S.order = null; S.plays = 0;
    S.index++;
    save(); render();
  };
  bindQuit(view);
};
function bindQuit(view) {
  $('#quit', view).onclick = async () => {
    const ok = await confirmModal({ title: 'Stop the test?', text: 'Your answers are saved. You can continue later from Home.', okText: 'Stop for now' });
    if (ok) { TTS.stop(); ASR.stop(); go('home'); }
  };
}
/* Level estimate for one skill (simple item-response model, allows for 25% guessing).
   Finds the ability 0–6 that best explains all right/wrong answers.
   Result: below 1 = Pre-A1, 1 = A1 … 6 = C2 */
function sectionEstimate(answers) {
  if (!answers.length) return null;
  let best = 0, bestLL = -Infinity;
  for (let th = 0; th <= 6.0001; th += 0.25) {
    let ll = 0;
    for (const a of answers) {
      const p = 0.25 + 0.75 / (1 + Math.exp(-2 * (th - a.l + 0.5)));
      ll += Math.log(a.correct ? p : 1 - p);
    }
    if (ll > bestLL + 1e-9) { bestLL = ll; best = th; }
  }
  return best;
}
function finishPlacement() {
  const S = state.testSession;
  const sections = {};
  const ests = [];
  ['vocab', 'grammar', 'reading', 'listening'].forEach(sec => {
    const ans = S.answers.filter(a => a.s === sec);
    const est = sectionEstimate(ans);
    if (est !== null) ests.push(est);
    sections[sec] = {
      estimate: est,
      level: est === null ? null : (est + 0.25 < 1 ? 'Pre-A1' : levelByIndex(Math.floor(est + 0.25)).code),
      correct: ans.filter(a => a.correct).length,
      total: ans.length
    };
  });
  const overall = ests.length ? ests.reduce((a, b) => a + b, 0) / ests.length : 0;
  const startIdx = clamp(Math.floor(overall + 0.25), 1, 6);
  const result = {
    done: true,
    level: levelByIndex(startIdx).code,
    overall: Math.round(overall * 100) / 100,
    preA1: overall + 0.25 < 1,
    date: new Date().toISOString(),
    sections,
    speaking: S.speakingScores.filter(x => typeof x === 'number')
  };
  state.placement = { ...result, history: [...(state.placement.history || []), { date: result.date, level: result.level, overall: result.overall }].slice(-10) };
  state.progress.currentLevel = result.level;
  state.testSession = null;
  state.onboarded = true;
  save();
  welcomeStep = 0;
  go('result');
}

/* ================= Result ================= */
ROUTES.result = view => {
  const P = state.placement;
  if (!P || !P.done) { go('home'); return; }
  const L = LEVELS.find(l => l.code === P.level);
  const rows = ['vocab', 'grammar', 'reading', 'listening'].map(sec => {
    const x = P.sections[sec] || {};
    const pct = x.estimate == null ? 0 : clamp(x.estimate / 6 * 100, 4, 100);
    return `<div style="margin:14px 0">
      <div class="row between"><b>${SECTION_NAMES[sec]}</b><span class="chip">${esc(x.level || '—')}</span></div>
      <div class="bar" style="margin-top:6px"><i style="width:${pct}%"></i></div>
      <div class="small muted" style="margin-top:4px"${hlAttr()}>${hl(`${x.correct ?? 0} of ${x.total ?? 0} correct`, `ถูก ${x.correct ?? 0} จาก ${x.total ?? 0} ข้อ`)}</div></div>`;
  }).join('');
  const sp = P.speaking && P.speaking.length ? hl(`${Math.round(P.speaking.reduce((a, b) => a + b, 0) / P.speaking.length)}% of words recognised (practice only)`, `จดจำคำได้ ${Math.round(P.speaking.reduce((a, b) => a + b, 0) / P.speaking.length)}% (ฝึกเท่านั้น)`) : hl('Not scored', 'ไม่มีคะแนน');
  view.innerHTML = `
    ${langRowHtml()}
    <div class="center" style="padding-top:12px">
      <p class="muted" style="margin:0"${hlAttr()}>${hl('Your recommended start level', 'ระดับที่แนะนำให้เริ่มเรียน')}</p>
      <div class="level-badge big" style="margin-top:14px">${L.code}</div>
      <h1 style="margin-top:14px">${L.name}</h1>
      <p class="muted"${hlAttr()}>${esc(hl(L.desc, L.descTh))}</p>
      ${P.preA1 ? `<p class="small muted"${hlAttr()}>${hl('Your result is below A1, so you will start from the very beginning of A1.', 'ผลของคุณต่ำกว่า A1 คุณจึงจะเริ่มจากจุดเริ่มต้นของ A1')}</p>` : ''}
    </div>
    <div class="card"><h2${hlAttr()}>${hl('Skills', 'ทักษะ')}</h2>${rows}
      <div class="row between" style="margin-top:6px"><b>Speaking</b><span class="small muted"${hlAttr()}>${esc(sp)}</span></div></div>
    <div class="sticky-bottom"><button class="btn" id="go"${hlAttr()}>${hl('Start Learning', 'เริ่มเรียน')}</button></div>`;
  bindLangChip(view);
  $('#go').onclick = () => go('home');
};

/* ================= Home ================= */
function ringSvg(pct) {
  const r = 52, c = 2 * Math.PI * r;
  return `<svg viewBox="0 0 120 120"><defs><linearGradient id="rg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6d5df6"/><stop offset="1" stop-color="#3b82f6"/></linearGradient></defs>
    <circle cx="60" cy="60" r="${r}" fill="none" stroke="var(--card-2)" stroke-width="12"/>
    <circle id="ring-arc" cx="60" cy="60" r="${r}" fill="none" stroke="url(#rg)" stroke-width="12" stroke-linecap="round"
      stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - pct)}" style="transition:stroke-dashoffset .4s;opacity:${pct > 0 ? 1 : 0}"/></svg>`;
}
function updateHomeRing() {
  const goal = state.settings.dailyGoal * 60, sec = todaySeconds();
  const arc = $('#ring-arc'); if (!arc) return;
  const c = 2 * Math.PI * 52;
  arc.setAttribute('stroke-dashoffset', c * (1 - Math.min(1, sec / goal)));
  arc.style.opacity = sec > 0 ? 1 : 0;
  const lbl = $('#ring-min'); if (lbl) lbl.textContent = Math.floor(sec / 60);
  const st = $('#streak-n'); if (st) st.textContent = currentStreak();
}
ROUTES.home = view => {
  const L = LEVELS.find(l => l.code === state.progress.currentLevel) || LEVELS[0];
  const goal = state.settings.dailyGoal, sec = todaySeconds();
  const hr = new Date().getHours();
  const hello = hr < 12 ? hl('Good morning', 'อรุณสวัสดิ์') : hr < 18 ? hl('Good afternoon', 'สวัสดีตอนบ่าย') : hl('Good evening', 'สวัสดีตอนเย็น');
  const S = state.testSession;
  let mainCard;
  if (S) {
    mainCard = `<div class="card hero"><span class="chip">Placement test</span>
      <h2 style="margin-top:10px"${hlAttr()}>${hl('Continue your test', 'ทำข้อสอบต่อ')}</h2>
      <p class="muted" style="margin-top:0"${hlAttr()}>${hl(`Question ${S.index + 1} of ${PLACEMENT_PLAN.length}`, `ข้อ ${S.index + 1} จาก ${PLACEMENT_PLAN.length}`)}</p>
      <button class="btn white" id="cont">Continue Test</button></div>`;
  } else if (!state.placement.done) {
    mainCard = `<div class="card hero"><span class="chip"${hlAttr()}>${hl('Recommended', 'แนะนำ')}</span>
      <h2 style="margin-top:10px"${hlAttr()}>${hl('Take the placement test', 'ทำข้อสอบจัดระดับ')}</h2>
      <p class="muted" style="margin-top:0"${hlAttr()}>${hl('Find the best level to start — about 15–20 minutes.', 'หาระดับที่เหมาะสมเพื่อเริ่มเรียน ใช้เวลาประมาณ 15–20 นาที')}</p>
      <button class="btn white" id="place">Start Placement Test</button></div>`;
  } else {
    mainCard = `<div class="card hero"><div class="row"><div class="level-badge">${L.code}</div>
      <div><span class="chip"${hlAttr()}>${hl('Current level', 'ระดับปัจจุบัน')}</span><h2 style="margin:6px 0 0">${L.name}</h2></div></div>
      <p class="muted"${hlAttr()}>${esc(hl(L.desc, L.descTh))}</p>
      <button class="btn white" id="learn"${hlAttr()}>${hl('Continue Learning', 'เรียนต่อ')}</button></div>`;
  }
  view.innerHTML = `
    <div class="row between" style="margin-top:6px"><p class="muted" style="margin:0"${hlAttr()}>${hello}, ${esc(nickName())}</p>${langChipHtml()}</div>
    <h1${hlAttr()}>${hl(`Let's learn <span class="grad-text">English</span>`, `มาเรียน<span class="grad-text">ภาษาอังกฤษ</span>กัน`)}</h1>
    ${mainCard}
    ${state.settings.mode === 'kid' ? kidHomeRewards() : ''}
    ${weeklyHomeCard()}
    <div class="card"><div class="row">
      <div class="ring-wrap">${ringSvg(Math.min(1, sec / (goal * 60)))}
        <div class="ring-label"><b id="ring-min">${Math.floor(sec / 60)}</b><span class="small muted"${hlAttr()}>${hl(`of ${goal} min`, `จาก ${goal} นาที`)}</span></div></div>
      <div class="grow" style="flex:1">
        <h3${hlAttr()}>${hl("Today's goal", 'เป้าหมายวันนี้')}</h3>
        <p class="small muted" style="margin:0 0 10px"${hlAttr()}>${hl('Time counts while you are actively using the app.', 'เวลานับเฉพาะตอนที่คุณใช้แอปอยู่')}</p>
        <div class="row"><span style="color:#f97316;width:26px;height:26px;display:inline-flex">${I.flame}</span>
          <div><b id="streak-n" style="font-size:22px">${currentStreak()}</b> <span class="muted small"${hlAttr()}>${hl('day streak', 'วันต่อเนื่อง')}</span></div></div>
      </div></div></div>
    <div class="grid2">
      <button class="list-item" style="margin:0;flex-direction:column;align-items:flex-start" id="q-learn">
        <span class="feature" style="margin:0"><span class="fi">${I.book}</span></span><b>Learn</b><span class="small muted"${hlAttr()}>${hl('Levels A1–C2', 'ระดับ A1–C2')}</span></button>
      <button class="list-item" style="margin:0;flex-direction:column;align-items:flex-start" id="q-review">
        <span class="feature" style="margin:0"><span class="fi">${I.review}</span></span><b>Review</b><span class="small muted"${hlAttr()}>${hl(`${dueCount()} word${dueCount() === 1 ? '' : 's'} due today`, `วันนี้มี ${dueCount()} คำที่ต้องทบทวน`)}</span></button>
    </div>`;
  bindLangChip(view);
  $('#cont') && ($('#cont').onclick = () => go('test'));
  bindRewards(view);
  $('#place') && ($('#place').onclick = () => startPlacement());
  $('#learn') && ($('#learn').onclick = () => go('learn'));
  $('#q-learn').onclick = () => go('learn');
  $('#q-review').onclick = () => go('review');
  $('#q-weekly').onclick = () => go('weekly');
};

/* ================= Phase 2a: lessons, stars, review, Adult/Kid mode ================= */
const LEVEL_DATA = window.LEVEL_DATA || {};
const SKILLS = [
  { id: 'vocab', name: 'Vocabulary', icon: '📚', desc: 'Learn 12 new words', descTh: 'เรียนคำศัพท์ใหม่ 12 คำ' },
  { id: 'listening', name: 'Listening', icon: '🎧', desc: 'Listen and answer questions', descTh: 'ฟังแล้วตอบคำถาม' },
  { id: 'reading', name: 'Reading', icon: '📖', desc: 'Read a short text and answer', descTh: 'อ่านข้อความสั้นๆ แล้วตอบคำถาม' },
  { id: 'writing', name: 'Writing', icon: '✏️', desc: 'Fill in, put in order, translate', descTh: 'เติมคำ เรียงประโยค แปล' },
  { id: 'speaking', name: 'Speaking', icon: '🎤', desc: 'Say it out loud (not scored)', descTh: 'พูดออกเสียง (ไม่มีคะแนน)' }
];
const UNIT_SKILLS = SKILLS.map(s => s.id);
const UNIT_MAX_STARS = 13;   // 4 lessons x 3 stars + Speaking (completed = 1 star)
const COMING_UNITS = {
  B2: [
    ['Life Changes', 'narrative tenses'], ['Communication', 'reported speech, reporting verbs'], ['Work & Leadership', 'future continuous / future perfect'],
    ['Society & Change', 'passive (advanced)'], ['Regrets & Choices', 'third conditional'], ['Wishes & Hopes', 'wish / if only, mixed conditionals'],
    ['Guesses & Deductions', 'modals of deduction (past)'], ['Media & News', 'non-defining relative clauses'], ['Environment & Global Issues', 'contrast: although, despite, whereas'],
    ['Opinions & Debate', 'emphasis: cleft sentences'], ['Health & Wellbeing', 'causative: have / get something done'], ['Culture & Identity', 'gerund / infinitive (advanced), linking words']
  ].map(([title, grammar]) => ({ title, grammar }))
};

/* Help-language texts (instructions only — never the answers) */
const INSTR = {
  choose: { en: 'Choose the correct answer.', th: 'เลือกคำตอบที่ถูกต้อง' },
  meaning: { en: 'Choose the meaning of this word.', th: 'เลือกความหมายของคำนี้' },
  meaningListen: { en: 'Listen and choose the meaning.', th: 'ฟังแล้วเลือกความหมายของคำที่ได้ยิน' },
  fill: { en: 'Choose the word that fits the blank.', th: 'เลือกคำที่เติมในช่องว่างได้ถูกต้อง' },
  typeFill: { en: 'Type the missing word.', th: 'พิมพ์คำที่หายไป' },
  dictWord: { en: 'Listen and type the word.', th: 'ฟังแล้วพิมพ์คำที่ได้ยิน' },
  dictSent: { en: 'Listen and type the sentence.', th: 'ฟังแล้วพิมพ์ประโยคที่ได้ยิน' },
  meaningType: { en: 'Type the English word for this meaning.', th: 'พิมพ์คำภาษาอังกฤษที่มีความหมายนี้' },
  order: { en: 'Tap the words in the correct order.', th: 'แตะคำเพื่อเรียงเป็นประโยคที่ถูกต้อง' },
  translate: { en: 'Translate into English.', th: 'แปลประโยคนี้เป็นภาษาอังกฤษ' },
  pickWord: { en: 'Choose the English word for this meaning.', th: 'เลือกคำภาษาอังกฤษที่มีความหมายตรงกัน' },
  tf: { en: 'True or false?', th: 'จริงหรือเท็จ?' },
  listenQ: { en: 'Listen, then answer.', th: 'ฟังแล้วตอบคำถาม' },
  readQ: { en: 'Read the text, then answer.', th: 'อ่านบทความแล้วตอบคำถาม' }
};
const TXT = {
  listenIntro: { en: 'Listen to the conversation as many times as you like. Then answer the questions.', th: 'ฟังบทสนทนากี่รอบก็ได้ แล้วตอบคำถาม' },
  readIntro: { en: 'Read the text. Tap any word to hear it. Then answer the questions.', th: 'อ่านบทความ แตะคำไหนก็ได้เพื่อฟังเสียง แล้วตอบคำถาม' },
  tip: { en: 'Grammar tip', th: 'เกร็ดไวยากรณ์' },
  transLabel: { en: 'Short summary', th: 'คำแปลภาษาไทย' },
  freeWrite: { en: 'Write your answer on paper or here. Then check the example.', th: 'เขียนคำตอบของคุณ (บนกระดาษหรือในช่องนี้) แล้วดูตัวอย่างคำตอบ' },
  checklist: { en: 'Check your own writing:', th: 'ตรวจงานเขียนของคุณเอง:' }
};
/* Standard study guidance shown before every lesson (en / th) */
const G = (en, th) => ({ en, th });
const SKILL_GUIDE = {
  vocab: {
    how: [
      G('Look at each card: the picture, the word and the example sentence.', 'ดูบัตรคำทีละใบ: ภาพ คำศัพท์ และประโยคตัวอย่าง'),
      G('Tap the speaker. Listen, then say the word aloud 2–3 times.', 'แตะลำโพงเพื่อฟัง แล้วพูดตามออกเสียง 2–3 ครั้ง'),
      G('Read the meaning and the example. Try to make your own sentence.', 'อ่านความหมายและประโยคตัวอย่าง ลองแต่งประโยคของตัวเอง'),
      G('In the test you choose meanings, fill in sentences and type words you hear.', 'ในแบบทดสอบจะต้องเลือกความหมาย เติมประโยค และพิมพ์คำที่ได้ยิน')
    ],
    tips: [
      G('Learn words inside sentences, not alone. Sentences help you remember.', 'จำคำศัพท์ในประโยค ไม่ใช่จำคำเดี่ยวๆ จะจำได้ดีกว่า'),
      G('Your new words come back in the Review tab after 1, 2, 4, 7, 15 and 30 days.', 'คำใหม่จะกลับมาให้ทบทวนในแท็บ Review หลัง 1, 2, 4, 7, 15 และ 30 วัน')
    ]
  },
  listening: {
    how: [
      G('Press Play. You can listen as many times as you like. Use Slow if it is too fast.', 'กด Play ฟังได้ไม่จำกัดครั้ง ถ้าเร็วไปให้กด Slow'),
      G('First listen for the gist: who is talking, and about what?', 'ฟังครั้งแรกเอาใจความ: ใครคุยกัน เรื่องอะไร'),
      G('Listen again for details: names, numbers, places, jobs.', 'ฟังอีกครั้งเพื่อจับรายละเอียด: ชื่อ ตัวเลข สถานที่ อาชีพ'),
      G('In the test, read the question first, then listen again if you need to.', 'ตอนทดสอบ ให้อ่านคำถามก่อน แล้วฟังซ้ำได้ถ้าต้องการ')
    ],
    tips: [
      G('You do not need to understand every word. Find the key words.', 'ไม่ต้องเข้าใจทุกคำ ให้จับคำสำคัญ'),
      G('Names and numbers are strong clues for the answer.', 'ชื่อและตัวเลขเป็นเบาะแสสำคัญของคำตอบ')
    ]
  },
  reading: {
    how: [
      G('Read the title and the first sentence to find the topic.', 'อ่านชื่อเรื่องและประโยคแรกเพื่อหาหัวข้อ'),
      G('Read the whole text once without stopping to get the main idea.', 'อ่านทั้งหมดรอบแรกโดยไม่หยุด เพื่อจับใจความหลัก'),
      G('Read again and look for details. Tap any word to hear it.', 'อ่านอีกรอบเพื่อหารายละเอียด แตะคำไหนก็ได้เพื่อฟังเสียง'),
      G('For each question, find the sentence in the text that gives the answer.', 'แต่ละข้อ ให้หาประโยคในบทอ่านที่เป็นคำตอบ')
    ],
    tips: [
      G('Most short texts have: a title, an opening sentence (the topic), detail sentences and an ending.', 'ข้อความสั้นส่วนใหญ่ประกอบด้วย: ชื่อเรื่อง ประโยคเปิด (บอกหัวข้อ) ประโยครายละเอียด และประโยคปิด'),
      G('True / False: one wrong word makes a sentence false. Check every word.', 'ข้อจริง/เท็จ: ผิดแค่คำเดียวประโยคก็เป็นเท็จ ให้ตรวจทุกคำ')
    ]
  },
  writing: {
    how: [
      G('Read the grammar patterns and the example sentences above.', 'อ่านรูปแบบไวยากรณ์และประโยคตัวอย่างด้านบน'),
      G('In the test you fill in words, put words in order and translate into English.', 'ในแบบทดสอบจะต้องเติมคำ เรียงคำ และแปลเป็นภาษาอังกฤษ'),
      G('Typed answers are checked automatically. Spelling counts.', 'คำตอบที่พิมพ์จะตรวจอัตโนมัติ และการสะกดมีผล'),
      G('The free-writing task is not scored: write, then compare with the example and check your own work.', 'งานเขียนอิสระไม่นับคะแนน: เขียนเสร็จแล้วเทียบกับตัวอย่างและตรวจงานตัวเอง')
    ],
    tips: [
      G('English word order: Subject – Verb – the rest. Example: I am a student.', 'ลำดับคำในภาษาอังกฤษ: ประธาน – กริยา – ส่วนที่เหลือ เช่น I am a student.'),
      G('Before you finish, check: capital letter, spelling, verb (am / is / are, have / has), full stop.', 'ก่อนส่งงาน ตรวจ: ตัวพิมพ์ใหญ่ การสะกด กริยา (am / is / are, have / has) และจุด')
    ]
  },
  speaking: {
    how: [
      G('Listen to the sentence, then say it aloud.', 'ฟังประโยค แล้วพูดตามออกเสียง'),
      G('Tap Speak: the app shows which words it heard (an estimate).', 'แตะ Speak: แอปจะแสดงว่าได้ยินคำไหนบ้าง (เป็นค่าประมาณ)'),
      G('Or tap Record, then play your voice and compare it with the original.', 'หรือแตะ Record แล้วเล่นเสียงของคุณเทียบกับเสียงต้นฉบับ'),
      G('Finish all the sentences and the question to pass this lesson.', 'ทำครบทุกประโยคและคำถามเพื่อผ่านบทนี้')
    ],
    tips: [
      G('Speak slowly and clearly first. Speed comes later.', 'พูดช้าๆ ให้ชัดก่อน ความเร็วค่อยตามมา'),
      G('Stress the important words and copy the rhythm of the voice.', 'เน้นเสียงคำสำคัญและเลียนจังหวะของเสียงต้นฉบับ')
    ]
  }
};
const TEST_INFO = {
  test: G('After the learning part there is a short test. You see straight away if each answer is right, and at the end you get all the correct answers with reasons. When you come back to this lesson you study first, and the test has new questions.',
    'หลังส่วนเรียนจะมีแบบทดสอบสั้นๆ ตอบแต่ละข้อแล้วรู้ผลทันที และเมื่อจบจะเฉลยทุกข้อพร้อมเหตุผล เมื่อกลับมาทำบทนี้อีกครั้งต้องเรียนก่อน และข้อสอบจะเป็นชุดใหม่'),
  speaking: G('Speaking is practice, so there is no test and no score. Finish all the sentences to pass.', 'การพูดเป็นการฝึก จึงไม่มีข้อสอบและไม่มีคะแนน ทำครบทุกประโยคก็ผ่าน')
};
/* Help-language helpers for pages outside a lesson (Review, Weekend Words) */
const hl = (en, th) => state.settings.helpLang === 'th' ? th : en;
const hlAttr = () => state.settings.helpLang === 'th' ? ' lang="th"' : '';
const langChipHtml = () => `<button class="chip lang-chip" id="lang" aria-label="Help language">${state.settings.helpLang === 'th' ? 'ไทย' : 'EN'}</button>`;
function bindLangChip(view, keep = []) {
  const b = $('#lang', view);
  if (b) b.onclick = () => {
    const vals = keep.map(sel => { const e = $(sel); return e ? e.value : ''; });
    state.settings.helpLang = state.settings.helpLang === 'th' ? 'en' : 'th'; save(); render();
    keep.forEach((sel, i) => { const e = $(sel); if (e) e.value = vals[i]; });
  };
}
const langRowHtml = () => `<div class="row" style="justify-content:flex-end">${langChipHtml()}</div>`;
const tr = (o, lang) => (o && typeof o === 'object' && !Array.isArray(o)) ? (o[lang] ?? o.en) : o;
const pick = arr => arr[Math.floor(Math.random() * arr.length)];
const PRAISE = {
  adult: { ok: ['Correct!', 'Right.', 'Good.', 'Well done.'], bad: 'Not quite.' },
  kid: { ok: ['Great job! 🌟', 'Awesome! 🎉', 'You got it! 💪', 'Super! ⭐', 'Wow, perfect! 🥳'], bad: 'Almost! 💛 Remember this one:' }
};

/* ---------- Mode (Adult / Kid) ---------- */
function applyMode() { document.documentElement.classList.toggle('kid', state.settings.mode === 'kid'); }
function setMode(m) {
  const kid = m === 'kid';
  Object.assign(state.settings, { mode: m, helpLang: kid ? 'th' : 'en', dailyGoal: kid ? 10 : 15, sfx: kid });
  applyMode(); save();
}

/* ---------- Sound effects (made in the app, no files) ---------- */
const SFX = {
  ctx: null,
  play(kind) {
    if (!state.settings.sfx) return;
    try {
      this.ctx = this.ctx || new (window.AudioContext || window.webkitAudioContext)();
      const c = this.ctx; if (c.state === 'suspended') c.resume();
      const seq = { ok: [[660, .09], [880, .12]], bad: [[300, .14], [240, .16]], star: [[523, .1], [659, .1], [784, .16]], done: [[523, .1], [659, .1], [784, .1], [1047, .25]], gift: [[523, .08], [659, .08], [784, .08], [1047, .08], [1319, .25]] }[kind] || [];
      let t = c.currentTime;
      seq.forEach(([f, d]) => {
        const o = c.createOscillator(), g = c.createGain();
        o.type = 'sine'; o.frequency.value = f;
        g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.15, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + d);
        o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + d + .02); t += d;
      });
    } catch { }
  }
};
function confetti(n) {
  const root = document.createElement('div'); root.className = 'confetti';
  const bits = state.settings.mode === 'kid' ? ['⭐', '🎉', '✨', '🌟', '💜', '💙'] : ['✨', '⭐'];
  for (let i = 0; i < n; i++) {
    const s = document.createElement('span');
    s.textContent = pick(bits);
    s.style.left = Math.random() * 100 + '%';
    s.style.animationDelay = Math.random() * 0.8 + 's';
    s.style.fontSize = 14 + Math.random() * 18 + 'px';
    root.appendChild(s);
  }
  document.body.appendChild(root);
  setTimeout(() => root.remove(), 3500);
}

/* ---------- Data helpers ---------- */
const lessonRec = (uid, sk) => state.lessons[uid + ':' + sk] || { stars: 0, best: 0, attempts: 0 };
const unitDone = u => UNIT_SKILLS.filter(sk => lessonRec(u.id, sk).stars >= 1).length;
const unitStars = u => UNIT_SKILLS.reduce((n, sk) => n + lessonRec(u.id, sk).stars, 0);
function levelUnits(code) {
  return (LEVEL_DATA[code] && LEVEL_DATA[code].units) || (COMING_UNITS[code] || []).map((u, i) => ({ ...u, id: code.toLowerCase() + 'u' + (i + 1), soon: true }));
}
function unitUnlocked(code, idx) {
  const us = levelUnits(code), u = us[idx];
  if (!u || u.soon) return false;
  if (idx === 0) return true;
  const p = us[idx - 1];
  return !p.soon && unitDone(p) === UNIT_SKILLS.length;
}
function findUnit(uid) {
  for (const code of Object.keys(LEVEL_DATA)) {
    const us = LEVEL_DATA[code].units, i = us.findIndex(u => u.id === uid);
    if (i >= 0) return { code, idx: i, unit: us[i] };
  }
  return null;
}
function levelProgress(code) {
  const us = levelUnits(code);
  const total = us.length * UNIT_SKILLS.length;
  const done = us.reduce((n, u) => n + (u.soon ? 0 : unitDone(u)), 0);
  const stars = us.reduce((n, u) => n + (u.soon ? 0 : unitStars(u)), 0);
  return { done, total, stars, maxStars: total / UNIT_SKILLS.length * UNIT_MAX_STARS };
}
const starsText = (n, of = 3) => '★'.repeat(n) + '☆'.repeat(of - n);
const speakText = t => String(t).replace(/^\s*[A-Za-z]+:\s*/gm, '').replace(/\n+/g, ' ');
const normAns = s => String(s).toLowerCase().replace(/[’‘]/g, "'").replace(/[.,!?;:"]/g, '').replace(/\s+/g, ' ').trim();
const escRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
function blankSentence(ex, w) {
  const re = new RegExp('\\b' + escRe(w) + '\\b', 'i');
  return re.test(ex) ? ex.replace(re, '___') : null;
}
function multiline(s) { return esc(s).replace(/\n/g, '<br>'); }
function tapWords(text) {
  return String(text).split(/(\s+)/).map(p => {
    if (/^\s*$/.test(p)) return esc(p);
    const m = p.match(/^([^A-Za-z0-9']*)([A-Za-z0-9'’-]+)([\s\S]*)$/);
    return m ? `${esc(m[1])}<span class="tw" data-w="${esc(m[2])}">${esc(m[2])}</span>${esc(m[3])}` : esc(p);
  }).join('');
}
function bindTapWords(root) { $$('.tw', root).forEach(el => el.onclick = () => TTS.speak(el.dataset.w)); }
function playerHtml() {
  return `<div class="player"><button class="play-big sm" data-play aria-label="Play">${I.play}</button><button class="btn small secondary" data-slow>${I.volume} Slow</button></div>`;
}
function bindPlayer(root, text) {
  const p = $('[data-play]', root), s = $('[data-slow]', root);
  if (p) p.onclick = () => { p.classList.add('playing'); TTS.speak(text, { onend: () => p.classList.remove('playing') }); };
  if (s) s.onclick = () => TTS.speak(text, { rate: 0.6 });
}
const bottomHtml = (label, disabled, backLabel) => backLabel
  ? `<div class="sticky-bottom" data-bottom><div class="grid2"><button class="btn secondary" data-back>${backLabel}</button><button class="btn" data-next ${disabled ? 'disabled' : ''}>${label}</button></div></div>`
  : `<div class="sticky-bottom" data-bottom><button class="btn" data-next ${disabled ? 'disabled' : ''}>${label}</button></div>`;
const TEST_KINDS = ['mc', 'type', 'order'];   // answering steps: no way back once they start
/* Thai reading with syllable dashes: "*เจน*เนอรัส" -> "เจน-เนอรัส" (dash where the stress marks split the word) */
function readingDashed(r) {
  return String(r).split(' ').map(tok => tok.split('*').filter(Boolean).join('-')).join(' ');
}

/* ---------- Build the steps of a lesson (stored so a resumed lesson is identical) ---------- */
function pickFresh(pool, n, rec, tag) {
  // Draw n ids that were not used in earlier attempts; never repeat the previous attempt's set.
  rec.seen = rec.seen || {}; rec.last = rec.last || {};
  const seen = new Set(rec.seen[tag] || []), last = new Set(rec.last[tag] || []);
  n = Math.min(n, pool.length);
  const unused = pool.filter(id => !seen.has(id));
  let chosen;
  if (unused.length >= n) chosen = shuffle(unused).slice(0, n);
  else {
    chosen = unused.concat(shuffle(pool.filter(id => seen.has(id) && !last.has(id)))).slice(0, n);
    if (chosen.length < n) chosen = chosen.concat(shuffle(pool.filter(id => !chosen.includes(id))).slice(0, n - chosen.length));
    rec.seen[tag] = [];
  }
  rec.seen[tag] = (rec.seen[tag] || []).concat(chosen);
  rec.last[tag] = chosen;
  return chosen;
}
const numOf = id => parseInt(id.slice(1), 10);
function mcFromData(q, ctx, instr) {
  if (q.t === 'tf') return { k: 'mc', score: 1, ctx, instr: 'tf', q: q.q, options: [{ en: 'True', th: 'จริง' }, { en: 'False', th: 'เท็จ' }], a: q.a ? 0 : 1, why: q.why };
  const idx = shuffle(q.o.map((_, i) => i));
  return { k: 'mc', score: 1, ctx, instr, q: q.q, options: idx.map(i => q.o[i]), a: idx.indexOf(q.a), why: q.why };
}
const DICT_WHY = { en: 'Write exactly the words you hear. Check each word and its spelling.', th: 'เขียนคำที่ได้ยินให้ตรงทุกคำ และตรวจการสะกด' };
function buildSteps(unit, skill, rec) {
  const learn = [{ k: 'brief' }];
  const test = [];
  const extra = [];
  if (skill === 'vocab') {
    const V = unit.vocab, ids = V.map((_, i) => i);
    ids.forEach(wi => learn.push({ k: 'card', wi }));
    const four = wi => shuffle([wi, ...shuffle(ids.filter(i => i !== wi)).slice(0, 3)]);
    pickFresh(ids.map(i => 'm' + i), 6, rec, 'vm').map(numOf).forEach(wi => {
      const w = V[wi], all = four(wi);
      test.push({ k: 'mc', score: 1, instr: 'meaning', word: w.w, wi, options: all.map(i => ({ en: V[i].en, th: V[i].th })), ow: all.map(i => V[i].w), a: all.indexOf(wi),
        why: { en: `“${w.w}” means: ${w.en}. Example: ${w.ex}`, th: `“${w.w}” แปลว่า “${w.th}” ตัวอย่าง: ${w.ex} (${w.exTh})` } });
    });
    pickFresh(ids.map(i => 'p' + i), 4, rec, 'vp').map(numOf).forEach(wi => {
      const w = V[wi], all = four(wi);
      test.push({ k: 'mc', score: 1, instr: 'pickWord', q: { en: w.en, th: w.th }, wi, options: all.map(i => V[i].w), a: all.indexOf(wi),
        why: { en: `“${w.w}” means: ${w.en}.`, th: `“${w.w}” แปลว่า “${w.th}”` } });
    });
    pickFresh(ids.filter(i => blankSentence(V[i].ex, V[i].w)).map(i => 'f' + i), 5, rec, 'vf').map(numOf).forEach(wi => {
      const w = V[wi], all = four(wi);
      test.push({ k: 'mc', score: 1, instr: 'fill', blank: 1, wi, q: blankSentence(w.ex, w.w), options: all.map(i => V[i].w), a: all.indexOf(wi),
        why: { en: `The full sentence is “${w.ex}”. “${w.w}” means ${w.en}.`, th: `ประโยคเต็มคือ “${w.ex}” (${w.exTh}) คำว่า “${w.w}” แปลว่า ${w.th}` } });
    });
    pickFresh(ids.map(i => 'd' + i), 5, rec, 'vd').map(numOf).forEach(wi => {
      const w = V[wi];
      test.push({ k: 'type', score: 1, instr: 'dictWord', audioText: w.w, answers: [w.w],
        why: { en: `The word is spelled “${w.w}”. Listen again and check each letter.`, th: `คำนี้สะกดว่า “${w.w}” ฟังอีกครั้งและตรวจทีละตัวอักษร` } });
    });
  } else if (skill === 'listening' || skill === 'reading') {
    const l = unit[skill];
    learn.push({ k: 'intro', ctx: skill });
    pickFresh(l.questions.map((_, i) => 'q' + i), 5, rec, 'q').map(numOf).sort((x, y) => x - y)
      .forEach(i => test.push(mcFromData(l.questions[i], skill, skill === 'listening' ? 'listenQ' : 'readQ')));
    if (skill === 'listening') {
      pickFresh(l.dictation.map((_, i) => 'd' + i), 2, rec, 'd').map(numOf).sort((x, y) => x - y)
        .forEach(i => test.push({ k: 'type', score: 1, instr: 'dictSent', audioText: l.dictation[i], answers: [l.dictation[i]], why: DICT_WHY }));
    }
    extra.push({ k: 'wrap', ctx: skill });
  } else if (skill === 'writing') {
    const w = unit.writing;
    pickFresh(w.fills.map((_, i) => 'f' + i), 4, rec, 'wf').map(numOf).sort((x, y) => x - y)
      .forEach(i => test.push({ k: 'type', score: 1, instr: 'typeFill', blank: 1, q: w.fills[i].q, answers: w.fills[i].a, why: w.fills[i].why }));
    pickFresh(w.orders.map((_, i) => 'o' + i), 2, rec, 'wo').map(numOf).sort((x, y) => x - y)
      .forEach(i => test.push({ k: 'order', score: 1, instr: 'order', words: shuffle(w.orders[i].s.split(' ')), answer: w.orders[i].s, th: w.orders[i].th, why: w.orders[i].why }));
    pickFresh(w.translate.map((_, i) => 't' + i), 2, rec, 'wt').map(numOf).sort((x, y) => x - y)
      .forEach(i => test.push({ k: 'type', score: 1, instr: 'translate', stim: w.translate[i].th, answers: w.translate[i].a, why: w.translate[i].why }));
    extra.push({ k: 'free', uid: unit.id, prompt: w.free.prompt, sample: w.free.sample, checklist: w.free.checklist });
  } else if (skill === 'speaking') {
    unit.speaking.sentences.forEach((s, i) => test.push({ k: 'speak', sentence: s, n: i + 1, of: unit.speaking.sentences.length }));
    test.push({ k: 'speakq', q: unit.speaking.question.q, sample: unit.speaking.question.sample });
    return learn.concat(test);
  }
  return learn.concat([{ k: 'testIntro', n: test.length }], test, extra);
}
function startLesson(uid, skill) {
  const f = findUnit(uid);
  const key = uid + ':' + skill;
  const rec = state.lessons[key] || (state.lessons[key] = { stars: 0, best: 0, attempts: 0 });
  state.activeLesson = { unitId: uid, skill, step: 0, results: {}, given: {}, langs: {}, spent: 0, last: Date.now(), startedAt: new Date().toISOString(), steps: buildSteps(f.unit, skill, rec) };
  save();
  return state.activeLesson;
}
async function openLesson(uid, sk) {
  const A = state.activeLesson;
  if (A && A.unitId === uid && A.skill === sk) { go(`lesson/${uid}/${sk}`); return; }
  if (A && A.step > 0) {
    const ok = await confirmModal({ title: 'Start a new lesson?', text: 'Your unfinished lesson will be discarded.', okText: 'Start new lesson' });
    if (!ok) return;
  }
  startLesson(uid, sk);
  go(`lesson/${uid}/${sk}`);
}

/* ---------- One exercise (used by lessons and by vocabulary review) ---------- */
function exercise(box, st, lang, unit, onCheck, onNext, nextLabel, testEn) {
  const tl = testEn ? 'en' : lang;   // lesson tests: instruction, question and options stay English
  const kid = state.settings.mode === 'kid';
  const spoken = st.audioText || (st.ctx === 'listening' && unit ? speakText(unit.listening.text) : null);
  let h = st.instr ? `<span class="chip">${esc(INSTR[st.instr][tl])}</span>` : '';
  if (st.ctx === 'reading' && unit) h += `<div class="passage" style="margin-top:12px">${tapWords(unit.reading.text)}</div>`;
  if (st.passage) h += `<div class="passage" style="margin-top:12px">${tapWords(st.passage)}</div>`;
  if (spoken) h += st.playKey ? limitedPlayerHtml() : playerHtml();
  if (st.stim) h += `<div class="card stim" lang="th">${esc(st.stim)}</div>`;
  if (st.word) h += `<div class="bigword">${esc(st.word)} <button class="icon-btn" data-say aria-label="Hear the word">${I.volume}</button></div>`;
  if (st.q) h += `<p class="q-text">${typeof st.q === 'object' ? esc(tr(st.q, tl)) : (st.blank ? blankify(st.q) : esc(st.q))}</p>`;
  if (st.k === 'mc') {
    h += `<div data-opts>${st.options.map((o, k) => `<button class="option" data-k="${k}"><span class="key">${'ABCD'[k]}</span><span>${esc(tr(o, tl))}</span></button>`).join('')}</div>`;
  } else if (st.k === 'type') {
    if (st.hint) h += `<p class="small muted" style="margin-top:-6px">${esc(st.hint)}</p>`;
    h += `<input type="text" class="ans" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="Type your answer">`;
  } else if (st.k === 'order') {
    if (lang === 'th' && st.th && !testEn) h += `<p class="muted" lang="th">${esc(st.th)}</p>`;
    h += `<div class="build" data-build></div><div class="bank" data-bank></div>`;
  }
  h += bottomHtml('Check', true);
  box.innerHTML = h;
  if (spoken) { if (st.playKey) bindLimitedPlayer(box, spoken, st.playKey, st.maxPlays || 2); else bindPlayer(box, spoken); }
  bindTapWords(box);
  const sayBtn = $('[data-say]', box); if (sayBtn) sayBtn.onclick = () => TTS.speak(st.word);
  const bottom = $('[data-bottom]', box), check = $('[data-next]', box);
  let done = false;

  function finish(ok, ansText, given) {
    done = true;
    if (!st.noFb) SFX.play(ok ? 'ok' : 'bad');
    onCheck && onCheck(ok, given);
    if (st.noFb) {   // exam room: no right / wrong shown until the end
      bottom.innerHTML = `<button class="btn" data-go>${nextLabel || 'Next'}</button>`;
      $('[data-go]', bottom).onclick = onNext;
      return;
    }
    const msg = ok ? pick(PRAISE[kid ? 'kid' : 'adult'].ok) : PRAISE[kid ? 'kid' : 'adult'].bad;
    bottom.innerHTML = `<div class="fb ${ok ? 'ok' : kid ? 'soft' : 'bad'}"><b>${esc(msg)}</b>${ok ? '' : `<div>Answer: <b>${esc(ansText)}</b></div>`}</div>
      <button class="btn" data-go>${nextLabel || 'Continue'}</button>`;
    $('[data-go]', bottom).onclick = onNext;
  }

  if (st.k === 'mc') {
    let chosen = null;
    const opts = $$('.option', box);
    opts.forEach(b => b.onclick = () => {
      if (done) return;
      chosen = +b.dataset.k;
      opts.forEach(x => x.classList.toggle('selected', x === b));
      check.disabled = false;
    });
    check.onclick = () => {
      if (chosen === null || done) return;
      opts.forEach((b, k) => { b.disabled = true; if (st.noFb) return; if (k === st.a) b.classList.add('right'); else if (k === chosen) b.classList.add('wrong'); });
      finish(chosen === st.a, tr(st.options[st.a], tl), tr(st.options[chosen], tl));
    };
  } else if (st.k === 'type') {
    const inp = $('input.ans', box);
    inp.oninput = () => { check.disabled = !inp.value.trim(); };
    inp.onkeydown = e => { if (e.key === 'Enter' && !check.disabled && !done) check.click(); };
    check.onclick = () => {
      if (done || !inp.value.trim()) return;
      const ok = st.answers.some(a => normAns(a) === normAns(inp.value));
      inp.disabled = true; if (!st.noFb) inp.classList.add(ok ? 'right' : 'wrong');
      finish(ok, st.answers[0], inp.value.trim());
    };
  } else if (st.k === 'order') {
    const bank = $('[data-bank]', box), build = $('[data-build]', box);
    let placed = [];
    const draw = () => {
      build.innerHTML = placed.map(i => `<button class="wchip" data-r="${i}">${esc(st.words[i])}</button>`).join('') || '<span class="small muted">Tap the words below</span>';
      bank.innerHTML = st.words.map((w, i) => placed.includes(i) ? `<span class="wchip ghost">${esc(w)}</span>` : `<button class="wchip" data-a="${i}">${esc(w)}</button>`).join('');
      check.disabled = done || placed.length !== st.words.length;
      if (!done) {
        $$('[data-a]', bank).forEach(b => b.onclick = () => { placed.push(+b.dataset.a); draw(); });
        $$('[data-r]', build).forEach(b => b.onclick = () => { placed = placed.filter(x => x !== +b.dataset.r); draw(); });
      }
    };
    draw();
    check.onclick = () => {
      if (done) return;
      const ok = normAns(placed.map(i => st.words[i]).join(' ')) === normAns(st.answer);
      finish(ok, st.answer, placed.map(i => st.words[i]).join(' '));
      draw();
    };
  }
}

/* ================= Learn: levels → units → lessons ================= */
ROUTES.learn = view => {
  const cur = levelIndex(state.progress.currentLevel) || 1;
  const items = LEVELS.map((L, i) => {
    const n = i + 1;
    const status = n < cur ? 'passed' : n === cur ? 'current' : 'locked';
    const label = status === 'passed' ? (state.rewards.trophies[L.code] ? hl('Level passed 🏆', 'ผ่านระดับนี้แล้ว 🏆') : hl('Placed above this level', 'จัดระดับอยู่เหนือระดับนี้')) : status === 'current' ? (L.code === 'C2' && state.rewards.trophies.C2 ? hl('Course complete 🎓', 'จบหลักสูตรแล้ว 🎓') : hl('Your current level', 'ระดับปัจจุบันของคุณ')) : hl('Locked — pass the level exam', 'ล็อกอยู่ — สอบผ่านข้อสอบระดับ (level exam) ก่อน');
    let prog = '';
    if (status !== 'locked') {
      const p = levelProgress(L.code);
      prog = `<div class="bar" style="margin-top:8px"><i style="width:${p.total ? Math.round(p.done / p.total * 100) : 0}%"></i></div>
        <div class="small muted" style="margin-top:4px"${hlAttr()}>${hl(`${p.done} of ${p.total} lessons passed · ★ ${p.stars}`, `ผ่าน ${p.done} จาก ${p.total} บทเรียน · ★ ${p.stars}`)}</div>`;
    }
    return `<button class="list-item ${status === 'current' ? 'current' : ''}" data-level="${L.code}" data-status="${status}">
      <div class="level-badge ${status === 'locked' ? 'locked' : ''}">${status === 'locked' ? `<span style="width:24px;height:24px;display:inline-flex">${I.lock}</span>` : L.code}</div>
      <div class="grow"><b>${L.code} · ${L.name}</b><div class="small muted"${hlAttr()}>${esc(hl(L.desc, L.descTh))}</div>
        <div class="small"${hlAttr()} style="margin-top:4px;color:${status === 'current' ? 'var(--p1)' : 'var(--muted)'};font-weight:600">${label}</div>${prog}</div>
    </button>`;
  }).join('');
  view.innerHTML = `
    <div class="row between"><h1 style="margin:0">Learn</h1>${langChipHtml()}</div>
    <p class="muted"${hlAttr()}>${hl('CEFR levels from A1 to C2. Tap a level to see its units. Each unit has 5 lessons: Vocabulary, Listening, Reading, Writing and Speaking.', 'ระดับ CEFR ตั้งแต่ A1 ถึง C2 แตะระดับเพื่อดูหน่วยเรียน แต่ละหน่วยมี 5 บทเรียน: Vocabulary, Listening, Reading, Writing และ Speaking')}</p>
    ${items}`;
  bindLangChip(view);
  $$('[data-level]', view).forEach(b => b.onclick = () => {
    if (b.dataset.status === 'locked') toast(hl('Pass the level exam to unlock this level', 'สอบผ่านข้อสอบระดับเพื่อปลดล็อกระดับนี้'));
    else go('level/' + b.dataset.level);
  });
};

ROUTES.level = (view, [code]) => {
  const L = LEVELS.find(l => l.code === code);
  if (!L || levelIndex(code) > (levelIndex(state.progress.currentLevel) || 1)) { go('learn'); return; }
  const us = levelUnits(code), p = levelProgress(code);
  const cards = us.map((u, idx) => {
    const num = `<div class="level-badge" style="width:52px;height:52px;border-radius:16px;font-size:20px">${idx + 1}</div>`;
    if (u.soon) {
      return `<div class="list-item soon">${num}<div class="grow"><b>${esc(u.title)}</b><div class="small muted">${esc(u.grammar)}</div><div class="small muted"${hlAttr()} style="font-weight:600;margin-top:2px">${hl('Coming soon', 'เร็วๆ นี้')}</div></div></div>`;
    }
    if (!unitUnlocked(code, idx)) {
      return `<button class="list-item" data-locked="1"><div class="level-badge locked" style="width:52px;height:52px;border-radius:16px"><span style="width:22px;height:22px;display:inline-flex">${I.lock}</span></div>
        <div class="grow"><b>${esc(u.title)}</b><div class="small muted"${hlAttr()}>${hl(`Get 1 star in every lesson of Unit ${idx} first`, `ได้ 1 ดาวในทุกบทเรียนของ Unit ${idx} ก่อน`)}</div></div></button>`;
    }
    const d = unitDone(u);
    return `<button class="list-item" data-unit="${u.id}">${num}<div class="grow"><b>${esc(u.title)}</b><div class="small muted">${esc(u.grammar)}</div>
      <div class="bar" style="margin-top:8px"><i style="width:${d / UNIT_SKILLS.length * 100}%"></i></div>
      <div class="small muted"${hlAttr()} style="margin-top:4px">${hl(`${d} of ${UNIT_SKILLS.length} lessons`, `${d} จาก ${UNIT_SKILLS.length} บทเรียน`)} · <span class="gold">${starsText(Math.min(3, Math.round(unitStars(u) / UNIT_MAX_STARS * 3)))}</span> ${unitStars(u)}/${UNIT_MAX_STARS}</div></div></button>`;
  }).join('');
  view.innerHTML = `
    <div class="row between"><button class="btn ghost small" id="back" style="width:auto;padding-left:0">‹ Learn</button>${langChipHtml()}</div>
    <h1>${L.code} · ${L.name}</h1>
    <div class="bar" style="margin:10px 0 4px"><i style="width:${p.total ? Math.round(p.done / p.total * 100) : 0}%"></i></div>
    <p class="small muted" style="margin:0 0 8px"${hlAttr()}>${hl(`${p.done} of ${p.total} lessons passed · ★ ${p.stars} of ${p.maxStars}`, `ผ่าน ${p.done} จาก ${p.total} บทเรียน · ★ ${p.stars} จาก ${p.maxStars}`)}</p>
    ${us.length ? cards : `<div class="card empty"><h2${hlAttr()}>${hl('Coming soon', 'เร็วๆ นี้')}</h2><p class="muted"${hlAttr()}>${hl('This level will arrive in a later update.', 'ระดับนี้จะมาในการอัปเดตครั้งต่อไป')}</p></div>`}
    ${examCardHtml(code)}`;
  $('#back').onclick = () => go('learn');
  bindLangChip(view);
  bindExamCard(view, code);
  $$('[data-unit]', view).forEach(b => b.onclick = () => go('unit/' + b.dataset.unit));
  $$('[data-locked]', view).forEach(b => b.onclick = () => toast(hl('Finish the previous unit first', 'เรียนหน่วยก่อนหน้าให้จบก่อน')));
};

ROUTES.unit = (view, [uid]) => {
  const f = findUnit(uid);
  if (!f || !unitUnlocked(f.code, f.idx)) { go('learn'); return; }
  const u = f.unit, A = state.activeLesson;
  const rows = SKILLS.map(s => {
    const r = lessonRec(uid, s.id);
    const going = A && A.unitId === uid && A.skill === s.id && A.step > 0;
    return `<button class="list-item" data-skill="${s.id}">
      <div class="level-badge" style="width:52px;height:52px;border-radius:16px;font-size:26px">${s.icon}</div>
      <div class="grow"><b>${s.name}</b><div class="small muted"${hlAttr()}>${hl(s.desc, s.descTh)}</div>
        <div class="small"${hlAttr()} style="margin-top:2px">${r.attempts ? `<span class="gold">${starsText(r.stars)}</span> · ${hl('best', 'ดีที่สุด')} ${s.id === 'speaking' ? hl('completed', 'เสร็จแล้ว') : r.best + '%'}` : `<span class="muted">${hl('Not started', 'ยังไม่เริ่ม')}</span>`}${going ? ` · <b style="color:var(--p1)">${hl('Continue', 'เรียนต่อ')}</b>` : ''}</div></div>
    </button>`;
  }).join('');
  view.innerHTML = `
    <div class="row between"><button class="btn ghost small" id="back" style="width:auto;padding-left:0">‹ ${f.code}</button>${langChipHtml()}</div>
    <span class="chip" style="display:flex;width:fit-content">Unit ${f.idx + 1} · ${esc(u.grammar)}</span>
    <h1>${esc(u.title)}</h1>
    <p class="small muted" style="margin:0 0 8px"${hlAttr()}>${hl(`${unitDone(u)} of ${UNIT_SKILLS.length} lessons passed · ★ ${unitStars(u)} of ${UNIT_MAX_STARS}. Do the lessons in any order.`, `ผ่าน ${unitDone(u)} จาก ${UNIT_SKILLS.length} บทเรียน · ★ ${unitStars(u)} จาก ${UNIT_MAX_STARS} ทำบทเรียนลำดับไหนก็ได้`)}</p>
    ${rows}`;
  $('#back').onclick = () => go('level/' + f.code);
  bindLangChip(view);
  $$('[data-skill]', view).forEach(b => b.onclick = () => openLesson(uid, b.dataset.skill));
};

/* ================= Lesson player ================= */
ROUTES.lesson = (view, [uid, skill]) => {
  const f = findUnit(uid);
  if (!f || !UNIT_SKILLS.includes(skill) || !unitUnlocked(f.code, f.idx)) { go('learn'); return; }
  let A = state.activeLesson;
  if (!A || A.unitId !== uid || A.skill !== skill) A = startLesson(uid, skill);
  lessonView(view, A, f.unit);
};

function lessonView(view, A, unit) {
  A.given = A.given || {};
  const total = A.steps.length;
  if (A.step >= total) { finishLesson(A, unit); return; }
  // A.step = furthest step reached; A.pos = the step being viewed (behind A.step after pressing Back)
  if (A.pos == null || A.pos > A.step) A.pos = A.step;
  if (A.pos < A.step && TEST_KINDS.includes(A.steps[A.pos].k)) A.pos = A.step;   // answered questions are never shown again
  const i = A.pos;
  const st = A.steps[i];
  if (!A.langs[i]) A.langs[i] = state.settings.helpLang;      // language is locked when the question starts
  const lang = A.langs[i];
  A.last = Date.now(); save();
  view.innerHTML = `
    <div class="test-top">
      <button class="icon-btn" id="quit" aria-label="Stop lesson">${I.close}</button>
      <div class="bar"><i style="width:${Math.round(i / total * 100)}%"></i></div>
      <span class="small muted">${i + 1}/${total}</span>
      <button class="chip lang-chip" id="lang" aria-label="Help language">${state.settings.helpLang === 'th' ? 'ไทย' : 'EN'}</button>
    </div>
    <div id="ex"></div>`;
  $('#quit').onclick = async () => {
    const ok = await confirmModal({ title: 'Stop the lesson?', text: 'Your place is saved. You can continue later.', okText: 'Stop for now' });
    if (ok) { TTS.stop(); ASR.stop(); go('unit/' + A.unitId); }
  };
  $('#lang').onclick = () => {
    state.settings.helpLang = state.settings.helpLang === 'th' ? 'en' : 'th'; save();
    $('#lang').textContent = state.settings.helpLang === 'th' ? 'ไทย' : 'EN';
    if (st.k === 'brief' || st.k === 'testIntro') { A.langs[i] = state.settings.helpLang; render(); return; }   // intro page changes right away
    toast('Help language will change from the next question');
  };
  const box = $('#ex', view);
  const next = () => {
    A.spent += Math.min(120, (Date.now() - A.last) / 1000);
    A.step = Math.max(A.step, i + 1); A.pos = i + 1; save(); render();
  };
  // Back is offered on study pages only: never on or right after a test question
  const canBack = i > 0 && !TEST_KINDS.includes(st.k) && !TEST_KINDS.includes(A.steps[i - 1].k);
  const back = () => {
    TTS.stop(); ASR.stop(); Recorder.stop();
    A.spent += Math.min(120, (Date.now() - A.last) / 1000);
    A.pos = i - 1; save(); render();
  };
  const simple = (html, label, disabled) => {
    box.innerHTML = html + bottomHtml(label, disabled, canBack ? (lang === 'th' ? 'ย้อนกลับ' : 'Back') : '');
    const bb = $('[data-back]', box); if (bb) bb.onclick = back;
    return $('[data-next]', box);
  };

  if (st.k === 'brief') {
    const sk = SKILLS.find(s => s.id === A.skill), g = SKILL_GUIDE[A.skill], br = (unit.brief || {})[A.skill];
    const th = lang === 'th' ? ' lang="th"' : '';
    const li = arr => arr.map(x => `<li${th}>${esc(tr(x, lang))}</li>`).join('');
    const h = (en, thai) => lang === 'th' ? thai : en;
    const btn = simple(`<span class="chip">${sk.icon} ${sk.name} · Unit ${findUnit(A.unitId).idx + 1}</span>
      <h1 style="margin-top:10px">${esc(unit.title)}</h1>
      ${br ? `<div class="card"><h3${th}>${h('What you will learn', 'สิ่งที่จะได้เรียน')}</h3><p style="margin:0"${th}>${esc(tr(br.goal, lang))}</p></div>
      <div class="card"><h3${th}>${h('Key points', 'ประเด็นสำคัญ')}</h3><ul class="steps">${li(br.points)}</ul></div>` : ''}
      <div class="card"><h3${th}>${h('How this lesson works', 'บทเรียนนี้เรียนอย่างไร')}</h3><ol class="steps">${li(g.how)}</ol></div>
      <div class="card"><h3${th}>${h('Study tips', 'เคล็ดลับการเรียน')}</h3><ul class="steps">${li(g.tips)}</ul></div>
      <div class="card"><h3${th}>${h('About the test', 'เกี่ยวกับแบบทดสอบ')}</h3><p style="margin:0"${th}>${esc(tr(TEST_INFO[A.skill === 'speaking' ? 'speaking' : 'test'], lang))}</p></div>`, h('Start learning', 'เริ่มเรียน'));
    btn.onclick = next;
  } else if (st.k === 'testIntro') {
    const th = lang === 'th' ? ' lang="th"' : '';
    const lines = [
      G(`${st.n} questions.`, `${st.n} ข้อ`),
      G('The questions are new each time you study this lesson.', 'ข้อสอบจะเป็นชุดใหม่ทุกครั้งที่กลับมาเรียนบทนี้'),
      G('After each answer you see if it is right.', 'ตอบแต่ละข้อแล้วจะรู้ผลทันที'),
      G('At the end you see all the correct answers with reasons.', 'เมื่อจบจะเฉลยทุกข้อพร้อมเหตุผล'),
      G('60% = 1 star · 80% = 2 stars · 95% = 3 stars.', '60% = 1 ดาว · 80% = 2 ดาว · 95% = 3 ดาว')
    ];
    const btn = simple(`<div class="center" style="padding-top:12px"><div style="font-size:60px">📝</div><h1>Ready for the test?</h1></div>
      <div class="card"><ul class="steps">${lines.map(x => `<li${th}>${esc(tr(x, lang))}</li>`).join('')}</ul></div>`, 'Start the test');
    btn.onclick = next;
  } else if (st.k === 'card') {
    const w = unit.vocab[st.wi];
    const btn = simple(`<span class="chip"${lang === 'th' ? ' lang="th"' : ''}>${lang === 'th' ? `คำศัพท์ใหม่ ${st.wi + 1} จาก ${unit.vocab.length}` : `New word ${st.wi + 1} of ${unit.vocab.length}`}</span>
      <div class="flash"><div class="flash-e">${esc(w.e)}</div><div class="flash-w">${esc(w.w)}</div>${lang === 'th' && (window.READINGS || {})[w.w.toLowerCase()] ? `<div class="flash-rd" lang="th">(${esc(readingDashed(window.READINGS[w.w.toLowerCase()]))})</div>` : ''}
        <div class="row" style="justify-content:center;flex-wrap:wrap"><button class="btn small secondary" data-say="w">${I.volume} ${lang === 'th' ? 'คำศัพท์' : 'Word'}</button><button class="btn small secondary" data-say="ex">${I.volume} ${lang === 'th' ? 'ประโยค' : 'Sentence'}</button></div>
        <div class="flash-m" ${lang === 'th' ? 'lang="th"' : ''}>${esc(lang === 'th' ? w.th : w.en)}</div>
        <p class="flash-ex">“${esc(w.ex)}”</p>${lang === 'th' ? `<p class="muted small" lang="th" style="margin-top:0">${esc(w.exTh)}</p>` : ''}</div>`, 'Next');
    $$('[data-say]', box).forEach(b => b.onclick = () => TTS.speak(b.dataset.say === 'w' ? w.w : w.ex));
    btn.onclick = next;
  } else if (st.k === 'intro') {
    if (st.ctx === 'listening') {
      const l = unit.listening;
      const btn = simple(`<span class="chip">${esc(l.title)}</span><p class="muted">${esc(TXT.listenIntro[lang])}</p>${playerHtml()}
        <p class="small muted center"${lang === 'th' ? ' lang="th"' : ''}>${lang === 'th' ? 'ซ่อนข้อความไว้เพื่อให้ฝึกฟัง' : 'The text is hidden so you can practise listening.'}</p>`, 'Start questions');
      bindPlayer(box, speakText(l.text)); btn.onclick = next;
    } else {
      const r = unit.reading;
      const btn = simple(`<span class="chip">${esc(r.title)}</span><p class="muted">${esc(TXT.readIntro[lang])}</p>
        <div class="passage">${tapWords(r.text)}</div>
        <div class="card"><h3>${esc(TXT.tip[lang])}</h3><p style="margin:0" ${lang === 'th' ? 'lang="th"' : ''}>${esc(r.tip[lang])}</p></div>`, 'Start questions');
      bindTapWords(box); btn.onclick = next;
    }
  } else if (st.k === 'wrap') {
    const isL = st.ctx === 'listening';
    const src = isL ? unit.listening : unit.reading;
    const btn = simple(`<h2${lang === 'th' ? ' lang="th"' : ''}>${lang === 'th' ? (isL ? 'เก่งมาก — นี่คือบทฟัง' : 'เก่งมาก — อ่านอีกครั้ง') : (isL ? 'Well done — here is the text' : 'Well done — read it again')}</h2>
      <div class="passage">${isL ? multiline(src.text) : tapWords(src.text)}</div>
      ${isL ? playerHtml() : ''}
      <button class="btn secondary" id="showtr" style="margin-top:14px"${lang === 'th' ? ' lang="th"' : ''}>${lang === 'th' ? 'แสดงคำแปลภาษาไทย' : 'Show summary'}</button>
      <div id="tr" style="display:none" class="passage" ${lang === 'th' ? 'lang="th"' : ''}>${lang === 'th' ? multiline(src.textTh) : esc(src.gist)}</div>`, lang === 'th' ? 'เสร็จสิ้น' : 'Finish');
    if (isL) bindPlayer(box, speakText(src.text)); else bindTapWords(box);
    $('#showtr', box).onclick = () => { $('#tr', box).style.display = 'block'; $('#showtr', box).style.display = 'none'; };
    btn.onclick = next;
  } else if (st.k === 'free') {
    const btn = simple(`<span class="chip">${lang === 'th' ? 'เขียนอิสระ' : 'Free writing'}</span>
      <p class="q-text" ${lang === 'th' ? 'lang="th"' : ''}>${esc(tr(st.prompt, lang))}</p>
      <p class="small muted">${esc(TXT.freeWrite[lang])} ${lang === 'th' ? 'การเขียนอิสระไม่มีคะแนน' : 'Free writing is not scored.'}</p>
      <textarea class="free" placeholder="Write here…"></textarea>
      <button class="btn secondary" id="wcheck" style="margin-top:12px;display:none">Check my writing</button>
      <div id="wres"></div>
      <button class="btn secondary" id="sample" style="margin-top:12px">${lang === 'th' ? 'ดูตัวอย่างคำตอบ' : 'Show example answer'}</button>
      <div id="sampleBox" style="display:none"><div class="passage"><b>Example</b><br>${esc(st.sample)}</div>
        <div class="card"><h3>${esc(TXT.checklist[lang])}</h3>${st.checklist.map((c, k) => `<label class="check"><input type="checkbox" data-c="${k}"> <span ${lang === 'th' ? 'lang="th"' : ''}>${esc(tr(c, lang))}</span></label>`).join('')}</div></div>`, lang === 'th' ? 'เสร็จสิ้น' : 'Finish', true);
    $('#sample', box).onclick = () => { $('#sampleBox', box).style.display = 'block'; $('#sample', box).style.display = 'none'; btn.disabled = false; };
    /* Free, on-device check by rules (writingcheck.js). Hints only: no score, no stars. */
    const ta = $('textarea.free', box), wb = $('#wcheck', box), wr = $('#wres', box), th = lang === 'th';
    ta.addEventListener('input', () => { wb.style.display = ta.value.trim().length >= 10 ? '' : 'none'; });
    wb.textContent = th ? 'ตรวจงานเขียนของฉัน' : 'Check my writing';
    wb.onclick = () => {
      const list = window.WritingCheck ? WritingCheck.check(ta.value, st.uid, tr(st.prompt, 'en')) : [];
      const tips = list.filter(r => !r.ok).length, kid = state.settings.mode === 'kid';
      const head = !tips
        ? (kid ? G('Well done! Everything I can check looks good 🌟', 'เก่งมาก! เท่าที่ฉันตรวจได้ ดูดีทุกข้อ 🌟') : G('I found nothing to fix.', 'ฉันไม่พบอะไรที่ต้องแก้'))
        : (kid ? G('Nice try! Here are some friendly tips 💛', 'พยายามได้ดี! มีคำแนะนำเล็กน้อย 💛') : G('A few things to look at:', 'มีบางอย่างให้ลองตรวจดู:'));
      wr.innerHTML = `<div class="card wc-box"><h3>${esc(tr(G('Quick check (not scored)', 'ตรวจเบื้องต้น (ไม่นับคะแนน)'), lang))}</h3>
        <p ${th ? 'lang="th"' : ''} style="margin-top:0"><b>${esc(tr(head, lang))}</b></p>
        ${list.map(r => `<div class="wc ${r.ok ? 'ok' : 'tip'}"><span aria-hidden="true">${r.ok ? '✅' : '💡'}</span><span ${th ? 'lang="th"' : ''}>${esc(th ? r.th : r.en)}</span></div>`).join('')}
        <p class="small muted" ${th ? 'lang="th"' : ''} style="margin-bottom:0">${esc(tr(G('This is only a quick check by rules. It cannot understand meaning, so also check your own writing with the list below.', 'นี่เป็นเพียงการตรวจเบื้องต้นด้วยกฎ ไม่เข้าใจความหมายของประโยค จึงควรตรวจงานเขียนเองด้วยรายการด้านล่างอีกครั้ง'), lang))}</p></div>`;
    };
    btn.onclick = next;
  } else if (st.k === 'speak') {
    const thL = lang === 'th', thA = thL ? ' lang="th"' : '';
    const btn = simple(`<span class="chip"${thA}>${thL ? `การพูด · ${st.n} จาก ${st.of}` : `Speaking · ${st.n} of ${st.of}`}</span><p class="small muted"${thA} style="margin:8px 0 0">${thL ? 'ฝึกเท่านั้น — ไม่มีคะแนน' : 'Practice only — not scored.'}</p>${speakingBlock(st.sentence, lang)}`, 'Next');
    bindSpeaking(box, st.sentence);
    btn.onclick = () => { ASR.stop(); Recorder.stop(); next(); };
  } else if (st.k === 'speakq') {
    const thL = lang === 'th', thA = thL ? ' lang="th"' : '';
    const btn = simple(`<span class="chip"${thA}>${thL ? 'การพูด · ถึงตาคุณ' : 'Speaking · your turn'}</span><p class="small muted"${thA} style="margin:8px 0 0">${thL ? 'ตอบออกเสียง ฝึกเท่านั้น — ไม่มีคะแนน' : 'Answer out loud. Practice only — not scored.'}</p>
      <div class="card"><div class="target-sentence">${esc(st.q)}</div>
        <button class="btn small secondary" id="hearq" style="margin-top:12px">${I.volume} ${thL ? 'ฟังคำถาม' : 'Listen to the question'}</button></div>
      <button class="btn secondary" id="ex-show">${thL ? 'ดูตัวอย่างคำตอบ' : 'Show example answer'}</button><div id="exBox" style="display:none">${speakingBlock(st.sample, lang)}</div>`, thL ? 'เสร็จสิ้น' : 'Finish');
    $('#hearq', box).onclick = () => TTS.speak(st.q);
    $('#ex-show', box).onclick = () => { $('#exBox', box).style.display = 'block'; $('#ex-show', box).style.display = 'none'; bindSpeaking($('#exBox', box), st.sample); };
    btn.onclick = () => { ASR.stop(); Recorder.stop(); next(); };
  } else {
    exercise(box, st, lang, unit, (ok, given) => { A.results[i] = ok; A.given[i] = given || ''; A.step = Math.max(A.step, i + 1); save(); }, next, undefined, true);
  }
}

/* Answer key item for one scored question: what was asked, your answer, the correct one, and why */
function reviewItem(A, unit, i, n) {
  const st = A.steps[i], lang = A.langs[i] || state.settings.helpLang, th = lang === 'th';
  const ok = !!A.results[i], given = A.given[i] || '';
  const V = unit.vocab, byWord = w => V.find(x => x.w === w);
  const item = { n, ok, given, why: st.why ? tr(st.why, lang) : '', note: '', label: '', correct: '', target: '' };
  if (st.k === 'mc') {
    item.correct = tr(st.options[st.a], 'en');
    item.label = st.instr === 'meaning' ? `What does “${st.word}” mean?` : st.instr === 'pickWord' ? tr(st.q, 'en') : st.q;
    if (!ok) {
      const ci = st.options.findIndex(o => tr(o, 'en') === given);
      if (st.instr === 'meaning' && ci >= 0 && st.ow) {
        item.note = th ? `คุณเลือกความหมายของคำว่า “${st.ow[ci]}” ไม่ใช่ “${st.word}”` : `You chose the meaning of “${st.ow[ci]}”, not “${st.word}”.`;
      } else if ((st.instr === 'fill' || st.instr === 'pickWord') && ci >= 0 && byWord(st.options[ci])) {
        const x = byWord(st.options[ci]);
        item.note = st.instr === 'fill'
          ? (th ? `“${x.w}” แปลว่า ${x.th} จึงใช้เติมประโยคนี้ไม่ได้` : `“${x.w}” means ${x.en}, so it does not fit this sentence.`)
          : (th ? `“${x.w}” แปลว่า ${x.th} เป็นคนละความหมายกับที่ถาม` : `“${x.w}” means ${x.en}. That is a different meaning.`);
      } else {
        item.note = th ? `คุณตอบ “${given}” ซึ่งยังไม่ถูกต้อง ลองกลับไปอ่านหรือฟังข้อความอีกครั้ง` : `You answered “${given}”. That is not correct. Go back to the text and check.`;
      }
    }
  } else {
    // typed or ordered answers: show which words were wrong
    const answers = st.k === 'order' ? [st.answer] : st.answers;
    item.correct = answers[0];
    item.label = st.instr === 'dictWord' ? 'Listen and type the word.' : st.instr === 'dictSent' ? 'Listen and type the sentence.'
      : st.instr === 'translate' ? st.stim : st.instr === 'order' ? 'Put the words in order.' + (th && st.th ? ' ' + st.th : '') : st.q;
    if (!ok) {
      let best = answers[0], bs = -1;
      answers.forEach(a => { const s = compareWords(a, given).score; if (s > bs) { bs = s; best = a; } });
      item.target = best;
      const r = compareWords(best, given);
      const missing = r.tokens.filter((w, k) => !r.hit[k]);
      const extra = given.split(/\s+/).filter(Boolean).length > r.tokens.length;
      item.note = missing.length
        ? (th ? `ตรวจคำเหล่านี้อีกครั้ง: ${missing.join(', ')}` : `Check these words: ${missing.join(', ')}.`)
        : (extra ? (th ? 'คุณเขียนคำเกินมา' : 'You wrote extra words.') : '');
    }
  }
  return item;
}
function finishLesson(A, unit) {
  const f = findUnit(A.unitId);
  const scored = A.steps.map((s, i) => s.score ? i : -1).filter(i => i >= 0);
  const correct = scored.filter(i => A.results[i]).length;
  const total = scored.length;
  const pct = total ? Math.round(correct / total * 100) : 100;
  const speaking = A.skill === 'speaking';
  const stars = speaking ? 1 : pct >= 95 ? 3 : pct >= 80 ? 2 : pct >= 60 ? 1 : 0;
  const key = A.unitId + ':' + A.skill;
  const rec = state.lessons[key] || { stars: 0, best: 0, attempts: 0 };
  const wasUnlocked = f.idx + 1 < levelUnits(f.code).length ? unitUnlocked(f.code, f.idx + 1) : true;
  const improved = stars > rec.stars;
  const snap = rewardSnapshot(), prevStars = rec.stars;
  rec.stars = Math.max(rec.stars, stars); rec.best = Math.max(rec.best, pct); rec.attempts++; rec.lastDate = todayKey();
  state.lessons[key] = rec;
  const D = dailyRec(), Wk = ensureWeek();
  if (stars >= 1) { D.lessons++; Wk.lessons++; }
  if (!speaking && pct >= 80) D.good++;
  if (!speaking && stars === 3) D.three++;
  Wk.stars += Math.max(0, stars - prevStars);
  let newWords = 0;
  if (A.skill === 'vocab') {
    const due = addDays(todayKey(), 1);
    unit.vocab.forEach(w => {
      const k = unit.id + ':' + w.w;
      if (!state.vocab[k]) { state.vocab[k] = { box: 1, due, added: todayKey() }; newWords++; }
    });
  }
  const nowUnlocked = f.idx + 1 < levelUnits(f.code).length ? unitUnlocked(f.code, f.idx + 1) : true;
  A.spent += Math.min(120, (Date.now() - A.last) / 1000);
  state.lastResult = {
    unitId: A.unitId, skill: A.skill, pct, correct, total, stars, speaking, newWords, improved,
    secs: Math.round(A.spent), unlocked: (!wasUnlocked && nowUnlocked) ? levelUnits(f.code)[f.idx + 1].title : '',
    review: scored.map((i, n) => reviewItem(A, unit, i, n + 1))
  };
  state.activeLesson = null;
  const out = checkRewards(true), now = rewardSnapshot();
  state.lastResult.rewards = {
    stickers: now.earned.filter(id => !snap.earned.includes(id)).map(stickerOf),
    golds: now.gold.filter(id => !snap.gold.includes(id)).map(stickerOf),
    badges: out.badges, gift: out.gift, weekly: out.weekly,
    mascot: mascotStage(now.stars) > mascotStage(snap.stars) ? mascotStage(now.stars) : null
  };
  save();
  go('done');
}
function answerKeyHtml(items) {
  const wrong = items.filter(x => !x.ok).length;
  const rows = items.map(x => {
    const diff = !x.ok && x.target ? wordsHtml(compareWords(x.target, x.given)) : '';
    return `<div class="rv ${x.ok ? 'ok' : 'bad'}">
      <div class="rv-h"><span class="rv-n">${x.n}</span><span class="rv-q">${esc(x.label)}</span><span class="rv-m">${x.ok ? '✓' : '✗'}</span></div>
      ${x.ok ? '' : `<div class="rv-l">Your answer: <b>${esc(x.given || '—')}</b></div>`}
      <div class="rv-l">Correct answer: <b>${esc(x.correct)}</b></div>
      ${diff ? `<div class="rv-d">${diff}</div>` : ''}
      ${x.note ? `<div class="rv-l rv-note"><b>What went wrong:</b> ${esc(x.note)}</div>` : ''}
      ${x.why ? `<div class="rv-l"><b>Why:</b> ${esc(x.why)}</div>` : ''}
      ${x.whyTh ? `<div class="rv-l" lang="th"><b>เหตุผล:</b> ${esc(x.whyTh)}</div>` : ''}
    </div>`;
  }).join('');
  return `<div class="card"><h2>Answer key</h2>
    <p class="small muted" style="margin-top:0"${hlAttr()}>${wrong ? hl(`${wrong} question${wrong === 1 ? '' : 's'} to learn from. Read the reasons below.`, `มี ${wrong} ข้อให้เรียนรู้ อ่านเหตุผลด้านล่าง`) : hl('All correct. Read the reasons to remember them.', 'ถูกทุกข้อ อ่านเหตุผลเพื่อช่วยจำ')}</p>${rows}</div>`;
}

let doneFxFor = null, examFxFor = null;
ROUTES.done = view => {
  const R = state.lastResult;
  const f = R && findUnit(R.unitId);
  if (!R || !f) { go('home'); return; }
  const kid = state.settings.mode === 'kid';
  const skill = SKILLS.find(s => s.id === R.skill);
  const praise = kid
    ? hl(['Keep going! You can do it! 💪', 'Good try! 🌈', 'Great job! 🌟', 'Amazing! You are a star! 🎉'], ['สู้ต่อไป! คุณทำได้! 💪', 'พยายามได้ดี! 🌈', 'เยี่ยมมาก! 🌟', 'สุดยอด! คุณคือดาวเด่น! 🎉'])[R.stars]
    : hl(['Keep practising.', 'Passed.', 'Very good.', 'Excellent.'], ['ฝึกต่อไปนะ', 'ผ่านแล้ว', 'ดีมาก', 'ยอดเยี่ยม'])[R.stars];
  const idx = UNIT_SKILLS.indexOf(R.skill);
  const nextSkill = UNIT_SKILLS[idx + 1];
  const mins = R.secs >= 60 ? hl(`${Math.floor(R.secs / 60)} min ${R.secs % 60} s`, `${Math.floor(R.secs / 60)} นาที ${R.secs % 60} วินาที`) : hl(`${R.secs} s`, `${R.secs} วินาที`);
  view.innerHTML = `
    ${langRowHtml()}
    <div class="center" style="padding-top:6px">
      <span class="chip">${skill.icon} ${skill.name} · ${esc(f.unit.title)}</span>
      <div class="stars big">${[1, 2, 3].map(n => `<span class="star ${n <= R.stars ? 'on' : ''}" style="animation-delay:${0.3 + n * 0.3}s">★</span>`).join('')}</div>
      <h1 style="margin-top:6px"${hlAttr()}>${R.speaking ? hl('Completed!', 'เสร็จแล้ว!') : R.pct + '%'}</h1>
      <p class="muted" style="margin-top:0"><b>${esc(nickName())}</b> — ${esc(praise)}</p>
      ${!R.speaking && R.stars === 0 ? `<p class="small muted"${hlAttr()}>${hl('You need 60% to earn a star. Study the answer key below, then try again!', 'ต้องได้ 60% จึงจะได้ดาว ศึกษาเฉลยด้านล่าง แล้วลองอีกครั้ง!')}</p>` : ''}
      ${R.improved ? `<p class="small" style="color:var(--ok);font-weight:700"${hlAttr()}>${hl('New best!', 'สถิติใหม่!')}</p>` : ''}
    </div>
    <div class="grid2">
      ${R.speaking ? '' : `<div class="stat"><b>${R.correct} / ${R.total}</b><span${hlAttr()}>${hl('Correct', 'ถูก')}</span></div><div class="stat"><b>${R.total - R.correct}</b><span${hlAttr()}>${hl('To improve', 'ต้องปรับปรุง')}</span></div>`}
      <div class="stat"><b>${mins}</b><span${hlAttr()}>${hl('Time', 'เวลา')}</span></div>
      ${R.skill === 'vocab' ? `<div class="stat"><b>${R.newWords}</b><span${hlAttr()}>${hl('New words for Review', 'คำใหม่เข้า Review')}</span></div>` : ''}
    </div>
    ${R.unlocked ? `<div class="card" style="text-align:center"><b${hlAttr()}>${hl('🔓 Unlocked: ', '🔓 ปลดล็อก: ')}${esc(R.unlocked)}</b></div>` : ''}
    ${rewardsBoxHtml(R.rewards)}
    ${R.review && R.review.length ? answerKeyHtml(R.review) : ''}
    <div class="stack" style="margin-top:16px">
      ${nextSkill ? `<button class="btn" id="nextl"${hlAttr()}>${hl('Next lesson: ', 'บทเรียนถัดไป: ')}${SKILLS[idx + 1].name}</button>` : ''}
      <button class="btn ${nextSkill ? 'secondary' : ''}" id="again"${hlAttr()}>${hl('Study again (new test)', 'เรียนอีกครั้ง (ข้อสอบชุดใหม่)')}</button>
      <button class="btn ghost" id="unit"${hlAttr()}>${hl('Back to unit', 'กลับไปหน้าหน่วย')}</button>
    </div>`;
  bindLangChip(view);
  bindRewards(view);
  if (R.stars > 0 && doneFxFor !== R) {   // sound and confetti once, not again when the language is switched
    doneFxFor = R;
    setTimeout(() => { SFX.play(R.stars === 3 ? 'done' : 'star'); }, 600);
    confetti(kid ? 60 : (R.stars === 3 ? 18 : 8));
  }
  $('#again').onclick = () => openLesson(R.unitId, R.skill);
  $('#unit').onclick = () => go('unit/' + R.unitId);
  if (nextSkill) $('#nextl').onclick = () => openLesson(R.unitId, nextSkill);
};

/* ================= Review: vocabulary (Leitner boxes) ================= */
const BOX_DAYS = [1, 2, 4, 7, 15, 30];
const REVIEW_LIMIT = 30;
function addDays(key, n) { const [y, m, d] = key.split('-').map(Number); return dateKey(new Date(y, m - 1, d + n)); }
function wordIndex() {
  const map = {};
  Object.keys(LEVEL_DATA).forEach(code => LEVEL_DATA[code].units.forEach(u => { if (!u.soon) u.vocab.forEach(w => { map[u.id + ':' + w.w] = { unit: u, w }; }); }));
  return map;
}
function dueKeys() {
  const idx = wordIndex(), t = todayKey();
  return Object.keys(state.vocab).filter(k => idx[k] && state.vocab[k].due <= t).sort((a, b) => state.vocab[a].due.localeCompare(state.vocab[b].due));
}
function reviewQuota() { const l = state.reviewLog; return REVIEW_LIMIT - (l.date === todayKey() ? l.count : 0); }
function dueCount() { return Math.max(0, Math.min(dueKeys().length, reviewQuota())); }

let RV = null;   // current review session (kept in memory)
function reviewStepFor(key, i) {
  const { unit, w } = wordIndex()[key];
  let kind = i % 3;
  if (kind === 2 && !blankSentence(w.ex, w.w)) kind = 1;
  if (kind === 0) {
    const others = shuffle(unit.vocab.filter(x => x !== w)).slice(0, 3);
    const all = shuffle([w, ...others]);
    return { k: 'mc', instr: 'meaningListen', audioText: w.w, options: all.map(x => ({ en: x.en, th: x.th })), a: all.indexOf(w) };
  }
  if (kind === 1) return { k: 'type', instr: 'meaningType', q: { en: w.en, th: w.th }, answers: [w.w] };
  return { k: 'type', instr: 'typeFill', blank: 1, q: blankSentence(w.ex, w.w), answers: [w.w], hint: `Starts with “${w.w[0]}”` };
}
ROUTES.review = view => {
  if (RV && RV.i < RV.queue.length) { reviewStep(view); return; }
  if (RV && RV.queue.length) { reviewDone(view); return; }
  const keys = Object.keys(state.vocab).filter(k => wordIndex()[k]);
  const mastered = keys.filter(k => state.vocab[k].box === 6).length;
  const n = dueCount(), allDue = dueKeys().length;
  let msg;
  if (!keys.length) msg = hl('Finish a Vocabulary lesson and its words will appear here.', 'เรียนบทคำศัพท์ให้จบ แล้วคำศัพท์จะมาปรากฏที่นี่');
  else if (allDue > 0 && n === 0) msg = hl(`You reached today's limit of ${REVIEW_LIMIT} words. Come back tomorrow!`, `วันนี้ทบทวนครบ ${REVIEW_LIMIT} คำแล้ว พรุ่งนี้มาต่อนะ!`);
  else if (n === 0) {
    const next = keys.map(k => state.vocab[k].due).sort()[0];
    msg = hl(`Nothing to review right now. Next review: ${fmtDate(next + 'T12:00:00')}.`, `ตอนนี้ไม่มีคำให้ทบทวน ทบทวนครั้งถัดไป: ${fmtDate(next + 'T12:00:00')}`);
  } else msg = hl(`${n} word${n === 1 ? '' : 's'} ready to review today.`, `วันนี้มี ${n} คำพร้อมทบทวน`);
  view.innerHTML = `
    <div class="row between"><h1 style="margin:0">Review</h1>${langChipHtml()}</div>
    <div class="card empty">
      <div class="fi">${I.review}</div>
      <h2${hlAttr()}>${hl('Vocabulary review', 'ทบทวนคำศัพท์')}</h2>
      <p class="muted"${hlAttr()}>${esc(msg)}</p>
      ${n > 0 ? `<button class="btn" id="start"${hlAttr()}>${hl('Start review', 'เริ่มทบทวน')}</button>` : ''}
    </div>
    <div class="grid2">
      <div class="stat"><b>${keys.length}</b><span${hlAttr()}>${hl('Words learned', 'คำที่เรียนแล้ว')}</span></div>
      <div class="stat"><b>${mastered}</b><span${hlAttr()}>${hl('Well remembered', 'จำได้ดี')}</span></div>
    </div>
    <p class="small muted center"${hlAttr()}>${hl('Words come back after 1, 2, 4, 7, 15 and 30 days. A wrong answer sends the word back to the start.', 'คำศัพท์จะกลับมาหลังผ่านไป 1, 2, 4, 7, 15 และ 30 วัน ถ้าตอบผิดคำนั้นจะกลับไปเริ่มใหม่')}</p>`;
  bindLangChip(view);
  const s = $('#start');
  if (s) s.onclick = () => {
    const queue = dueKeys().slice(0, reviewQuota());
    RV = { queue, i: 0, ok: 0, langs: {}, steps: {} };
    reviewDone.played = false;
    render();
  };
};
function reviewStep(view) {
  const i = RV.i, key = RV.queue[i];
  if (!RV.steps[i]) RV.steps[i] = reviewStepFor(key, i);
  if (!RV.langs[i]) RV.langs[i] = state.settings.helpLang;
  const st = RV.steps[i], lang = RV.langs[i], total = RV.queue.length;
  view.innerHTML = `
    <div class="test-top">
      <button class="icon-btn" id="quit" aria-label="Stop review">${I.close}</button>
      <div class="bar"><i style="width:${Math.round(i / total * 100)}%"></i></div>
      <span class="small muted">${i + 1}/${total}</span>
    </div><div id="ex"></div>`;
  $('#quit').onclick = () => { RV = null; render(); };
  exercise($('#ex', view), st, lang, null, ok => {
    const v = state.vocab[key], t = todayKey();
    v.box = ok ? Math.min(6, v.box + 1) : 1;
    v.due = addDays(t, BOX_DAYS[v.box - 1]); v.last = t;
    if (state.reviewLog.date !== t) state.reviewLog = { date: t, count: 0 };
    state.reviewLog.count++;
    state.rewards.counters.reviewed++;
    ensureWeek().reviewDays[t] = 1;
    if (ok) RV.ok++;
    save();
  }, () => { RV.i++; render(); });
}
function reviewDone(view) {
  const kid = state.settings.mode === 'kid';
  const total = RV.queue.length, ok = RV.ok;
  view.innerHTML = `
    <div class="row" style="justify-content:flex-end">${langChipHtml()}</div>
    <div class="center" style="padding-top:12px">
      <div style="font-size:64px">${kid ? '🎉' : '✅'}</div>
      <h1${hlAttr()}>${hl('Review finished', 'ทบทวนเสร็จแล้ว')}</h1>
      <p class="muted"${hlAttr()}>${kid ? hl('Super memory! ', 'ความจำเยี่ยม! ') : ''}${hl(`${ok} of ${total} correct.`, `ตอบถูก ${ok} จาก ${total} ข้อ`)}</p>
    </div>
    <button class="btn" id="fin"${hlAttr()}>${hl('Done', 'เสร็จสิ้น')}</button>`;
  bindLangChip(view);
  if (!reviewDone.played) { reviewDone.played = true; SFX.play('done'); if (kid) confetti(30); }
  $('#fin').onclick = () => { RV = null; reviewDone.played = false; render(); };
}

/* ================= Profile stats (Phase 2 item 8.7) ================= */
function profileStatsHtml() {
  const idx = wordIndex();
  const keys = Object.keys(state.vocab).filter(k => idx[k]);
  const mastered = keys.filter(k => state.vocab[k].box === 6).length;
  // Average score = mean of best % over attempted lessons (Speaking is not scored, so it is left out)
  const scored = Object.keys(state.lessons).filter(k => !k.endsWith(':speaking') && state.lessons[k].attempts > 0);
  const avg = scored.length ? Math.round(scored.reduce((n, k) => n + (state.lessons[k].best || 0), 0) / scored.length) + '%' : '–';
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const key = addDays(todayKey(), -i), [y, m, d] = key.split('-').map(Number);
    days.push({ sec: state.stats.secondsByDate[key] || 0, label: hl(['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'], ['อา', 'จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส'])[new Date(y, m - 1, d).getDay()], today: i === 0 });
  }
  const max = Math.max(60, ...days.map(x => x.sec));
  const bars = days.map(x => `<div class="wk-col${x.today ? ' today' : ''}"><div class="wk-bar"><i style="height:${x.sec ? Math.max(6, Math.round(x.sec / max * 100)) : 0}%"></i></div><b>${x.sec ? Math.round(x.sec / 60) : 0}</b><span>${x.label}</span></div>`).join('');
  return `<div class="grid2" style="margin-top:12px">
      <div class="stat"><b>${totalStars()}</b><span${hlAttr()}>${hl('Total stars', 'ดาวทั้งหมด')}</span></div>
      <div class="stat"><b>${avg}</b><span${hlAttr()}>${hl('Average score', 'คะแนนเฉลี่ย')}</span></div>
      <div class="stat"><b>${keys.length}</b><span${hlAttr()}>${hl('Words learned', 'คำที่เรียนแล้ว')}</span></div>
      <div class="stat"><b>${mastered}</b><span${hlAttr()}>${hl('Words mastered', 'คำที่จำได้แม่น')}</span></div>
    </div>
    <div class="card"><h2${hlAttr()}>${hl('Last 7 days', '7 วันที่ผ่านมา')}</h2><div class="wk-chart">${bars}</div><p class="small muted" style="margin:8px 0 0"${hlAttr()}>${hl('Study minutes per day', 'นาทีที่เรียนต่อวัน')}</p></div>`;
}

/* ================= Profile & Settings ================= */
ROUTES.profile = view => {
  const P = state.placement;
  const L = LEVELS.find(l => l.code === state.progress.currentLevel) || LEVELS[0];
  const cur = TTS.current();
  const voiceOpts = TTS.voices.map(v => `<option value="${esc(v.voiceURI)}" ${cur && v.voiceURI === cur.voiceURI ? 'selected' : ''}>${esc(v.name)} · ${esc(v.lang)}</option>`).join('');
  const seg = (name, values, current, fmt = x => x) => `<div class="seg" data-seg="${name}">${values.map(v => `<button class="${String(v) === String(current) ? 'on' : ''}" data-v="${v}">${fmt(v)}</button>`).join('')}</div>`;
  const chk = v => v === 'yes' ? hl('Working', 'ใช้งานได้') : v === 'no' ? hl('Not available', 'ไม่รองรับ') : hl('Not tested', 'ยังไม่ได้ทดสอบ');
  view.innerHTML = `
    <div class="row between"><h1 style="margin:0">Profile</h1>${langChipHtml()}</div>
    <div class="card hero"><div class="row"><div class="level-badge">${L.code}</div>
      <div style="min-width:0;overflow-wrap:anywhere"><b style="font-size:20px">${esc(nickName())}</b><div class="muted small">${esc(state.profile.name)}</div><div class="muted small"${hlAttr()}>${L.name} · ${P.done ? `Placement test: ${fmtDate(P.date)}` : hl('Placement test not taken yet', 'ยังไม่ได้ทำ Placement test')}</div></div></div>
      <button class="btn small white" id="edit-name" style="margin-top:12px"${hlAttr()}>${hl('Edit name', 'แก้ไขชื่อ')}</button></div>
    <div class="grid2">
      <div class="stat"><b>${currentStreak()}</b><span${hlAttr()}>${hl('Day streak', 'วันต่อเนื่อง')}</span></div>
      <div class="stat"><b>${state.stats.bestStreak}</b><span${hlAttr()}>${hl('Best streak', 'ต่อเนื่องสูงสุด')}</span></div>
      <div class="stat"><b>${fmtMin(todaySeconds())}</b><span${hlAttr()}>${hl('Today', 'วันนี้')}</span></div>
      <div class="stat"><b>${fmtMin(state.stats.totalSeconds)}</b><span${hlAttr()}>${hl('Total study time', 'เวลาเรียนรวม')}</span></div>
    </div>
    ${profileStatsHtml()}

    ${state.settings.mode === 'kid' ? `<div class="card"><h2${hlAttr()}>${hl('My rewards', 'รางวัลของฉัน')}</h2><p class="small muted" style="margin-top:0"${hlAttr()}>${hl('Your mascot, stickers, medals and cups.', 'มาสคอต สติกเกอร์ เหรียญ และถ้วยรางวัลของคุณ')}</p><button class="btn" id="rw-open"${hlAttr()}>${hl('Open my rewards', 'เปิดรางวัลของฉัน')}</button></div>` : rewardsAllHtml()}

    <div class="card"><h2>Placement test</h2>
      <p class="small muted" style="margin-top:0"${hlAttr()}>${hl('Retake it any time to check your level. Your current level will be updated to the new result.', 'ทำซ้ำได้ทุกเมื่อเพื่อตรวจระดับ ระดับปัจจุบันจะอัปเดตตามผลใหม่')}</p>
      <button class="btn secondary" id="retake">${state.testSession ? 'Continue Placement Test' : 'Retake Placement Test'}</button></div>

    <div class="card"><h2${hlAttr()}>${hl('Voice', 'เสียง')}</h2>
      ${TTS.voices.length ? `<div class="field"><label for="voice"${hlAttr()}>${hl('Reading voice', 'เสียงอ่าน')}</label><select id="voice">${voiceOpts}</select></div>
        <button class="btn small secondary" id="test-voice"${hlAttr()}>${I.volume} ${hl('Test voice', 'ทดสอบเสียง')}</button>` : `<p class="muted small"${hlAttr()}>${hl('No English voice found yet.', 'ยังไม่พบเสียงภาษาอังกฤษ')}</p>`}
    </div>
    ${rateFieldHtml()}
    ${voiceGuideHtml()}

    <div class="card"><h2${hlAttr()}>${hl('Appearance', 'การแสดงผล')}</h2>
      <div class="field"><label${hlAttr()}>${hl('Theme', 'ธีม')}</label>${seg('theme', ['auto', 'light', 'dark'], state.settings.theme, v => hl(v[0].toUpperCase() + v.slice(1), { auto: 'อัตโนมัติ', light: 'สว่าง', dark: 'มืด' }[v]))}</div>
      <div class="field"><label${hlAttr()}>${hl('Daily goal (minutes)', 'เป้าหมายรายวัน (นาที)')}</label>${seg('goal', [5, 10, 15, 20, 30], state.settings.dailyGoal)}</div>
    </div>

    <div class="card"><h2${hlAttr()}>${hl('Learning', 'การเรียน')}</h2>
      <div class="field"><label${hlAttr()}>${hl('Learner', 'ผู้เรียน')}</label>${seg('mode', ['adult', 'kid'], state.settings.mode, v => v === 'kid' ? hl('Kid', 'เด็ก') : hl('Adult', 'ผู้ใหญ่'))}</div>
      <div class="field"><label${hlAttr()}>${hl('Help language', 'ภาษาช่วยเหลือ')}</label>${seg('help', ['en', 'th'], state.settings.helpLang, v => v === 'th' ? 'ไทย' : 'English')}</div>
      <p class="small muted" style="margin-top:-4px"${hlAttr()}>${hl('Changes the instructions, explanations, word meanings, grammar tips, translations and menu text. Tests always stay in English.', 'เปลี่ยนภาษาของคำอธิบาย ความหมายของคำ เกร็ดไวยากรณ์ คำแปล และข้อความในเมนู ส่วนข้อสอบเป็นภาษาอังกฤษเสมอ')}</p>
      <div class="field"><label${hlAttr()}>${hl('Sound effects', 'เสียงเอฟเฟกต์')}</label>${seg('sfx', ['on', 'off'], state.settings.sfx ? 'on' : 'off', v => v === 'on' ? hl('On', 'เปิด') : hl('Off', 'ปิด'))}</div>
    </div>

    <div class="card"><h2${hlAttr()}>${hl('Speaking check', 'ตรวจการพูด')}</h2>
      <div class="row between small"><span${hlAttr()}>${hl('Speak (speech check)', 'Speak (ตรวจเสียงพูด)')}</span><b${hlAttr()}>${chk(state.speechCheck.recognition)}</b></div>
      <div class="row between small" style="margin-top:6px"><span>Record &amp; Play</span><b${hlAttr()}>${chk(state.speechCheck.recorder)}</b></div>
      <button class="btn small secondary" id="mic-test" style="margin-top:12px"${hlAttr()}>${I.mic} ${hl('Test microphone', 'ทดสอบไมโครโฟน')}</button></div>

    <div class="card"><h2${hlAttr()}>${hl('Your data', 'ข้อมูลของคุณ')}</h2>
      <p class="small muted" style="margin-top:0"${hlAttr()}>${hl("Progress is saved on this iPhone only. Make a backup file from time to time so you don't lose it.", 'ความก้าวหน้าถูกเก็บไว้ใน iPhone เครื่องนี้เท่านั้น ควรสำรองข้อมูลเป็นไฟล์เป็นระยะ เพื่อไม่ให้สูญหาย')}</p>
      <div class="stack"><button class="btn" id="backup"${hlAttr()}>${hl('Backup', 'สำรองข้อมูล')}</button>
      <button class="btn secondary" id="restore"${hlAttr()}>${hl('Restore', 'กู้คืนข้อมูล')}</button>
      <button class="btn ghost" id="reset" style="color:var(--bad)"${hlAttr()}>${hl('Reset all data', 'ล้างข้อมูลทั้งหมด')}</button></div></div>

    <p class="center small muted">English Path ${esc(APP_VERSION)}</p>`;

  bindRateField(view);
  bindLangChip(view);
  bindRewards(view);
  $('#rw-open') && ($('#rw-open').onclick = () => go('rewards'));
  $('#retake').onclick = () => state.testSession ? go('test') : startPlacement();
  const vs = $('#voice');
  if (vs) vs.onchange = () => { state.settings.voiceURI = vs.value; save(); TTS.speak('Hello! This is my voice.'); };
  $('#test-voice') && ($('#test-voice').onclick = () => TTS.speak('Hello! This is how I sound.'));
  $$('[data-seg]', view).forEach(g => $$('button', g).forEach(b => b.onclick = () => {
    $$('button', g).forEach(x => x.classList.toggle('on', x === b));
    if (g.dataset.seg === 'theme') { state.settings.theme = b.dataset.v; applyTheme(); }
    if (g.dataset.seg === 'goal') state.settings.dailyGoal = parseInt(b.dataset.v, 10);
    if (g.dataset.seg === 'mode') { setMode(b.dataset.v); toast(b.dataset.v === 'kid' ? hl('Kid mode: Thai help, 10-minute goal, sounds on', 'โหมดเด็ก: ตัวช่วยภาษาไทย เป้าหมาย 10 นาที เปิดเสียง') : hl('Adult mode: English help, 15-minute goal, sounds off', 'โหมดผู้ใหญ่: ตัวช่วยภาษาอังกฤษ เป้าหมาย 15 นาที ปิดเสียง')); render(); return; }
    if (g.dataset.seg === 'help') { state.settings.helpLang = b.dataset.v; save(); render(); return; }
    if (g.dataset.seg === 'sfx') state.settings.sfx = b.dataset.v === 'on';
    save();
  }));
  $('#mic-test').onclick = () => {
    const s = 'Hello, I am ready to learn English.';
    openModal(`<div class="row between"><h2 style="margin:0"${hlAttr()}>${hl('Microphone test', 'ทดสอบไมโครโฟน')}</h2><button class="icon-btn" data-x>${I.close}</button></div>${speakingBlock(s, state.settings.helpLang)}`, m => {
      bindSpeaking(m, s);
      $('[data-x]', m).onclick = () => { ASR.stop(); Recorder.stop(); closeModal(); render(); };
    });
  };
  $('#edit-name').onclick = () => {
    openModal(`<h2${hlAttr()}>${hl('Edit name', 'แก้ไขชื่อ')}</h2>
      <div class="field"><label for="en-name"${hlAttr()}>${hl('Your name', 'ชื่อของคุณ')}</label><input type="text" id="en-name" maxlength="40" autocomplete="off" value="${esc(state.profile.name)}"></div>
      <div class="field"><label for="en-nick"${hlAttr()}>${hl('Name we call you', 'ชื่อที่เราใช้เรียกคุณ')}</label><input type="text" id="en-nick" maxlength="20" autocomplete="off" value="${esc(state.profile.nick)}"></div>
      <p class="small muted" id="en-err" style="color:var(--bad);min-height:1.2em;margin:0"></p>
      <div class="stack"><button class="btn" id="en-save"${hlAttr()}>${hl('Save', 'บันทึก')}</button><button class="btn secondary" id="en-cancel"${hlAttr()}>${hl('Cancel', 'ยกเลิก')}</button></div>`, m => {
      $('#en-cancel', m).onclick = closeModal;
      $('#en-save', m).onclick = () => {
        const name = $('#en-name', m).value.trim().replace(/\s+/g, ' '), nick = $('#en-nick', m).value.trim().replace(/\s+/g, ' ');
        if (!name || !nick) { $('#en-err', m).textContent = hl('Please fill in both names.', 'กรุณากรอกทั้งสองช่อง'); return; }
        state.profile.name = name; state.profile.nick = nick; save(); closeModal(); render(); toast(hl('Name saved', 'บันทึกชื่อแล้ว'));
      };
    });
  };
  $('#backup').onclick = backupData;
  $('#restore').onclick = restoreData;
  $('#reset').onclick = async () => {
    const ok = await confirmModal({ title: hl('Reset all data?', 'ล้างข้อมูลทั้งหมด?'), text: hl('This deletes your registration, level, test results, lessons, review words and study time from this iPhone. This cannot be undone.', 'การกระทำนี้จะลบข้อมูลการลงทะเบียน ระดับ ผลสอบ บทเรียน คำศัพท์ที่ทบทวน และเวลาเรียนทั้งหมดออกจาก iPhone เครื่องนี้ และกู้คืนไม่ได้'), okText: hl('Delete everything', 'ลบทั้งหมด'), danger: true, cancelText: hl('Cancel', 'ยกเลิก') });
    if (!ok) return;
    try { localStorage.removeItem(STORE_KEY); } catch { }
    state = defaultState(); RV = null; applyTheme(); applyMode(); welcomeStep = 0; go('welcome');
  };
};

/* ================= Backup / Restore ================= */
async function backupData() {
  const payload = JSON.stringify({ app: 'English Path', format: 1, exportedAt: new Date().toISOString(), state }, null, 2);
  const name = `english-path-backup-${todayKey()}.json`;
  try {
    const file = new File([payload], name, { type: 'application/json' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({ files: [file], title: 'English Path backup' });
      toast(hl('Backup ready — choose “Save to Files”', 'สำรองข้อมูลพร้อมแล้ว — เลือก “Save to Files”'));
      return;
    }
  } catch (e) { if (e && e.name === 'AbortError') return; }
  // Fallback: show the backup text to copy
  openModal(`<h2${hlAttr()}>${hl('Backup', 'สำรองข้อมูล')}</h2><p class="small muted"${hlAttr()}>${hl('Copy this text and keep it somewhere safe (e.g. Notes). Paste it in Restore to bring your progress back.', 'คัดลอกข้อความนี้เก็บไว้ในที่ปลอดภัย (เช่น แอป Notes) แล้ววางในหน้ากู้คืนข้อมูลเพื่อนำความก้าวหน้ากลับมา')}</p>
    <textarea readonly id="bk">${esc(payload)}</textarea>
    <div class="stack" style="margin-top:12px"><button class="btn" id="copy"${hlAttr()}>${hl('Copy', 'คัดลอก')}</button><button class="btn secondary" id="done"${hlAttr()}>${hl('Done', 'เสร็จสิ้น')}</button></div>`, m => {
    $('#copy', m).onclick = async () => {
      try { await navigator.clipboard.writeText(payload); toast(hl('Copied', 'คัดลอกแล้ว')); }
      catch { const t = $('#bk', m); t.focus(); t.select(); toast(hl('Select all and copy', 'เลือกทั้งหมดแล้วคัดลอก')); }
    };
    $('#done', m).onclick = closeModal;
  });
}
function restoreData() {
  openModal(`<h2${hlAttr()}>${hl('Restore', 'กู้คืนข้อมูล')}</h2><p class="small muted"${hlAttr()}>${hl('Choose your backup file, or paste the backup text. This replaces the progress on this iPhone.', 'เลือกไฟล์สำรองข้อมูล หรือวางข้อความสำรองข้อมูล การกู้คืนจะแทนที่ความก้าวหน้าใน iPhone เครื่องนี้')}</p>
    <input type="file" id="file" accept="application/json,.json" style="display:none">
    <button class="btn" id="pick"${hlAttr()}>${hl('Choose backup file', 'เลือกไฟล์สำรองข้อมูล')}</button>
    <div class="field"><label for="paste"${hlAttr()}>${hl('Or paste backup text', 'หรือวางข้อความสำรองข้อมูล')}</label><textarea id="paste" placeholder="{ ... }"></textarea></div>
    <div class="stack"><button class="btn secondary" id="usepaste"${hlAttr()}>${hl('Restore from text', 'กู้คืนจากข้อความ')}</button><button class="btn ghost" id="cancel"${hlAttr()}>${hl('Cancel', 'ยกเลิก')}</button></div>`, m => {
    const fileIn = $('#file', m);
    $('#pick', m).onclick = () => fileIn.click();
    fileIn.onchange = async () => { const f = fileIn.files[0]; if (f) applyBackup(await f.text()); };
    $('#usepaste', m).onclick = () => applyBackup($('#paste', m).value);
    $('#cancel', m).onclick = closeModal;
  });
}
async function applyBackup(text) {
  let obj;
  try { obj = JSON.parse(text); } catch { toast(hl('This is not a valid backup', 'ไฟล์สำรองข้อมูลไม่ถูกต้อง')); return; }
  if (!obj || obj.app !== 'English Path' || !obj.state) { toast(hl('This is not an English Path backup', 'นี่ไม่ใช่ไฟล์สำรองของ English Path')); return; }
  closeModal();
  const ok = await confirmModal({ title: hl('Restore this backup?', 'กู้คืนข้อมูลสำรองนี้?'), text: hl(`Backup from ${fmtDate(obj.exportedAt)}. Your current progress on this iPhone will be replaced.`, `ข้อมูลสำรองจากวันที่ ${fmtDate(obj.exportedAt)} ความก้าวหน้าปัจจุบันใน iPhone เครื่องนี้จะถูกแทนที่`), okText: hl('Restore', 'กู้คืน'), cancelText: hl('Cancel', 'ยกเลิก') });
  if (!ok) return;
  state = deepMerge(defaultState(), obj.state);
  save(); applyTheme(); applyMode(); toast(hl('Progress restored', 'กู้คืนความก้าวหน้าแล้ว'));
  go(state.onboarded ? 'home' : 'welcome');
}

/* ================= Phase 2b: collectibles (stickers, medals, cups, missions, gift boxes, mascot) ================= */
const BOOK_A1 = [['👋', 'Hello'], ['🔢', 'Numbers'], ['👪', 'Family'], ['💼', 'Jobs'], ['⏰', 'Routine'], ['🍎', 'Food'],
  ['🏠', 'Home'], ['🛍️', 'Shopping'], ['⚽', 'Free time'], ['☔', 'Weather'], ['🗺️', 'Town'], ['🎉', 'Weekend']];
const BOOK_A2 = [['🙂', 'People'], ['📜', 'Past'], ['✈️', 'Travel'], ['🩺', 'Health'], ['🔮', 'Plans'], ['🍽️', 'Restaurant'],
  ['💼', 'Work'], ['🏪', 'Services'], ['💻', 'Tech'], ['🎊', 'Holidays'], ['🌿', 'Nature'], ['💬', 'Feelings']];
const BOOK_B1 = [['🧳', 'Experience'], ['🔁', 'Habits'], ['🧭', 'Stories'], ['🏃', 'Lifestyle'], ['🧑‍💼', 'Careers'], ['🎓', 'Learning'],
  ['📰', 'Media'], ['💰', 'Money'], ['🤝', 'Community'], ['🍜', 'Culture'], ['📣', 'News'], ['🌠', 'Dreams']];
const BOOK_B2 = [['🔄', 'Changes'], ['💬', 'Talk'], ['🧑‍🤝‍🧑', 'Leadership'], ['🏘️', 'Society'], ['🔀', 'Choices'], ['🌈', 'Hopes'],
  ['🔍', 'Clues'], ['🗞️', 'News'], ['🌍', 'Environment'], ['🗣️', 'Debate'], ['💚', 'Wellbeing'], ['🧵', 'Identity']];
const BOOK_C1 = [['🔭', 'Viewpoints'], ['🤫', 'Tact'], ['🤝', 'Deal'], ['🗞️', 'Sources'], ['⚖️', 'Options'], ['🧵', 'Synthesis'],
  ['🎩', 'Register'], ['🎭', 'Impact'], ['🕵️', 'Implied'], ['📣', 'Persuade'], ['🛠️', 'Process'], ['🏁', 'Conclude']];
const BOOK_C2 = [['🎨', 'Shades'], ['😏', 'Irony'], ['🪞', 'Reframe'], ['🧩', 'Audience'], ['🌠', 'Imagery'], ['✂️', 'Concise'],
  ['🎚️', 'Strength'], ['🌏', 'Cultures'], ['🎼', 'Rhythm'], ['📊', 'Numbers'], ['🗣️', 'Fluency'], ['🎓', 'Finale']];
const BOOK = { A1: BOOK_A1, A2: BOOK_A2, B1: BOOK_B1, B2: BOOK_B2, C1: BOOK_C1, C2: BOOK_C2 };
const GIFT_STICKERS = ['🦄', '🐼', '🦊', '🐬', '🚀', '🌈', '🍦', '🎈', '🐢', '🦋', '🍉', '🎸', '🏝️', '🧸', '🪁', '🐙', '🦁', '🍩', '⛵', '🌻'];
const BADGE_TH = {
  first: 'ผ่านบทเรียนแรกของคุณ', three: 'ได้ 3 ดาวในหนึ่งบทเรียน', s25: 'สะสมให้ครบ 25 ดาว', s50: 'สะสมให้ครบ 50 ดาว', s100: 'สะสมให้ครบ 100 ดาว',
  u1: 'เรียนจบ 1 หน่วย', u6: 'เรียนจบ 6 หน่วย', u12: 'เรียนจบ 12 หน่วย', st3: 'เรียนต่อเนื่อง 3 วัน', st7: 'เรียนต่อเนื่อง 7 วัน', st30: 'เรียนต่อเนื่อง 30 วัน',
  w50: 'ทบทวน 50 คำ', gift: 'เปิดกล่องของขวัญกล่องแรก', exam: 'สอบผ่านข้อสอบระดับ A1', exam2: 'สอบผ่านข้อสอบระดับ A2', exam3: 'สอบผ่านข้อสอบระดับ B1',
  exam4: 'สอบผ่านข้อสอบระดับ B2', exam5: 'สอบผ่านข้อสอบระดับ C1', exam6: 'สอบผ่านข้อสอบระดับ C2 และเรียนจบหลักสูตร'
};
const MISSION_TH = {
  lesson: 'ผ่าน 1 บทเรียน', good: 'ได้คะแนน 80% ขึ้นไปในหนึ่งบทเรียน', three: 'ได้ 3 ดาวในหนึ่งบทเรียน', minutes: 'เรียน 5 นาที', review: 'ทบทวน 5 คำ'
};
const WEEKLY_TH = {
  lessons: 'ผ่าน 8 บทเรียนในสัปดาห์นี้', days: 'เรียน 4 วันที่ต่างกันในสัปดาห์นี้', stars: 'ได้ดาวใหม่ 10 ดวงในสัปดาห์นี้', review: 'ทบทวนคำศัพท์ 3 วันที่ต่างกันในสัปดาห์นี้'
};
const MASCOT = [
  { at: 0, name: 'Egg' }, { at: 8, name: 'Cracking egg' }, { at: 25, name: 'Hatchling' },
  { at: 55, name: 'Chick' }, { at: 100, name: 'Young bird' }, { at: 150, name: 'Star bird' }, { at: 250, name: 'Super star bird' },
  { at: 400, name: 'Star explorer' }, { at: 600, name: 'Sky captain' }, { at: 900, name: 'Galaxy graduate' }
];
const mascotStage = n => MASCOT.reduce((s, m, i) => n >= m.at ? i : s, 0);

const allUnits = () => Object.keys(LEVEL_DATA).flatMap(code => LEVEL_DATA[code].units.filter(u => !u.soon));
const unitComplete = u => !u.soon && unitDone(u) === UNIT_SKILLS.length;
const unitGold = u => unitComplete(u) && UNIT_SKILLS.every(sk => sk === 'speaking' ? lessonRec(u.id, sk).stars >= 1 : lessonRec(u.id, sk).stars === 3);
const totalStars = () => Object.values(state.lessons).reduce((n, r) => n + (r.stars || 0), 0);
const totalPassed = () => Object.values(state.lessons).filter(r => r.stars >= 1).length;
function stickerOf(uid) {
  const f = findUnit(uid);
  const b = (f && BOOK[f.code] && BOOK[f.code][f.idx]) || ['⭐', 'Unit'];
  return { e: b[0], n: b[1] };
}
function rewardSnapshot() {
  const us = allUnits();
  return { earned: us.filter(unitComplete).map(u => u.id), gold: us.filter(unitGold).map(u => u.id), stars: totalStars() };
}

/* ---------- Medals (badges) ---------- */
const BADGES = [
  { id: 'first', e: '🌱', n: 'First Step', d: 'Pass your first lesson', t: () => totalPassed() >= 1 },
  { id: 'three', e: '🌟', n: 'Shining Star', d: 'Get 3 stars in a lesson', t: () => Object.values(state.lessons).some(r => r.stars === 3) },
  { id: 's25', e: '⭐', n: '25 Stars', d: 'Collect 25 stars', t: () => totalStars() >= 25 },
  { id: 's50', e: '💫', n: '50 Stars', d: 'Collect 50 stars', t: () => totalStars() >= 50 },
  { id: 's100', e: '✨', n: '100 Stars', d: 'Collect 100 stars', t: () => totalStars() >= 100 },
  { id: 'u1', e: '🧩', n: 'First Unit', d: 'Finish 1 unit', t: () => allUnits().filter(unitComplete).length >= 1 },
  { id: 'u6', e: '🧱', n: 'Six Units', d: 'Finish 6 units', t: () => allUnits().filter(unitComplete).length >= 6 },
  { id: 'u12', e: '🏅', n: 'Twelve Units', d: 'Finish 12 units', t: () => allUnits().filter(unitComplete).length >= 12 },
  { id: 'st3', e: '🔥', n: '3-Day Streak', d: 'Study 3 days in a row', t: () => state.stats.bestStreak >= 3 },
  { id: 'st7', e: '🚀', n: '7-Day Streak', d: 'Study 7 days in a row', t: () => state.stats.bestStreak >= 7 },
  { id: 'st30', e: '🌋', n: '30-Day Streak', d: 'Study 30 days in a row', t: () => state.stats.bestStreak >= 30 },
  { id: 'w50', e: '🧠', n: 'Word Wizard', d: 'Review 50 words', t: () => state.rewards.counters.reviewed >= 50 },
  { id: 'gift', e: '🎁', n: 'Gift Opener', d: 'Open your first gift box', t: () => state.rewards.gifts.opened >= 1 },
  { id: 'exam', e: '🏆', n: 'A1 Champion', d: 'Pass the A1 level exam', t: () => !!state.rewards.trophies.A1 },
  { id: 'exam2', e: '🥇', n: 'A2 Champion', d: 'Pass the A2 level exam', t: () => !!state.rewards.trophies.A2 },
  { id: 'exam3', e: '🎖️', n: 'B1 Champion', d: 'Pass the B1 level exam', t: () => !!state.rewards.trophies.B1 },
  { id: 'exam4', e: '🏅', n: 'B2 Champion', d: 'Pass the B2 level exam', t: () => !!state.rewards.trophies.B2 },
  { id: 'exam5', e: '🥈', n: 'C1 Champion', d: 'Pass the C1 level exam', t: () => !!state.rewards.trophies.C1 },
  { id: 'exam6', e: '🎓', n: 'C2 Champion', d: 'Pass the C2 level exam and finish the course', t: () => !!state.rewards.trophies.C2 }
];

/* ---------- Daily missions (3) and weekly challenge (1) ---------- */
function dailyRec() {
  const R = state.rewards, t = todayKey();
  if (!R.daily || R.daily.date !== t) R.daily = { date: t, lessons: 0, good: 0, three: 0 };
  return R.daily;
}
const MISSIONS = [
  { id: 'lesson', text: 'Pass 1 lesson', target: 1, val: () => dailyRec().lessons },
  { id: 'good', text: 'Score 80% or more in a lesson', target: 1, val: () => dailyRec().good },
  { id: 'three', text: 'Earn 3 stars in a lesson', target: 1, val: () => dailyRec().three },
  { id: 'minutes', text: 'Study for 5 minutes', target: 5, val: () => Math.floor(todaySeconds() / 60), unit: 'min' },
  { id: 'review', text: 'Review 5 words', target: 5, val: () => state.reviewLog.date === todayKey() ? state.reviewLog.count : 0 }
];
function seededOrder(arr, seed) {
  let h = 7; for (const c of seed) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { h = (h * 1664525 + 1013904223) >>> 0; const j = h % (i + 1); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
function ensureMissions() {
  const R = state.rewards, t = todayKey();
  if (R.missions.date === t && R.missions.list.length === 3) return R.missions;
  const pool = MISSIONS.filter(m => m.id !== 'review' || dueKeys().length >= 5).map(m => m.id);
  R.missions = { date: t, list: seededOrder(pool, t).slice(0, 3), claimed: false };
  save();
  return R.missions;
}
function missionState(id) {
  const m = MISSIONS.find(x => x.id === id), v = m.val();
  return { m, v: Math.min(v, m.target), done: v >= m.target };
}
const WEEKLY = [
  { id: 'lessons', text: 'Pass 8 lessons this week', target: 8, val: w => w.lessons },
  { id: 'days', text: 'Study on 4 different days this week', target: 4, val: () => weekDaysStudied() },
  { id: 'stars', text: 'Earn 10 new stars this week', target: 10, val: w => w.stars },
  { id: 'review', text: 'Review words on 3 different days this week', target: 3, val: w => Object.keys(w.reviewDays).length }
];
function mondayKey() {
  const d = new Date(), x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  x.setDate(x.getDate() - ((x.getDay() + 6) % 7));
  return dateKey(x);
}
function ensureWeek() {
  const R = state.rewards, id = mondayKey();
  if (R.week && R.week.id === id) return R.week;
  const [y, m, d] = id.split('-').map(Number);
  const n = Math.floor(Date.UTC(y, m - 1, d) / (7 * 86400000));
  R.week = { id, ch: WEEKLY[n % WEEKLY.length].id, lessons: 0, stars: 0, reviewDays: {}, claimed: false };
  save();
  return R.week;
}
function weekDaysStudied() {
  const [y, m, d] = ensureWeek().id.split('-').map(Number);
  let n = 0;
  for (let i = 0; i < 7; i++) if ((state.stats.secondsByDate[dateKey(new Date(y, m - 1, d + i))] || 0) >= 60) n++;
  return n;
}
function weeklyState() {
  const w = ensureWeek(), c = WEEKLY.find(x => x.id === w.ch), v = c.val(w);
  return { c, w, v: Math.min(v, c.target), done: v >= c.target };
}

/* Check everything that can be earned. quiet = do not show a message (the lesson summary shows it). */
function checkRewards(quiet) {
  const R = state.rewards, out = { badges: [], gift: 0, weekly: false };
  let changed = false;
  const miss = ensureMissions();
  BADGES.forEach(b => { if (!R.badges[b.id] && b.t()) { R.badges[b.id] = todayKey(); out.badges.push(b.id); changed = true; } });
  if (!miss.claimed && miss.list.every(id => missionState(id).done)) { miss.claimed = true; R.gifts.unopened++; out.gift++; changed = true; }
  const ws = weeklyState();
  if (!ws.w.claimed && ws.done) { ws.w.claimed = true; R.gifts.unopened++; out.gift++; out.weekly = true; changed = true; }
  if (changed) save();
  if (!quiet && (out.gift || out.badges.length)) {
    toast(out.gift ? (out.weekly ? hl('🎁 Weekly challenge done! You got a gift box', '🎁 ทำภารกิจประจำสัปดาห์สำเร็จ! ได้รับกล่องของขวัญ') : hl('🎁 Missions done! You got a gift box', '🎁 ทำภารกิจครบแล้ว! ได้รับกล่องของขวัญ'))
      : out.badges.length > 1 ? hl(`🏅 ${out.badges.length} new medals!`, `🏅 ได้เหรียญใหม่ ${out.badges.length} เหรียญ!`) : hl(`🏅 New medal: ${BADGES.find(b => b.id === out.badges[0]).n}`, `🏅 เหรียญใหม่: ${BADGES.find(b => b.id === out.badges[0]).n}`));
  }
  return out;
}

function openGift(after) {
  const G = state.rewards.gifts, kid = state.settings.mode === 'kid';
  if (G.unopened < 1) return;
  const have = new Set(G.stickers);
  const left = GIFT_STICKERS.map((_, i) => i).filter(i => !have.has(i));
  const idx = left.length ? pick(left) : Math.floor(Math.random() * GIFT_STICKERS.length);
  const isNew = !have.has(idx);
  G.unopened--; G.opened++;
  if (isNew) G.stickers.push(idx);
  save();
  SFX.play('gift'); confetti(kid ? 50 : 14);
  openModal(`<div class="center gift-open">
      <div class="gift-box">🎁</div>
      <div class="gift-sticker">${GIFT_STICKERS[idx]}</div>
      <h2${hlAttr()}>${isNew ? hl('A new sticker!', 'ได้สติกเกอร์ใหม่!') : hl('You have this one already', 'คุณมีอันนี้แล้ว')}</h2>
      <p class="muted small"${hlAttr()}>${isNew ? hl('It is in your gift stickers now.', 'อยู่ในสติกเกอร์จากของขวัญของคุณแล้ว') : hl('Open the next gift box to find a new one.', 'เปิดกล่องถัดไปเพื่อหาอันใหม่')}</p>
      <button class="btn" data-x${hlAttr()}>${hl('Great!', 'เยี่ยม!')}</button></div>`, m => {
    $('[data-x]', m).onclick = () => { closeModal(); checkRewards(); after && after(); };
  });
}

/* ---------- Mascot "Pip" (drawn in code, no picture files) ---------- */
function mascotSvg(stage) {
  const sh = '<ellipse cx="60" cy="111" rx="30" ry="5" fill="#000" opacity=".12"/>';
  const egg = '<path d="M60 12C84 12 98 50 98 76 98 96 82 108 60 108 38 108 22 96 22 76 22 50 36 12 60 12Z" fill="#fff7e8" stroke="#e8d9b8" stroke-width="3"/>';
  const spots = '<circle cx="46" cy="62" r="6" fill="#c7c0fb"/><circle cx="76" cy="50" r="5" fill="#c7c0fb"/><circle cx="72" cy="88" r="7" fill="#c7c0fb"/><circle cx="44" cy="90" r="4" fill="#c7c0fb"/>';
  const shine = '<ellipse cx="44" cy="38" rx="6" ry="12" fill="#fff" opacity=".8" transform="rotate(20 44 38)"/>';
  const eyes = (y, r, dx) => `<circle cx="${60 - dx}" cy="${y}" r="${r}" fill="#1f2040"/><circle cx="${60 + dx}" cy="${y}" r="${r}" fill="#1f2040"/><circle cx="${60 - dx + 1.5}" cy="${y - 1.5}" r="${r * .38}" fill="#fff"/><circle cx="${60 + dx + 1.5}" cy="${y - 1.5}" r="${r * .38}" fill="#fff"/>`;
  const beak = y => `<path d="M53 ${y} L67 ${y} L60 ${y + 9}Z" fill="#f59e0b"/>`;
  const cheeks = y => `<circle cx="40" cy="${y}" r="5" fill="#fb7185" opacity=".45"/><circle cx="80" cy="${y}" r="5" fill="#fb7185" opacity=".45"/>`;
  const feet = '<path d="M46 104 l-6 7 h12z M74 104 l-6 7 h12z" fill="#f59e0b"/>';
  const body = '#8b7cf8', dark = '#6d5df6', belly = '#ece9ff';
  let s = '';
  if (stage === 0) s = sh + egg + spots + shine;
  else if (stage === 1) s = sh + egg + spots + shine
    + '<path d="M32 66 L44 56 L54 68 L64 54 L76 68 L88 58 L88 68 L76 78 L64 66 L54 80 L44 66 L32 76Z" fill="#8b7cf8"/><circle cx="52" cy="70" r="2.6" fill="#fff"/><circle cx="70" cy="65" r="2.6" fill="#fff"/>';
  else if (stage === 2) s = sh + `<circle cx="60" cy="64" r="28" fill="${body}"/><path d="M60 38 C55 28 62 23 65 20 C67 28 65 34 60 38Z" fill="${dark}"/>`
    + eyes(60, 4.5, 10) + beak(66) + cheeks(70)
    + '<path d="M24 78 L36 68 L46 80 L60 66 L74 80 L84 68 L96 78 C96 98 82 109 60 109 38 109 24 98 24 78Z" fill="#fff7e8" stroke="#e8d9b8" stroke-width="3"/><circle cx="44" cy="92" r="4" fill="#c7c0fb"/><circle cx="74" cy="94" r="5" fill="#c7c0fb"/>';
  else if (stage === 3) s = sh + `<ellipse cx="22" cy="74" rx="8" ry="15" fill="${dark}" transform="rotate(14 22 74)"/><ellipse cx="98" cy="74" rx="8" ry="15" fill="${dark}" transform="rotate(-14 98 74)"/>`
    + `<circle cx="60" cy="68" r="31" fill="${body}"/><ellipse cx="60" cy="80" rx="20" ry="17" fill="${belly}"/><path d="M60 38 C55 27 62 22 65 19 C67 28 65 34 60 38Z" fill="${dark}"/>`
    + eyes(60, 4.8, 11) + beak(68) + cheeks(72) + feet;
  else if (stage === 4) s = sh + `<path d="M92 84 L112 96 L90 98Z" fill="${dark}"/><ellipse cx="18" cy="74" rx="9" ry="18" fill="${dark}" transform="rotate(16 18 74)"/><ellipse cx="102" cy="74" rx="9" ry="18" fill="${dark}" transform="rotate(-16 102 74)"/>`
    + `<ellipse cx="60" cy="66" rx="34" ry="38" fill="${body}"/><ellipse cx="60" cy="80" rx="22" ry="20" fill="${belly}"/>`
    + `<path d="M50 32 C44 22 50 16 53 13 C56 22 55 28 50 32Z M60 30 C55 18 61 11 64 8 C67 18 66 25 60 30Z M70 32 C69 24 74 18 78 16 C80 24 76 29 70 32Z" fill="${dark}"/>`
    + eyes(56, 5, 12) + beak(65) + cheeks(70) + feet;
  else if (stage === 9) s = `
    <circle cx="60" cy="60" r="55" fill="#1e1b4b"/>
    <circle cx="60" cy="60" r="55" fill="none" stroke="#818cf8" stroke-width="1.5" opacity=".6"/>
    <path d="M14 30l1.6 4 4 1.6-4 1.6-1.6 4-1.6-4-4-1.6 4-1.6zM104 20l1.6 4 4 1.6-4 1.6-1.6 4-1.6-4-4-1.6 4-1.6zM108 70l1.4 3.4 3.4 1.4-3.4 1.4-1.4 3.4-1.4-3.4-3.4-1.4 3.4-1.4zM12 82l1.2 3 3 1.2-3 1.2-1.2 3-1.2-3-3-1.2 3-1.2z" fill="#fde68a"/>
    <ellipse cx="60" cy="111" rx="28" ry="4" fill="#000" opacity=".25"/>
    <path d="M83 78l22 16-22 5z" fill="#4338ca"/>
    <path d="M33 63Q19 61 12 48Q10 69 32 82ZM87 63q14-2 21-15 2 21-20 34Z" fill="#6366f1"/>
    <ellipse cx="60" cy="66" rx="35" ry="39" fill="#8b7cf8"/>
    <ellipse cx="60" cy="80" rx="23" ry="21" fill="#ece9ff"/>
    <path d="M28 33L60 19l32 14-32 14z" fill="#1f2040"/>
    <path d="M42 41v10q18 9 36 0V41L60 47z" fill="#312e81"/>
    <path d="M92 33v22" stroke="#fbbf24" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="92" cy="58" r="3.4" fill="#fbbf24"/>
    <circle cx="48" cy="58" r="5" fill="#fff"/>
    <circle cx="72" cy="58" r="5" fill="#fff"/>
    <circle cx="48" cy="58" r="3.8" fill="#1f2040"/>
    <circle cx="72" cy="58" r="3.8" fill="#1f2040"/>
    <circle cx="49.2" cy="56.8" r="1.4" fill="#fff"/>
    <circle cx="73.2" cy="56.8" r="1.4" fill="#fff"/>
    <circle cx="40" cy="70" r="5" fill="#fb7185" opacity=".45"/>
    <circle cx="80" cy="70" r="5" fill="#fb7185" opacity=".45"/>
    <path d="M53 65h14l-7 9zM46 103l-6 7h12zM74 103l-6 7h12z" fill="#f59e0b"/>
    <path d="M60 84l2.4 4.8 5.2.8-3.8 3.6.9 5.2-4.7-2.5-4.7 2.5.9-5.2-3.8-3.6 5.2-.8z" fill="#fbbf24" stroke="#b45309" stroke-width=".8"/>`;
  else if (stage === 8) s = `
    <circle cx="60" cy="61" r="54" fill="#dbeafe"/>
    <path d="M7 73h18m-11 6h11m68-32h17m-11 6h11" fill="none" stroke="#60a5fa" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M19 30l2 5 5 2-5 2-2 5-2-5-5-2 5-2zm82 36 2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#fbbf24"/>
    <ellipse cx="60" cy="111" rx="30" ry="4.5" fill="#312e81" opacity=".14"/>
    <path d="M81 79q17 1 28 18l-22 3z" fill="#4338ca"/>
    <path d="M35 64Q20 64 12 50Q10 73 31 85ZM85 65q16-3 22-16 4 22-19 37z" fill="#6366f1"/>
    <ellipse cx="60" cy="66" rx="35" ry="39" fill="#8b7cf8"/>
    <ellipse cx="60" cy="83" rx="23" ry="19" fill="#ece9ff"/>
    <path d="M44 36q-7-12 0-22 8 8 7 18m19 0q3-11 12-15 3 9-4 17" fill="#4338ca"/>
    <path d="M31 40q4-14 11-19 12-7 30-3l16 7-2 12-16 6-26-1z" fill="#2563eb"/>
    <path d="M31 40q25-10 55-3l-4 7q-24-5-44 3z" fill="#172554"/>
    <path d="M59 20l2 4 5 1-4 3 1 4-4-2-4 2 1-4-4-3 5-1z" fill="#fbbf24"/>
    <circle cx="48" cy="57" r="5" fill="#1f2040"/>
    <circle cx="72" cy="57" r="5" fill="#1f2040"/>
    <circle cx="49.5" cy="55.5" r="1.9" fill="#fff"/>
    <circle cx="73.5" cy="55.5" r="1.9" fill="#fff"/>
    <circle cx="40" cy="68" r="5" fill="#fb7185" opacity=".45"/>
    <circle cx="80" cy="68" r="5" fill="#fb7185" opacity=".45"/>
    <path d="M53 64h14l-7 9zM46 103l-6 7h12zM74 103l-6 7h12z" fill="#f59e0b"/>
    <path d="M34 72q27 11 52 0l-3 8q-24 9-46 0z" fill="#0e7490"/>
    <path d="M72 78q13 5 22 2l-3 5 4 4q-14 4-24-4z" fill="#0891b2"/>
    <circle cx="60" cy="91" r="7" fill="#fbbf24" stroke="#b45309" stroke-width="1"/>
    <path d="M64 87l-2 6-6 2 2-6z" fill="#fff7ed"/>`;
  else if (stage === 7) s = `
    <circle cx="60" cy="60" r="54" fill="#dbeafe"/>
    <path d="M9 83C25 51 91 28 109 43c15 13-15 45-50 54C32 104 10 99 9 89" fill="none" stroke="#60a5fa" stroke-width="2" stroke-linecap="round"/>
    <path d="M13 34l2 5 5 2-5 2-2 5-2-5-5-2 5-2zM103 16l2 5 5 2-5 2-2 5-2-5-5-2 5-2zM108 74l2 4 4 2-4 2-2 4-2-4-4-2 4-2z" fill="#fbbf24"/>
    <ellipse cx="60" cy="111" rx="28" ry="4" fill="#312e81" opacity=".14"/>
    <path d="M83 78l22 16-22 5z" fill="#4338ca"/>
    <path d="M33 63Q19 61 12 48Q10 69 32 82ZM87 63q14-2 21-15 2 21-20 34Z" fill="#6366f1"/>
    <ellipse cx="60" cy="66" rx="35" ry="39" fill="#8b7cf8"/>
    <ellipse cx="60" cy="80" rx="23" ry="21" fill="#ece9ff"/>
    <path d="M50 33c-7-9-4-17 0-22 5 7 6 14 0 22zm20 0c-1-8 4-14 8-16 2 7-1 13-8 16z" fill="#6366f1"/>
    <path d="M60 5l4 10 11 1-8 7 2 10-9-5-9 5 2-10-8-7 11-1z" fill="#fbbf24" stroke="#f59e0b" stroke-width="1.5" stroke-linejoin="round"/>
    <circle cx="48" cy="56" r="5" fill="#1f2040"/>
    <circle cx="72" cy="56" r="5" fill="#1f2040"/>
    <circle cx="49.5" cy="54.5" r="1.9" fill="#fff"/>
    <circle cx="73.5" cy="54.5" r="1.9" fill="#fff"/>
    <circle cx="40" cy="69" r="5" fill="#fb7185" opacity=".45"/>
    <circle cx="80" cy="69" r="5" fill="#fb7185" opacity=".45"/>
    <path d="M53 64h14l-7 9zM46 103l-6 7h12zM74 103l-6 7h12z" fill="#f59e0b"/>
    <path d="M60 82l2 4 5 1-3 3v5l-4-2-4 2v-5l-3-3 5-1z" fill="#3b82f6"/>`;
  else s = sh + '<path d="M92 84 L114 98 L90 100Z" fill="#3b82f6"/><ellipse cx="18" cy="74" rx="10" ry="19" fill="#3b82f6" transform="rotate(16 18 74)"/><ellipse cx="102" cy="74" rx="10" ry="19" fill="#3b82f6" transform="rotate(-16 102 74)"/>'
    + `<ellipse cx="60" cy="66" rx="35" ry="39" fill="${body}"/><ellipse cx="60" cy="80" rx="23" ry="21" fill="${belly}"/>`
    + `<path d="M50 32 C44 22 50 16 53 13 C56 22 55 28 50 32Z M70 32 C69 24 74 18 78 16 C80 24 76 29 70 32Z" fill="#3b82f6"/>`
    + '<path d="M60 4 L64 14 L75 15 L67 22 L69 33 L60 27 L51 33 L53 22 L45 15 L56 14Z" fill="#fbbf24" stroke="#f59e0b" stroke-width="1.5" stroke-linejoin="round"/>'
    + eyes(58, 5, 12) + beak(67) + cheeks(72) + feet
    + '<path d="M10 30 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z M108 24 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z" fill="#fbbf24"/>';
  if (stage === 6) s = '<circle cx="60" cy="64" r="56" fill="#fbbf24" opacity=".22"/><circle cx="60" cy="64" r="46" fill="#fbbf24" opacity=".18"/>'
    + s.replace(/#3b82f6/g, '#f59e0b') + '<path d="M16 62 l1.5 4 4 1.5 -4 1.5 -1.5 4 -1.5 -4 -4 -1.5 4 -1.5z M104 58 l1.5 4 4 1.5 -4 1.5 -1.5 4 -1.5 -4 -4 -1.5 4 -1.5z M96 104 l1.5 4 4 1.5 -4 1.5 -1.5 4 -1.5 -4 -4 -1.5 4 -1.5z" fill="#fbbf24"/>';
  return `<svg viewBox="0 0 120 120" role="img" aria-label="Pip, your mascot: ${MASCOT[stage].name}">${s}</svg>`;
}

/* ---------- Collectible blocks (the same blocks are used in Profile for Adult and on Home / Rewards for Kid) ---------- */
function mascotHtml(cls = '') {
  const n = totalStars(), st = mascotStage(n), nx = MASCOT[st + 1];
  return `<div class="mascot-card ${cls}">
    <div class="mascot st${st}">${mascotSvg(st)}</div>
    <div class="grow"><b class="mascot-name">Pip · ${MASCOT[st].name}</b>
      <div class="small muted"${hlAttr()}>${hl(`★ ${n} stars collected`, `เก็บดาวแล้ว ★ ${n} ดวง`)}</div>
      ${nx ? `<div class="bar" style="margin-top:8px"><i style="width:${Math.round((n - MASCOT[st].at) / (nx.at - MASCOT[st].at) * 100)}%"></i></div>
        <div class="small muted" style="margin-top:4px"${hlAttr()}>${hl(`${nx.at - n} more star${nx.at - n === 1 ? '' : 's'} to grow into: ${nx.name}`, `อีก ${nx.at - n} ดาวจะเติบโตเป็น: ${nx.name}`)}</div>`
        : `<div class="small" style="margin-top:6px;font-weight:700;color:var(--p1)"${hlAttr()}>${hl('Pip is fully grown!', 'Pip โตเต็มที่แล้ว!')}</div>`}</div></div>`;
}
function missionsHtml(showGift = true) {
  const miss = ensureMissions(), g = state.rewards.gifts, ws = weeklyState();
  const row = (done, text, v, target, unit) => `<div class="mission ${done ? 'done' : ''}"><span class="mk">${done ? '✅' : '⬜'}</span><span class="mt">${esc(text)}</span><span class="mp">${v}/${target}${unit ? ' ' + hl(unit, 'นาที') : ''}</span></div>`;
  return `<div class="card"><h2${hlAttr()}>${hl('Today’s missions', 'ภารกิจวันนี้')}</h2>
    ${miss.list.map(id => { const s = missionState(id); return row(s.done, hl(s.m.text, MISSION_TH[s.m.id]), s.v, s.m.target, s.m.unit); }).join('')}
    <p class="small muted" style="margin:8px 0 0"${hlAttr()}>${miss.claimed ? hl('All done today. Great work! 🎉', 'วันนี้ทำครบแล้ว เก่งมาก! 🎉') : hl('Finish all 3 to get a gift box 🎁', 'ทำครบทั้ง 3 ข้อเพื่อรับกล่องของขวัญ 🎁')}</p>
    <h3 style="margin-top:16px"${hlAttr()}>${hl('Weekly challenge', 'ภารกิจประจำสัปดาห์')}</h3>
    ${row(ws.done, hl(ws.c.text, WEEKLY_TH[ws.c.id]), ws.v, ws.c.target)}
    <p class="small muted" style="margin:8px 0 0"${hlAttr()}>${ws.w.claimed ? hl('Challenge complete. You got a gift box! 🎁', 'ภารกิจสำเร็จ ได้รับกล่องของขวัญแล้ว! 🎁') : hl('Complete it to get a gift box 🎁', 'ทำให้สำเร็จเพื่อรับกล่องของขวัญ 🎁')}</p>
    ${showGift && g.unopened ? `<button class="btn gift-btn" data-opengift style="margin-top:14px"${hlAttr()}>${hl(`🎁 Open a gift box${g.unopened > 1 ? ` (${g.unopened} waiting)` : ''}`, `🎁 เปิดกล่องของขวัญ${g.unopened > 1 ? ` (รออยู่ ${g.unopened} กล่อง)` : ''}`)}</button>` : ''}
  </div>`;
}
function stickerBookHtml(preview) {
  const G = state.rewards.gifts, list = [];
  let earned = 0, golds = 0;
  Object.keys(BOOK).filter(code => LEVEL_DATA[code]).forEach(code => levelUnits(code).forEach((u, i) => {
    const b = BOOK[code][i], on = unitComplete(u), gold = on && unitGold(u);
    if (on) earned++; if (gold) golds++;
    list.push({ on, html: `<div class="sticker ${on ? 'on' : ''} ${gold ? 'gold' : ''}" title="${esc(u.title)}"><span class="se">${on ? b[0] : '?'}</span><span class="sn">${b[1]}</span>${gold ? '<i class="gm">★</i>' : ''}</div>` });
  }));
  const cells = list.map(x => x.html);
  if (preview) {
    const shown = list.filter(x => x.on).map(x => x.html).slice(-8).join('');
    return `<div class="card"><div class="row between"><h2 style="margin:0"${hlAttr()}>${hl('Sticker book', 'สมุดสติกเกอร์')}</h2><span class="small muted"${hlAttr()}>${hl(`${earned} of ${list.length} · ${golds} gold`, `${earned} จาก ${list.length} · ทอง ${golds}`)}</span></div>
      ${shown ? `<div class="sticker-grid" style="margin-top:12px">${shown}</div>` : `<p class="muted small"${hlAttr()}>${hl('Finish all 5 lessons of a unit to get your first sticker.', 'เรียนครบ 5 บทเรียนของหน่วยหนึ่งเพื่อรับสติกเกอร์แรก')}</p>`}
      <button class="btn secondary" id="rw-all" style="margin-top:12px"${hlAttr()}>${hl('Open sticker book &amp; rewards', 'เปิดสมุดสติกเกอร์และรางวัล')}</button></div>`;
  }
  return `<div class="card"><div class="row between"><h2 style="margin:0"${hlAttr()}>${hl('Sticker book', 'สมุดสติกเกอร์')}</h2><span class="small muted"${hlAttr()}>${hl(`${earned} of ${list.length} · ${golds} gold`, `${earned} จาก ${list.length} · ทอง ${golds}`)}</span></div>
    <p class="small muted" style="margin:6px 0 10px"${hlAttr()}>${hl('Finish all 5 lessons of a unit to earn its sticker. Get 3 stars in every lesson (and finish Speaking) to make it gold ★.', 'เรียนครบ 5 บทเรียนของหน่วยเพื่อรับสติกเกอร์ ได้ 3 ดาวในทุกบทเรียน (และเรียน Speaking จบ) เพื่อให้เป็นสติกเกอร์ทอง ★')}</p>
    <div class="sticker-grid">${cells.join('')}</div>
    <h3 style="margin-top:16px"${hlAttr()}>${hl('Gift stickers', 'สติกเกอร์จากของขวัญ')} <span class="small muted">${hl(`${G.stickers.length} of ${GIFT_STICKERS.length}`, `${G.stickers.length} จาก ${GIFT_STICKERS.length}`)}</span></h3>
    <div class="gift-grid">${GIFT_STICKERS.map((e, i) => `<span class="${G.stickers.includes(i) ? 'on' : ''}">${G.stickers.includes(i) ? e : '·'}</span>`).join('')}</div></div>`;
}
function badgesHtml() {
  const R = state.rewards;
  const n = BADGES.filter(b => R.badges[b.id]).length;
  return `<div class="card"><div class="row between"><h2 style="margin:0"${hlAttr()}>${hl('Medals', 'เหรียญ')}</h2><span class="small muted"${hlAttr()}>${hl(`${n} of ${BADGES.length}`, `${n} จาก ${BADGES.length}`)}</span></div>
    <div class="badge-grid" style="margin-top:12px">${BADGES.map(b => R.badges[b.id]
      ? `<div class="badge on"><span class="be">${b.e}</span><b>${esc(b.n)}</b><span class="small muted"${hlAttr()}>${esc(hl(b.d, BADGE_TH[b.id]))}</span></div>`
      : `<div class="badge"><span class="be">🔒</span><b>${esc(b.n)}</b><span class="small muted"${hlAttr()}>${esc(hl(b.d, BADGE_TH[b.id]))}</span></div>`).join('')}</div></div>`;
}
function cupsHtml() {
  const T = state.rewards.trophies;
  return `<div class="card"><h2${hlAttr()}>${hl('Level cups', 'ถ้วยรางวัลระดับ')}</h2><div class="cup-row">${LEVELS.map(L => T[L.code]
    ? `<div class="cup on"><span class="ce">🏆</span><b>${L.code}</b><span class="small muted">${fmtDate(T[L.code].date + 'T12:00:00')}</span></div>`
    : `<div class="cup"><span class="ce">🏆</span><b>${L.code}</b><span class="small muted"${hlAttr()}>${hl('Pass the exam', 'สอบผ่านเพื่อรับ')}</span></div>`).join('')}</div></div>`;
}
const rewardsAllHtml = () => `<h2 style="margin:18px 0 8px"${hlAttr()}>${hl('Rewards', 'รางวัล')}</h2>${mascotHtml('card')}${missionsHtml()}${stickerBookHtml(false)}${badgesHtml()}${cupsHtml()}`;
function kidHomeRewards() {
  const g = state.rewards.gifts;
  return `${mascotHtml('card kid-hero')}
    ${g.unopened ? `<button class="btn gift-btn" data-opengift style="margin-bottom:12px"${hlAttr()}>${hl(`🎁 Open your gift box${g.unopened > 1 ? ` (${g.unopened})` : ''}`, `🎁 เปิดกล่องของขวัญของคุณ${g.unopened > 1 ? ` (${g.unopened})` : ''}`)}</button>` : ''}
    ${missionsHtml(false)}${stickerBookHtml(true)}`;
}
function bindRewards(root) {
  $$('[data-opengift]', root).forEach(b => b.onclick = () => openGift(() => render()));
  const all = $('#rw-all', root); if (all) all.onclick = () => go('rewards');
}
ROUTES.rewards = view => {
  view.innerHTML = `<div class="row between"><h1 style="margin:0"${hlAttr()}>${hl('Rewards', 'รางวัล')}</h1>${langChipHtml()}</div>${mascotHtml('card')}${missionsHtml()}${stickerBookHtml(false)}${badgesHtml()}${cupsHtml()}`;
  bindLangChip(view);
  bindRewards(view);
};
/* Rewards box on the lesson summary page */
function rewardsBoxHtml(rw) {
  const miss = ensureMissions(), done = miss.list.filter(id => missionState(id).done).length;
  const lines = [];
  if (rw) {
    rw.stickers.forEach(s => lines.push(`<div class="rw-line"><span class="rw-e">${s.e}</span><span${hlAttr()}><b>${hl('New sticker: ', 'สติกเกอร์ใหม่: ')}${esc(s.n)}</b><br><span class="small muted">${hl('You finished a whole unit!', 'คุณเรียนจบทั้งหน่วย!')}</span></span></div>`));
    rw.golds.forEach(s => lines.push(`<div class="rw-line"><span class="rw-e gold">${s.e}</span><span${hlAttr()}><b>${hl('Gold sticker: ', 'สติกเกอร์ทอง: ')}${esc(s.n)}</b><br><span class="small muted">${hl('3 stars in every lesson!', 'ได้ 3 ดาวในทุกบทเรียน!')}</span></span></div>`));
    rw.badges.forEach(id => { const b = BADGES.find(x => x.id === id); lines.push(`<div class="rw-line"><span class="rw-e">${b.e}</span><span${hlAttr()}><b>${hl('New medal: ', 'เหรียญใหม่: ')}${esc(b.n)}</b><br><span class="small muted">${esc(hl(b.d, BADGE_TH[b.id]))}</span></span></div>`); });
    if (rw.mascot !== null) lines.push(`<div class="rw-line"><span class="rw-e mini">${mascotSvg(rw.mascot)}</span><span${hlAttr()}><b>${hl('Pip grew: ', 'Pip เติบโตเป็น: ')}${MASCOT[rw.mascot].name}!</b><br><span class="small muted">${hl('Keep collecting stars.', 'สะสมดาวต่อไปนะ')}</span></span></div>`);
    if (rw.gift) lines.push(`<div class="rw-line"><span class="rw-e">🎁</span><span${hlAttr()}><b>${hl('You got a gift box!', 'คุณได้กล่องของขวัญ!')}</b><br><span class="small muted">${rw.weekly ? hl('Weekly challenge complete.', 'ภารกิจประจำสัปดาห์สำเร็จ') : hl('All 3 missions complete.', 'ทำภารกิจครบทั้ง 3 ข้อ')}</span></span><button class="btn small" data-opengift${hlAttr()}>${hl('Open', 'เปิด')}</button></div>`);
  }
  return `<div class="card rw-box"><h2${hlAttr()}>${hl('Rewards', 'รางวัล')}</h2>${lines.join('') || `<p class="small muted" style="margin:0 0 8px"${hlAttr()}>${hl('No new stickers or medals this time. Keep going!', 'ครั้งนี้ยังไม่มีสติกเกอร์หรือเหรียญใหม่ สู้ต่อไป!')}</p>`}
    <div class="small muted" style="margin-top:8px"${hlAttr()}>${hl(`Today’s missions: <b>${done} of 3</b> done${miss.claimed ? ' · gift box earned 🎁' : ''}`, `ภารกิจวันนี้: ทำแล้ว <b>${done} จาก 3</b>${miss.claimed ? ' · ได้กล่องของขวัญแล้ว 🎁' : ''}`)}</div></div>`;
}

/* ================= Phase 2b: level exam ================= */
const EXAM_PARTS = [
  { sk: 'vocab', name: 'Vocabulary', n: 10 }, { sk: 'grammar', name: 'Grammar', n: 10 }, { sk: 'reading', name: 'Reading', n: 8 },
  { sk: 'listening', name: 'Listening', n: 8 }, { sk: 'writing', name: 'Writing', n: 4 }, { sk: 'speaking', name: 'Speaking', n: 2 }
];
const EXAM_TOTAL_PASS = 85, EXAM_SKILL_PASS = 70;
const examRec = code => state.exams[code] || (state.exams[code] = { history: [], seen: {}, last: {} });
function examEligible(code) {
  const p = levelProgress(code);
  return p.total > 0 && p.done === p.total;
}
function buildExam(code) {
  const E = LEVEL_DATA[code].exam, rec = examRec(code), steps = [];
  const ids = (arr, tag, n) => pickFresh(arr.map((_, i) => tag + i), n, rec, tag).map(numOf);
  const mc = (q, sk, extra) => Object.assign(mcFromData(q, null, 'choose'), { sk, noFb: true, blank: /_{3}/.test(q.q) }, extra);
  EXAM_PARTS.forEach(part => {
    if (part.sk === 'vocab') ids(E.vocab, 'v', 10).forEach(i => steps.push(mc(E.vocab[i], 'vocab')));
    else if (part.sk === 'grammar') ids(E.grammar, 'g', 10).forEach(i => steps.push(mc(E.grammar[i], 'grammar')));
    else if (part.sk === 'reading') ids(E.reading, 'r', 2).forEach((pi, k) => E.reading[pi].questions.forEach(q =>
      steps.push(mc(q, 'reading', { instr: 'readQ', passage: E.reading[pi].text, title: E.reading[pi].title, group: `Text ${k + 1} of 2` }))));
    else if (part.sk === 'listening') ids(E.listening, 'l', 2).forEach((pi, k) => E.listening[pi].questions.forEach(q =>
      steps.push(mc(q, 'listening', { instr: 'listenQ', audioText: speakText(E.listening[pi].text), playKey: 'L' + pi, maxPlays: 2, title: E.listening[pi].title, group: `Recording ${k + 1} of 2` }))));
    else if (part.sk === 'writing') ids(E.writing, 'w', 4).forEach(i => {
      const w = E.writing[i], base = { score: 1, sk: 'writing', noFb: true, why: w.why };
      if (w.k === 'fill') steps.push({ ...base, k: 'type', instr: 'typeFill', blank: 1, q: w.q, answers: w.a });
      else if (w.k === 'order') steps.push({ ...base, k: 'order', instr: 'order', words: shuffle(w.s.split(' ')), answer: w.s, th: w.th });
      else steps.push({ ...base, k: 'type', instr: 'translate', stim: w.th, answers: w.a });
    });
    else ids(E.speaking, 's', 2).forEach((i, k) => steps.push({ k: 'speak', sk: 'speaking', sentence: E.speaking[i], n: k + 1, of: 2 }));
  });
  return steps;
}
function startExam(code) {
  state.exams.session = { code, step: 0, steps: buildExam(code), results: {}, given: {}, plays: {}, spent: 0, last: Date.now(), startedAt: new Date().toISOString() };
  save();
  go('exam/' + code);
}
function examCardHtml(code) {
  const D = LEVEL_DATA[code];
  if (!D || !D.exam) return '';
  const rec = examRec(code), T = state.rewards.trophies[code], S = state.exams.session, p = levelProgress(code);
  let inner;
  if (S && S.code === code) inner = `<p class="muted" style="margin-top:0"${hlAttr()}>${hl(`Your exam is saved at question ${Math.min(S.step + 1, S.steps.length)} of ${S.steps.length}.`, `บันทึกการสอบไว้ที่ข้อ ${Math.min(S.step + 1, S.steps.length)} จาก ${S.steps.length}`)}</p><button class="btn" data-exam="go">Continue exam</button>`;
  else if (!examEligible(code)) inner = `<p class="muted" style="margin-top:0"${hlAttr()}>${hl('Get at least 1 star in every lesson to unlock the exam.', 'ได้อย่างน้อย 1 ดาวในทุกบทเรียนเพื่อปลดล็อกข้อสอบ')}</p><div class="bar"><i style="width:${Math.round(p.done / p.total * 100)}%"></i></div><p class="small muted" style="margin:6px 0 0"${hlAttr()}>${hl(`${p.done} of ${p.total} lessons passed`, `ผ่าน ${p.done} จาก ${p.total} บทเรียน`)}</p>`;
  else inner = `<p class="muted" style="margin-top:0"${hlAttr()}>${T ? hl(`You passed on ${fmtDate(T.date + 'T12:00:00')} (${T.pct}%). You can take it again for practice.`, `คุณสอบผ่านเมื่อ ${fmtDate(T.date + 'T12:00:00')} (${T.pct}%) สอบซ้ำเพื่อฝึกได้`) : hl('You finished every lesson. Ready to show what you know?', 'คุณเรียนครบทุกบทเรียนแล้ว พร้อมแสดงความรู้หรือยัง?')}</p><button class="btn" data-exam="go">${T ? 'Take the exam again' : 'Go to the exam'}</button>`;
  return `<div class="card exam-card ${T ? 'passed' : ''}"><div class="row"><span style="font-size:34px">${T ? '🏆' : '📝'}</span><div><h2 style="margin:0">${code} Level exam</h2>
    <div class="small muted"${hlAttr()}>${T ? hl('Level passed', 'ผ่านระดับนี้แล้ว') : rec.history.length ? hl(`${rec.history.length} attempt${rec.history.length === 1 ? '' : 's'} so far`, `สอบมาแล้ว ${rec.history.length} ครั้ง`) : hl('40 questions', '40 ข้อ')}</div></div></div>${inner}</div>`;
}
function bindExamCard(root, code) {
  const b = $('[data-exam]', root); if (b) b.onclick = () => go('exam/' + code);
}
const examNeed = n => Math.ceil(n * EXAM_SKILL_PASS / 100);
ROUTES.exam = (view, [code]) => {
  const D = LEVEL_DATA[code];
  if (!D || !D.exam || levelIndex(code) > (levelIndex(state.progress.currentLevel) || 1)) { go('learn'); return; }
  const S = state.exams.session;
  if (S && S.code !== code) { go('level/' + S.code); return; }
  if (!S) {
    if (!examEligible(code)) { go('level/' + code); return; }
    const rec = examRec(code);
    view.innerHTML = `
      <div class="row between"><button class="btn ghost small" id="back" style="width:auto;padding-left:0">‹ ${code}</button>${langChipHtml()}</div>
      <div class="center" style="padding-top:6px"><div style="font-size:60px">📝</div><h1>${code} Level exam</h1>
        <p class="muted" style="margin-top:0"${hlAttr()}>${hl(`Show what you learned in ${code}.`, `แสดงสิ่งที่คุณเรียนใน ${code}`)}</p></div>
      <div class="card"><h2${hlAttr()}>${hl('The exam', 'โครงสร้างข้อสอบ')}</h2>
        ${EXAM_PARTS.map(p => `<div class="row between small" style="padding:4px 0"><span>${p.name}${p.sk === 'speaking' ? ` <span class="muted"${hlAttr()}>${hl('(not scored)', '(ไม่มีคะแนน)')}</span>` : ''}</span><b${hlAttr()}>${hl(`${p.n} questions`, `${p.n} ข้อ`)}</b></div>`).join('')}
        <div class="row between"${hlAttr()} style="padding:8px 0 0;border-top:1px solid var(--line);margin-top:6px"><b>${hl('Scored questions', 'ข้อที่นับคะแนน')}</b><b>40</b></div></div>
      <div class="card"><h2${hlAttr()}>${hl('To pass', 'เกณฑ์ผ่าน')}</h2><ul class="steps">
        <li${hlAttr()}>${hl(`Total score: <b>${EXAM_TOTAL_PASS}% or more</b> (34 of 40).`, `คะแนนรวม: <b>${EXAM_TOTAL_PASS}% ขึ้นไป</b> (34 จาก 40)`)}</li>
        <li${hlAttr()}>${hl(`Every skill: <b>${EXAM_SKILL_PASS}% or more</b> (Vocabulary ${examNeed(10)}/10, Grammar ${examNeed(10)}/10, Reading ${examNeed(8)}/8, Listening ${examNeed(8)}/8, Writing ${examNeed(4)}/4).`, `ทุกทักษะ: <b>${EXAM_SKILL_PASS}% ขึ้นไป</b> (Vocabulary ${examNeed(10)}/10, Grammar ${examNeed(10)}/10, Reading ${examNeed(8)}/8, Listening ${examNeed(8)}/8, Writing ${examNeed(4)}/4)`)}</li></ul></div>
      <div class="card"><h2${hlAttr()}>${hl('Good to know', 'ควรรู้')}</h2><ul class="steps">
        <li${hlAttr()}>${hl('You do not see if an answer is right until the end. Then you get every answer with reasons in English and Thai.', 'จะไม่เห็นว่าตอบถูกหรือผิดจนกว่าจะจบข้อสอบ จากนั้นจะได้เฉลยทุกข้อพร้อมเหตุผลเป็นภาษาอังกฤษและภาษาไทย')}</li>
        <li${hlAttr()}>${hl('In Listening you can play each recording 2 times.', 'ในข้อสอบฟัง เล่นเสียงแต่ละรายการได้ 2 ครั้ง')}</li>
        <li${hlAttr()}>${hl('The exam is in English only. There is no help-language button.', 'ข้อสอบเป็นภาษาอังกฤษล้วน ไม่มีปุ่มเปลี่ยนภาษาช่วยเหลือในข้อสอบ')}</li>
        <li${hlAttr()}>${hl('You can stop and continue later. Your place is saved.', 'หยุดแล้วกลับมาทำต่อทีหลังได้ ระบบบันทึกตำแหน่งไว้ให้')}</li>
        <li${hlAttr()}>${hl('Each new attempt uses questions you have not seen yet.', 'การสอบแต่ละครั้งใหม่จะใช้ข้อสอบที่คุณยังไม่เคยเห็น')}</li></ul></div>
      ${rec.history.length ? `<div class="card"><h2${hlAttr()}>${hl('Your attempts', 'ผลที่ผ่านมา')}</h2>${rec.history.slice(-5).reverse().map(h => `<div class="row between small" style="padding:4px 0"><span>${fmtDate(h.date)}</span><b style="color:var(${h.passed ? '--ok' : '--muted'})">${h.pct}% · ${h.passed ? hl('Passed', 'ผ่าน') : hl('Not yet', 'ยังไม่ผ่าน')}</b></div>`).join('')}</div>` : ''}
      <div class="sticky-bottom"><button class="btn" id="start">Start the exam</button></div>`;
    $('#back').onclick = () => go('level/' + code);
    bindLangChip(view);
    $('#start').onclick = () => startExam(code);
    return;
  }
  if (S.step >= S.steps.length) { finishExam(S); return; }
  const i = S.step, total = S.steps.length, st = S.steps[i];
  const partNo = EXAM_PARTS.findIndex(p => p.sk === st.sk) + 1, part = EXAM_PARTS[partNo - 1];
  S.last = Date.now();
  view.innerHTML = `
    <div class="test-top">
      <button class="icon-btn" id="quit" aria-label="Stop exam">${I.close}</button>
      <div class="bar"><i style="width:${Math.round(i / total * 100)}%"></i></div>
      <span class="small muted">${i + 1}/${total}</span>
    </div>
    <span class="chip">Part ${partNo} of ${EXAM_PARTS.length} · ${part.name}${st.group ? ' · ' + st.group : ''}</span>
    <div id="ex" style="margin-top:6px"></div>`;
  $('#quit').onclick = async () => {
    const ok = await confirmModal({ title: 'Stop the exam?', text: `Your answers are saved. You can continue later from the ${code} page.`, okText: 'Stop for now' });
    if (ok) { TTS.stop(); ASR.stop(); Recorder.stop(); go('level/' + code); }
  };
  const box = $('#ex', view);
  const next = () => { S.spent += Math.min(120, (Date.now() - S.last) / 1000); S.step = Math.max(S.step, i + 1); save(); render(); };
  if (st.k === 'speak') {
    box.innerHTML = `<p class="small muted" style="margin:8px 0 0">Practice only — not scored.</p>${speakingBlock(st.sentence)}${bottomHtml(i === total - 1 ? 'Finish exam' : 'Next', false)}`;
    bindSpeaking(box, st.sentence);
    $('[data-next]', box).onclick = () => { ASR.stop(); Recorder.stop(); next(); };
    return;
  }
  exercise(box, st, 'en', null, (ok, given) => { S.results[i] = ok; S.given[i] = given || ''; S.step = Math.max(S.step, i + 1); save(); }, next, i === total - 1 ? 'Finish exam' : 'Next');
};
function finishExam(S) {
  const code = S.code, rec = examRec(code);
  const skills = {};
  EXAM_PARTS.filter(p => p.sk !== 'speaking').forEach(p => { skills[p.sk] = { c: 0, t: 0 }; });
  S.steps.forEach((st, i) => { if (st.score) { skills[st.sk].t++; if (S.results[i]) skills[st.sk].c++; } });
  let c = 0, t = 0;
  Object.keys(skills).forEach(k => { const s = skills[k]; s.pct = Math.round(s.c / s.t * 100); s.ok = s.c / s.t * 100 >= EXAM_SKILL_PASS; c += s.c; t += s.t; });
  const pct = Math.round(c / t * 100), passed = c / t * 100 >= EXAM_TOTAL_PASS && Object.values(skills).every(s => s.ok);
  S.langs = {}; S.steps.forEach((_, i) => { S.langs[i] = 'en'; });
  const review = [];
  S.steps.forEach((st, i) => {
    if (!st.score) return;
    const item = reviewItem(S, { vocab: [] }, i, review.length + 1);
    item.whyTh = st.why && typeof st.why === 'object' ? tr(st.why, 'th') : '';
    if ((st.sk === 'vocab' || st.sk === 'grammar') && item.note) item.note = item.note.replace('Go back to the text and check.', 'Read the reason below.');
    review.push(item);
  });
  const date = todayKey();
  rec.history.push({ date, pct, c, t, skills, passed });
  let firstPass = false;
  if (passed) {
    if (!state.rewards.trophies[code]) { state.rewards.trophies[code] = { date, pct }; firstPass = true; }
    if (levelIndex(state.progress.currentLevel) <= levelIndex(code)) state.progress.currentLevel = levelByIndex(levelIndex(code) + 1).code;
  }
  const out = checkRewards(true);
  state.exams.lastResult = { code, date, pct, c, t, skills, passed, firstPass, secs: Math.round(S.spent), review, badges: out.badges };
  state.exams.session = null;
  save();
  go('examresult/' + code);
}
const EXAM_ADVICE_TH = {
  vocab: 'Vocabulary: เรียนบทคำศัพท์ซ้ำ และฝึกคำศัพท์ในแท็บ Review',
  grammar: 'Grammar: อ่านเกร็ดไวยากรณ์ในบทเรียน Reading และเรียนบท Writing ซ้ำ',
  reading: 'Reading: เรียนบท Reading ซ้ำ อ่านข้อความให้จบก่อน แล้วหาประโยคที่ให้คำตอบของแต่ละข้อ',
  listening: 'Listening: เรียนบท Listening ซ้ำ เล่นเสียงอีกครั้งและใช้ปุ่ม Slow',
  writing: 'Writing: เรียนบท Writing ซ้ำ ตรวจการสะกด a / an และคำลงท้ายของกริยา (-s, -ed, -ing)'
};
const EXAM_ADVICE = {
  vocab: 'Vocabulary: redo the Vocabulary lessons and practise your words in the Review tab.',
  grammar: 'Grammar: read the grammar tips in the Reading lessons and redo the Writing lessons.',
  reading: 'Reading: redo the Reading lessons. Read the whole text first, then find the sentence that gives each answer.',
  listening: 'Listening: redo the Listening lessons. Play the recording again and use the Slow button.',
  writing: 'Writing: redo the Writing lessons. Check spelling, a / an, and verb endings (-s, -ed, -ing).'
};
ROUTES.examresult = (view, [code]) => {
  const R = state.exams.lastResult;
  if (!R || R.code !== code) { go('level/' + code); return; }
  const kid = state.settings.mode === 'kid';
  const weak = EXAM_PARTS.filter(p => R.skills[p.sk] && !R.skills[p.sk].ok);
  const nextL = levelByIndex(levelIndex(code) + 1);
  const lastLevel = levelIndex(code) >= LEVELS.length;   // C2: there is no level after it
  const mins = R.secs >= 60 ? hl(`${Math.floor(R.secs / 60)} min`, `${Math.floor(R.secs / 60)} นาที`) : hl(`${R.secs} s`, `${R.secs} วินาที`);
  view.innerHTML = `
    ${langRowHtml()}
    <div class="center" style="padding-top:6px">
      <span class="chip">${code} Level exam</span>
      <div style="font-size:72px;line-height:1.1;margin-top:8px">${R.passed ? '🏆' : '💪'}</div>
      <h1 style="margin-top:4px"${hlAttr()}>${R.passed ? hl(`You passed, ${esc(nickName())}!`, `คุณสอบผ่านแล้ว, ${esc(nickName())}!`) : kid ? hl('Almost there!', 'เกือบแล้ว!') : hl('Not passed yet', 'ยังไม่ผ่าน')}</h1>
      <p class="muted" style="margin-top:0"${hlAttr()}>${R.passed ? (R.firstPass ? (lastLevel ? hl(`${code} cup earned.`, `ได้ถ้วยรางวัล ${code} แล้ว`) : hl(`${code} cup earned. ${nextL.code} is unlocked.`, `ได้ถ้วยรางวัล ${code} แล้ว ปลดล็อก ${nextL.code} แล้ว`)) : hl('Well done. You passed again.', 'เยี่ยมมาก คุณสอบผ่านอีกครั้ง')) : hl('Read the answers below, practise, and try again with new questions.', 'อ่านเฉลยด้านล่าง ฝึกฝน แล้วลองสอบอีกครั้งด้วยข้อสอบชุดใหม่')}</p>
    </div>
    ${R.passed && lastLevel ? `<div class="card" style="text-align:center"><div style="font-size:44px">🎓</div><h2 style="margin:4px 0"${hlAttr()}>${hl('Course complete', 'จบหลักสูตรแล้ว')}</h2>
      <p class="muted" style="margin:0"${hlAttr()}>${hl(`Congratulations, ${esc(state.profile.name)}! You have finished every level of English Path, from A1 to C2. Your lessons and review words stay here, so you can keep practising any time.`, `ขอแสดงความยินดี ${esc(state.profile.name)}! คุณเรียนจบทุกระดับของ English Path ตั้งแต่ A1 ถึง C2 แล้ว บทเรียนและคำศัพท์ทบทวนของคุณยังอยู่ที่นี่ ฝึกต่อได้ทุกเมื่อ`)}</p></div>` : ''}
    <div class="grid2">
      <div class="stat"><b>${R.pct}%</b><span${hlAttr()}>${hl(`Total score (need ${EXAM_TOTAL_PASS}%)`, `คะแนนรวม (ต้องได้ ${EXAM_TOTAL_PASS}%)`)}</span></div>
      <div class="stat"><b>${R.c} / ${R.t}</b><span${hlAttr()}>${hl('Correct', 'ถูก')} · ${mins}</span></div>
    </div>
    <div class="card"><h2${hlAttr()}>${hl('Your skills', 'ทักษะของคุณ')}</h2>
      ${EXAM_PARTS.filter(p => R.skills[p.sk]).map(p => { const s = R.skills[p.sk]; return `<div style="margin:10px 0"><div class="row between"><b>${p.name}</b><span class="small" style="color:var(${s.ok ? '--ok' : '--bad'});font-weight:700">${s.c}/${s.t} · ${s.pct}% ${s.ok ? '✓' : hl('— need 70%', '— ต้องได้ 70%')}</span></div>
        <div class="bar skillbar ${s.ok ? '' : 'low'}"><i style="width:${s.pct}%"></i><b class="mark"></b></div></div>`; }).join('')}
      <p class="small muted" style="margin:6px 0 0"${hlAttr()}>${hl('The line on each bar is 70%.', 'เส้นบนแถบแต่ละแถบคือ 70%')}</p></div>
    ${R.passed ? '' : `<div class="card"><h2${hlAttr()}>${hl('What to practise', 'ควรฝึกอะไร')}</h2>${weak.length ? `<ul class="steps">${weak.map(p => `<li${hlAttr()}>${esc(hl(EXAM_ADVICE[p.sk], EXAM_ADVICE_TH[p.sk]))}</li>`).join('')}</ul>`
      : `<p style="margin:0"${hlAttr()}>${hl('Every skill is above 70%, but the total is below 85%. Practise every skill a little more.', 'ทุกทักษะได้เกิน 70% แต่คะแนนรวมต่ำกว่า 85% ลองฝึกทุกทักษะเพิ่มอีกเล็กน้อย')}</p>`}</div>`}
    ${R.badges.length ? `<div class="card"><h2${hlAttr()}>${hl('Rewards', 'รางวัล')}</h2>${R.badges.map(id => { const b = BADGES.find(x => x.id === id); return `<div class="rw-line"><span class="rw-e">${b.e}</span><span${hlAttr()}><b>${hl('New medal: ', 'เหรียญใหม่: ')}${esc(b.n)}</b><br><span class="small muted">${esc(hl(b.d, BADGE_TH[b.id]))}</span></span></div>`; }).join('')}</div>` : ''}
    ${answerKeyHtml(R.review)}
    <div class="stack" style="margin-top:16px">
      ${R.passed ? `<button class="btn" id="go-learn"${hlAttr()}>${hl('Back to Learn', 'กลับไปหน้า Learn')}</button>` : `<button class="btn" id="retake">Take the exam again</button><button class="btn secondary" id="go-learn"${hlAttr()}>${hl('Back to Learn', 'กลับไปหน้า Learn')}</button>`}
    </div>`;
  bindLangChip(view);
  if (R.passed && examFxFor !== R) { examFxFor = R; setTimeout(() => SFX.play('done'), 500); confetti(kid ? 70 : 24); }
  $('#go-learn').onclick = () => go(R.passed ? 'learn' : 'level/' + code);
  const rt = $('#retake'); if (rt) rt.onclick = () => startExam(code);
};
function limitedPlayerHtml() {
  return `<div class="player"><button class="play-big sm" data-play aria-label="Play recording">${I.play}</button></div><p class="center small muted" data-left></p>`;
}
function bindLimitedPlayer(root, text, key, max) {
  const S = state.exams.session, p = $('[data-play]', root), left = $('[data-left]', root);
  if (!S || !p) return;
  S.plays = S.plays || {};
  const upd = () => { const n = max - (S.plays[key] || 0); left.textContent = `${n} play${n === 1 ? '' : 's'} left for this recording`; p.disabled = n <= 0; p.style.opacity = n <= 0 ? .45 : 1; };
  upd();
  p.onclick = () => {
    if ((S.plays[key] || 0) >= max) return;
    S.plays[key] = (S.plays[key] || 0) + 1; save(); upd();
    p.classList.add('playing');
    TTS.speak(text, { onend: () => p.classList.remove('playing') });
  };
}

/* ================= Start ================= */
weeklyRegister();
$$('[data-icon]').forEach(el => { el.innerHTML = I[el.dataset.icon] || ''; });
$$('.tab').forEach(t => t.onclick = () => go(t.dataset.route));
applyTheme();
applyMode();
render();
