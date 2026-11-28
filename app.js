/* English Path — Phase 1
   Screens: Welcome, Placement Test, Result, Home, Learn, Review, Profile
   Data is stored on this iPhone only (localStorage). Everything stays inside the app. */
'use strict';

const APP_VERSION = '1.0.0 (Phase 1)';
const STORE_KEY = 'englishPath.v1';

const LEVELS = [
  { code: 'A1', name: 'Beginner', desc: 'Understand and use everyday expressions and very basic phrases.' },
  { code: 'A2', name: 'Elementary', desc: 'Handle simple, routine tasks and short social exchanges.' },
  { code: 'B1', name: 'Intermediate', desc: 'Deal with most everyday situations and describe experiences and plans.' },
  { code: 'B2', name: 'Upper-Intermediate', desc: 'Understand complex texts and speak fluently on a wide range of topics.' },
  { code: 'C1', name: 'Advanced', desc: 'Use English flexibly and effectively for social, academic and work purposes.' },
  { code: 'C2', name: 'Proficient', desc: 'Understand virtually everything and express yourself precisely.' }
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
    settings: { voiceURI: '', rate: 0.9, theme: 'auto', dailyGoal: 15 },
    speechCheck: { recognition: 'unknown', recorder: 'unknown' },
    placement: { done: false, level: null, overall: null, date: null, sections: {}, history: [] },
    progress: { currentLevel: 'A1' },
    stats: { streak: 0, bestStreak: 0, lastActiveDate: null, secondsByDate: {}, totalSeconds: 0 },
    testSession: null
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
function confirmModal({ title, text, okText = 'OK', danger = false }) {
  return new Promise(resolve => {
    openModal(`<h2>${esc(title)}</h2><p class="muted">${esc(text)}</p>
      <div class="stack"><button class="btn ${danger ? 'danger' : ''}" data-ok>${esc(okText)}</button>
      <button class="btn secondary" data-cancel>Cancel</button></div>`, m => {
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
    r.lang = 'en-US'; r.interimResults = false; r.maxAlternatives = 1; r.continuous = false;
    let got = false;
    r.onresult = e => { got = true; onresult && onresult(e.results[0][0].transcript); };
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

/* Reusable speaking block: Listen / Speak (check) / Record & Play */
function speakingBlock(sentence) {
  return `
  <div class="card">
    <p class="muted small" style="margin:0 0 6px">Say this sentence</p>
    <div class="target-sentence">${esc(sentence)}</div>
    <div class="row" style="margin-top:14px; flex-wrap:wrap">
      <button class="btn small secondary" data-sp="listen">${I.volume} Listen</button>
      <button class="btn small" data-sp="speak">${I.mic} Speak</button>
    </div>
    <div data-sp="result" style="margin-top:12px"></div>
  </div>
  <div class="card">
    <h3>Record &amp; compare</h3>
    <p class="muted small" style="margin-top:0">Record yourself, then play it back and compare with the original voice.</p>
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
      onresult: text => {
        const r = compareWords(sentence, text);
        res.innerHTML = `${wordsHtml(r)}<p class="small" style="margin:8px 0 0"><b>${r.score}%</b> of words recognised · heard: “${esc(text)}”</p>
          <p class="small muted" style="margin:4px 0 0">This is an estimate — iPhone sometimes auto-corrects words.</p>`;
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
const NO_TAB_ROUTES = ['welcome', 'test', 'result'];
function go(route) { if (location.hash === '#/' + route) render(); else location.hash = '#/' + route; }
function render() {
  TTS.stop(); ASR.stop();
  let r = (location.hash || '').replace(/^#\/?/, '') || 'home';
  if (!ROUTES[r]) r = 'home';
  if (!state.onboarded && !['welcome', 'test', 'result'].includes(r)) r = 'welcome';
  currentRoute = r;
  document.body.classList.toggle('no-tabs', NO_TAB_ROUTES.includes(r));
  $$('.tab').forEach(t => t.classList.toggle('active', t.dataset.route === r));
  const view = $('#view');
  view.innerHTML = '';
  ROUTES[r](view);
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

/* ================= Welcome (first-run setup) ================= */
let welcomeStep = 0;
ROUTES.welcome = view => {
  const dots = `<div class="dots">${[0, 1, 2, 3].map(i => `<i class="${i === welcomeStep ? 'on' : ''}"></i>`).join('')}</div>`;
  if (welcomeStep === 0) {
    view.innerHTML = `
      <div class="welcome-hero">
        <div class="app-logo">${I.path}</div>
        <h1>English <span class="grad-text">Path</span></h1>
        <p class="muted">Improve your English step by step, from A1 to C2 — the CEFR international standard.</p>
      </div>
      <div class="card">
        <div class="feature"><div class="fi">${I.target}</div><div><b>Placement test</b><div class="muted small">Find the right level to start.</div></div></div>
        <div class="feature"><div class="fi">${I.ear}</div><div><b>Listen, read, write &amp; speak</b><div class="muted small">Practise all four skills in every unit.</div></div></div>
        <div class="feature"><div class="fi">${I.check}</div><div><b>Level exams</b><div class="muted small">Pass an exam to move up to the next level.</div></div></div>
      </div>
      ${dots}
      <button class="btn" id="next">Get Started</button>`;
    $('#next').onclick = () => { welcomeStep = 1; render(); };
  } else if (welcomeStep === 1) {
    view.innerHTML = `
      <h1>Choose a voice</h1>
      <p class="muted">This voice reads all listening exercises. Tap a voice to hear it.</p>
      ${voicePickerHtml()}
      ${rateFieldHtml()}
      ${voiceGuideHtml()}
      ${dots}
      <div class="stack"><button class="btn" id="next">Continue</button>
      <button class="btn ghost" id="back">Back</button></div>`;
    bindVoicePicker(view); bindRateField(view);
    $('#next').onclick = () => { welcomeStep = 2; render(); };
    $('#back').onclick = () => { welcomeStep = 0; render(); };
  } else if (welcomeStep === 2) {
    const s = 'Hello, I am ready to learn English.';
    view.innerHTML = `
      <h1>Microphone check</h1>
      <p class="muted">Tap <b>Speak</b> and read the sentence. If Speak doesn't work on your iPhone, use <b>Record</b> instead — both are free.</p>
      ${speakingBlock(s)}
      ${dots}
      <div class="stack"><button class="btn" id="next">Continue</button>
      <button class="btn ghost" id="back">Back</button></div>`;
    bindSpeaking(view, s);
    $('#next').onclick = () => { ASR.stop(); Recorder.stop(); welcomeStep = 3; render(); };
    $('#back').onclick = () => { welcomeStep = 1; render(); };
  } else {
    view.innerHTML = `
      <div class="welcome-hero" style="padding-top:20px">
        <div class="app-logo">${I.target}</div>
        <h1>Find your level</h1>
        <p class="muted">30 questions · about 15–20 minutes<br>Vocabulary · Grammar · Reading · Listening · Speaking</p>
      </div>
      <div class="card small">
        <ul class="steps">
          <li>Questions get harder or easier depending on your answers.</li>
          <li>Listening questions can be played <b>twice</b>.</li>
          <li>Speaking is practice only and is not scored.</li>
          <li>You can stop and continue later.</li>
        </ul>
      </div>
      ${dots}
      <div class="stack"><button class="btn" id="start">Start Placement Test</button>
      <button class="btn secondary" id="skip">Skip — start at A1</button>
      <button class="btn ghost" id="back">Back</button></div>`;
    $('#start').onclick = () => { state.onboarded = true; save(); startPlacement(); };
    $('#skip').onclick = () => { state.onboarded = true; state.progress.currentLevel = 'A1'; save(); welcomeStep = 0; go('home'); };
    $('#back').onclick = () => { welcomeStep = 2; render(); };
  }
};

/* ---- Voice settings UI (used in Welcome and Profile) ---- */
function voicePickerHtml() {
  if (!TTS.supported) return `<div class="card"><p class="muted">Speech is not available on this device.</p></div>`;
  if (!TTS.voices.length) return `<div class="card"><p class="muted">Loading voices… If nothing appears, close and reopen the app.</p></div>`;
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
  return `<div class="card"><div class="row between"><b>Speech speed</b><span class="chip" id="rate-val">${state.settings.rate.toFixed(2)}×</span></div>
    <input type="range" id="rate" min="0.6" max="1.2" step="0.05" value="${state.settings.rate}" aria-label="Speech speed">
    <div class="row between small muted"><span>Slower</span><span>Natural</span></div></div>`;
}
function bindRateField(root) {
  const r = $('#rate', root); if (!r) return;
  r.oninput = () => { state.settings.rate = parseFloat(r.value); $('#rate-val', root).textContent = state.settings.rate.toFixed(2) + '×'; };
  r.onchange = () => { save(); TTS.speak('This is the new speed.'); };
}
function voiceGuideHtml() {
  return `<div class="card">
    <h3>Get a better voice (free)</h3>
    <p class="small muted" style="margin:0">If the voice sounds robotic, download a high-quality voice on your iPhone:</p>
    <ol class="steps small">
      <li>Open <b>Settings</b> → <b>Accessibility</b> → <b>Spoken Content</b> → <b>Voices</b></li>
      <li>Choose <b>English</b>, then a voice marked <b>Enhanced</b> or <b>Premium</b> (e.g. Ava, Samantha, Daniel)</li>
      <li>Tap download, then come back and pick it here</li>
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
      <div class="small muted" style="margin-top:4px">${x.correct ?? 0} of ${x.total ?? 0} correct</div></div>`;
  }).join('');
  const sp = P.speaking && P.speaking.length ? `${Math.round(P.speaking.reduce((a, b) => a + b, 0) / P.speaking.length)}% of words recognised (practice only)` : 'Not scored';
  view.innerHTML = `
    <div class="center" style="padding-top:24px">
      <p class="muted" style="margin:0">Your recommended start level</p>
      <div class="level-badge big" style="margin-top:14px">${L.code}</div>
      <h1 style="margin-top:14px">${L.name}</h1>
      <p class="muted">${esc(L.desc)}</p>
      ${P.preA1 ? '<p class="small muted">Your result is below A1, so you will start from the very beginning of A1.</p>' : ''}
    </div>
    <div class="card"><h2>Skills</h2>${rows}
      <div class="row between" style="margin-top:6px"><b>Speaking</b><span class="small muted">${esc(sp)}</span></div></div>
    <div class="sticky-bottom"><button class="btn" id="go">Start Learning</button></div>`;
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
  const hello = hr < 12 ? 'Good morning' : hr < 18 ? 'Good afternoon' : 'Good evening';
  const S = state.testSession;
  let mainCard;
  if (S) {
    mainCard = `<div class="card hero"><span class="chip">Placement test</span>
      <h2 style="margin-top:10px">Continue your test</h2>
      <p class="muted" style="margin-top:0">Question ${S.index + 1} of ${PLACEMENT_PLAN.length}</p>
      <button class="btn white" id="cont">Continue Test</button></div>`;
  } else if (!state.placement.done) {
    mainCard = `<div class="card hero"><span class="chip">Recommended</span>
      <h2 style="margin-top:10px">Take the placement test</h2>
      <p class="muted" style="margin-top:0">Find the best level to start — about 15–20 minutes.</p>
      <button class="btn white" id="place">Start Placement Test</button></div>`;
  } else {
    mainCard = `<div class="card hero"><div class="row"><div class="level-badge">${L.code}</div>
      <div><span class="chip">Current level</span><h2 style="margin:6px 0 0">${L.name}</h2></div></div>
      <p class="muted">${esc(L.desc)}</p>
      <button class="btn white" id="learn">Continue Learning</button></div>`;
  }
  view.innerHTML = `
    <p class="muted" style="margin:6px 0 0">${hello}</p>
    <h1>Let's learn <span class="grad-text">English</span></h1>
    ${mainCard}
    <div class="card"><div class="row">
      <div class="ring-wrap">${ringSvg(Math.min(1, sec / (goal * 60)))}
        <div class="ring-label"><b id="ring-min">${Math.floor(sec / 60)}</b><span class="small muted">of ${goal} min</span></div></div>
      <div class="grow" style="flex:1">
        <h3>Today's goal</h3>
        <p class="small muted" style="margin:0 0 10px">Time counts while you are actively using the app.</p>
        <div class="row"><span style="color:#f97316;width:26px;height:26px;display:inline-flex">${I.flame}</span>
          <div><b id="streak-n" style="font-size:22px">${currentStreak()}</b> <span class="muted small">day streak</span></div></div>
      </div></div></div>
    <div class="grid2">
      <button class="list-item" style="margin:0;flex-direction:column;align-items:flex-start" id="q-learn">
        <span class="feature" style="margin:0"><span class="fi">${I.book}</span></span><b>Learn</b><span class="small muted">Levels A1–C2</span></button>
      <button class="list-item" style="margin:0;flex-direction:column;align-items:flex-start" id="q-review">
        <span class="feature" style="margin:0"><span class="fi">${I.review}</span></span><b>Review</b><span class="small muted">Vocabulary</span></button>
    </div>`;
  $('#cont') && ($('#cont').onclick = () => go('test'));
  $('#place') && ($('#place').onclick = () => startPlacement());
  $('#learn') && ($('#learn').onclick = () => go('learn'));
  $('#q-learn').onclick = () => go('learn');
  $('#q-review').onclick = () => go('review');
};

/* ================= Learn ================= */
ROUTES.learn = view => {
  const cur = levelIndex(state.progress.currentLevel) || 1;
  const items = LEVELS.map((L, i) => {
    const n = i + 1;
    const status = n < cur ? 'passed' : n === cur ? 'current' : 'locked';
    const label = status === 'passed' ? 'Placed above this level' : status === 'current' ? 'Your current level' : 'Locked — pass the level exam';
    return `<button class="list-item ${status === 'current' ? 'current' : ''}" data-level="${L.code}" data-status="${status}">
      <div class="level-badge ${status === 'locked' ? 'locked' : ''}">${status === 'locked' ? `<span style="width:24px;height:24px;display:inline-flex">${I.lock}</span>` : L.code}</div>
      <div class="grow"><b>${L.code} · ${L.name}</b><div class="small muted">${esc(L.desc)}</div>
        <div class="small" style="margin-top:4px;color:${status === 'current' ? 'var(--p1)' : 'var(--muted)'};font-weight:600">${label}</div></div>
    </button>`;
  }).join('');
  view.innerHTML = `
    <h1>Learn</h1>
    <p class="muted">CEFR levels from A1 to C2. Each level has units for Listening, Reading, Writing, Speaking and Vocabulary, and ends with a level exam.</p>
    ${items}
    <p class="small muted center">Lessons and level exams arrive in the next update (Phase 2).</p>`;
  $$('[data-level]', view).forEach(b => b.onclick = () => {
    if (b.dataset.status === 'locked') toast('Pass the level exam to unlock this level');
    else toast(`${b.dataset.level} lessons arrive in the next update`);
  });
};

/* ================= Review ================= */
ROUTES.review = view => {
  view.innerHTML = `
    <h1>Review</h1>
    <div class="card empty">
      <div class="fi">${I.review}</div>
      <h2>Vocabulary review</h2>
      <p class="muted">Words from your lessons will appear here. The app will bring back words at the right time so you remember them for longer (spaced repetition).</p>
      <p class="small muted">Available from Phase 2.</p>
    </div>`;
};

/* ================= Profile & Settings ================= */
ROUTES.profile = view => {
  const P = state.placement;
  const L = LEVELS.find(l => l.code === state.progress.currentLevel) || LEVELS[0];
  const cur = TTS.current();
  const voiceOpts = TTS.voices.map(v => `<option value="${esc(v.voiceURI)}" ${cur && v.voiceURI === cur.voiceURI ? 'selected' : ''}>${esc(v.name)} · ${esc(v.lang)}</option>`).join('');
  const seg = (name, values, current, fmt = x => x) => `<div class="seg" data-seg="${name}">${values.map(v => `<button class="${String(v) === String(current) ? 'on' : ''}" data-v="${v}">${fmt(v)}</button>`).join('')}</div>`;
  const chk = v => v === 'yes' ? 'Working' : v === 'no' ? 'Not available' : 'Not tested';
  view.innerHTML = `
    <h1>Profile</h1>
    <div class="card hero"><div class="row"><div class="level-badge">${L.code}</div>
      <div><b style="font-size:20px">${L.name}</b><div class="muted small">${P.done ? `Placement test: ${fmtDate(P.date)}` : 'Placement test not taken yet'}</div></div></div></div>
    <div class="grid2">
      <div class="stat"><b>${currentStreak()}</b><span>Day streak</span></div>
      <div class="stat"><b>${state.stats.bestStreak}</b><span>Best streak</span></div>
      <div class="stat"><b>${fmtMin(todaySeconds())}</b><span>Today</span></div>
      <div class="stat"><b>${fmtMin(state.stats.totalSeconds)}</b><span>Total study time</span></div>
    </div>

    <div class="card"><h2>Placement test</h2>
      <p class="small muted" style="margin-top:0">Retake it any time to check your level. Your current level will be updated to the new result.</p>
      <button class="btn secondary" id="retake">${state.testSession ? 'Continue Placement Test' : 'Retake Placement Test'}</button></div>

    <div class="card"><h2>Voice</h2>
      ${TTS.voices.length ? `<div class="field"><label for="voice">Reading voice</label><select id="voice">${voiceOpts}</select></div>
        <button class="btn small secondary" id="test-voice">${I.volume} Test voice</button>` : '<p class="muted small">No English voice found yet.</p>'}
    </div>
    ${rateFieldHtml()}
    ${voiceGuideHtml()}

    <div class="card"><h2>Appearance</h2>
      <div class="field"><label>Theme</label>${seg('theme', ['auto', 'light', 'dark'], state.settings.theme, v => v[0].toUpperCase() + v.slice(1))}</div>
      <div class="field"><label>Daily goal (minutes)</label>${seg('goal', [5, 10, 15, 20, 30], state.settings.dailyGoal)}</div>
    </div>

    <div class="card"><h2>Speaking check</h2>
      <div class="row between small"><span>Speak (speech check)</span><b>${chk(state.speechCheck.recognition)}</b></div>
      <div class="row between small" style="margin-top:6px"><span>Record &amp; Play</span><b>${chk(state.speechCheck.recorder)}</b></div>
      <button class="btn small secondary" id="mic-test" style="margin-top:12px">${I.mic} Test microphone</button></div>

    <div class="card"><h2>Your data</h2>
      <p class="small muted" style="margin-top:0">Progress is saved on this iPhone only. Make a backup file from time to time so you don't lose it.</p>
      <div class="stack"><button class="btn" id="backup">Backup</button>
      <button class="btn secondary" id="restore">Restore</button>
      <button class="btn ghost" id="reset" style="color:var(--bad)">Reset all data</button></div></div>

    <p class="center small muted">English Path ${esc(APP_VERSION)}</p>`;

  bindRateField(view);
  $('#retake').onclick = () => state.testSession ? go('test') : startPlacement();
  const vs = $('#voice');
  if (vs) vs.onchange = () => { state.settings.voiceURI = vs.value; save(); TTS.speak('Hello! This is my voice.'); };
  $('#test-voice') && ($('#test-voice').onclick = () => TTS.speak('Hello! This is how I sound.'));
  $$('[data-seg]', view).forEach(g => $$('button', g).forEach(b => b.onclick = () => {
    $$('button', g).forEach(x => x.classList.toggle('on', x === b));
    if (g.dataset.seg === 'theme') { state.settings.theme = b.dataset.v; applyTheme(); }
    if (g.dataset.seg === 'goal') state.settings.dailyGoal = parseInt(b.dataset.v, 10);
    save();
  }));
  $('#mic-test').onclick = () => {
    const s = 'Hello, I am ready to learn English.';
    openModal(`<div class="row between"><h2 style="margin:0">Microphone test</h2><button class="icon-btn" data-x>${I.close}</button></div>${speakingBlock(s)}`, m => {
      bindSpeaking(m, s);
      $('[data-x]', m).onclick = () => { ASR.stop(); Recorder.stop(); closeModal(); render(); };
    });
  };
  $('#backup').onclick = backupData;
  $('#restore').onclick = restoreData;
  $('#reset').onclick = async () => {
    const ok = await confirmModal({ title: 'Reset all data?', text: 'This deletes your level, test results and study time from this iPhone. This cannot be undone.', okText: 'Delete everything', danger: true });
    if (!ok) return;
    try { localStorage.removeItem(STORE_KEY); } catch { }
    state = defaultState(); applyTheme(); welcomeStep = 0; go('welcome');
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
      toast('Backup ready — choose “Save to Files”');
      return;
    }
  } catch (e) { if (e && e.name === 'AbortError') return; }
  // Fallback: show the backup text to copy
  openModal(`<h2>Backup</h2><p class="small muted">Copy this text and keep it somewhere safe (e.g. Notes). Paste it in Restore to bring your progress back.</p>
    <textarea readonly id="bk">${esc(payload)}</textarea>
    <div class="stack" style="margin-top:12px"><button class="btn" id="copy">Copy</button><button class="btn secondary" id="done">Done</button></div>`, m => {
    $('#copy', m).onclick = async () => {
      try { await navigator.clipboard.writeText(payload); toast('Copied'); }
      catch { const t = $('#bk', m); t.focus(); t.select(); toast('Select all and copy'); }
    };
    $('#done', m).onclick = closeModal;
  });
}
function restoreData() {
  openModal(`<h2>Restore</h2><p class="small muted">Choose your backup file, or paste the backup text. This replaces the progress on this iPhone.</p>
    <input type="file" id="file" accept="application/json,.json" style="display:none">
    <button class="btn" id="pick">Choose backup file</button>
    <div class="field"><label for="paste">Or paste backup text</label><textarea id="paste" placeholder="{ ... }"></textarea></div>
    <div class="stack"><button class="btn secondary" id="usepaste">Restore from text</button><button class="btn ghost" id="cancel">Cancel</button></div>`, m => {
    const fileIn = $('#file', m);
    $('#pick', m).onclick = () => fileIn.click();
    fileIn.onchange = async () => { const f = fileIn.files[0]; if (f) applyBackup(await f.text()); };
    $('#usepaste', m).onclick = () => applyBackup($('#paste', m).value);
    $('#cancel', m).onclick = closeModal;
  });
}
async function applyBackup(text) {
  let obj;
  try { obj = JSON.parse(text); } catch { toast('This is not a valid backup'); return; }
  if (!obj || obj.app !== 'English Path' || !obj.state) { toast('This is not an English Path backup'); return; }
  closeModal();
  const ok = await confirmModal({ title: 'Restore this backup?', text: `Backup from ${fmtDate(obj.exportedAt)}. Your current progress on this iPhone will be replaced.`, okText: 'Restore' });
  if (!ok) return;
  state = deepMerge(defaultState(), obj.state);
  save(); applyTheme(); toast('Progress restored');
  go(state.onboarded ? 'home' : 'welcome');
}

/* ================= Start ================= */
$$('[data-icon]').forEach(el => { el.innerHTML = I[el.dataset.icon] || ''; });
$$('.tab').forEach(t => t.onclick = () => go(t.dataset.route));
applyTheme();
render();
