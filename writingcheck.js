/* English Path — free writing check (rules only, on this device, no AI, nothing is sent anywhere).
   It gives gentle hints for the free-writing task. It cannot understand meaning, so it never says
   "wrong" and it never changes stars or scores.
   Universal checks (every unit): capital letters, end punctuation, "i" -> "I", repeated words,
   and the number of sentences / words if the task asks for it.
   Unit checks come from levels/writing-rules.js (window.WRITING_RULES[unitId]):
     { need: [ { test: RegExp | fn(text, sentences), ok: {en,th}, hint: {en,th} } ],
       avoid: [ { test: RegExp | fn(text, sentences), hint: {en,th} } ],
       noCount: true }          // noCount = do not check sentence / word counts for this unit
   Result: [ { ok: true|false, en, th } ] — ok:false lines are shown as tips. */
(function () {
  const W = (en, th) => ({ en, th });
  const NUMW = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10 };
  const num = s => /^\d+$/.test(s) ? +s : NUMW[String(s).toLowerCase()];
  const NUMRE = '(\\d+|one|two|three|four|five|six|seven|eight|nine|ten)';

  /* Split into sentences. Lines and . ! ? end a sentence. Decimals like 3.5 stay together. */
  function splitSentences(text) {
    const out = [];
    String(text || '').replace(/(\d)\.(\d)/g, '$1\u0001$2')
      .replace(/\b(?:Mr|Mrs|Ms|Dr|Prof|St|vs|e\.g|i\.e|a\.m|p\.m)\./gi, m => m.replace(/\./g, '\u0001'))
      .split(/\n+/).forEach(line => {
      (line.match(/[^.!?]+(?:[.!?]+["'”’)\]]*|$)/g) || []).forEach(p => {
        const s = p.replace(/\u0001/g, '.').trim();
        if (/[A-Za-z0-9]/.test(s)) out.push(s);
      });
    });
    return out;
  }
  const wordCount = text => (String(text || '').match(/[A-Za-z0-9][A-Za-z0-9'’-]*/g) || []).length;

  /* Numbers the task asks for, read from the prompt text */
  function parseTargets(prompt) {
    const p = String(prompt || ''), out = {};
    let m = p.match(new RegExp('\\b' + NUMRE + '\\s*(?:[–-]|to|or)\\s*' + NUMRE + '\\s+(?:short\\s+)?(?:sentences|pieces of advice)\\b', 'i'));
    if (m) out.sMin = num(m[1]);
    else if ((m = p.match(new RegExp('\\b' + NUMRE + '\\s+(?:short\\s+)?(?:sentences|pieces of advice)\\b', 'i')))) out.sMin = num(m[1]);
    if ((m = p.match(/\b(\d+)\s*[–-]\s*(\d+)[\s-]*words?\b/i))) { out.wMin = +m[1]; }
    if ((m = p.match(/\b(?:no more than|at most|maximum of)\s+(\d+)\s+words?\b/i))) out.wMax = +m[1];
    return out;
  }

  const firstWords = (s, n = 3) => s.replace(/^[^A-Za-z0-9]+/, '').split(/\s+/).slice(0, n).join(' ');

  function check(text, unitId, promptEn) {
    const t = String(text || '').trim();
    const sents = splitSentences(t);
    const rules = ((window.WRITING_RULES || {})[unitId]) || {};
    const res = [];
    if (!t) return res;

    /* 1. capital letters */
    const lower = sents.filter(s => { const c = s.replace(/^[^A-Za-z0-9]+/, '')[0]; return c && /[a-z]/.test(c) && s.split(/\s+/).length > 1; });
    res.push(lower.length
      ? { ok: false, en: `Start every sentence with a capital letter — for example “${firstWords(lower[0])}…”.`, th: `ขึ้นต้นทุกประโยคด้วยตัวพิมพ์ใหญ่ เช่น “${firstWords(lower[0])}…”` }
      : { ok: true, en: 'Every sentence starts with a capital letter.', th: 'ทุกประโยคขึ้นต้นด้วยตัวพิมพ์ใหญ่' });

    /* 2. end punctuation */
    const noEnd = sents.filter(s => !/[.!?]["'”’)\]]*$/.test(s) && s.split(/\s+/).length > 1);
    res.push(noEnd.length
      ? { ok: false, en: `End every sentence with . ? or ! — check “${firstWords(noEnd[0])}…”.`, th: `ลงท้ายทุกประโยคด้วย . ? หรือ ! ลองดู “${firstWords(noEnd[0])}…”` }
      : { ok: true, en: 'Every sentence ends with . ? or !', th: 'ทุกประโยคลงท้ายด้วย . ? หรือ !' });

    /* 3. small "i" */
    if (t.split(/\s+/).some(w => /^i(['’][a-z]+)?[,.!?;:]?$/.test(w)))
      res.push({ ok: false, en: 'Write “I” with a capital letter (I, I’m, I’d…).', th: 'เขียน “I” เป็นตัวพิมพ์ใหญ่เสมอ (I, I’m, I’d…)' });

    /* 4. the same word twice in a row */
    const rep = t.match(/\b([A-Za-z]+)\s+\1\b/i);
    if (rep && !/^(had|that)$/i.test(rep[1]))
      res.push({ ok: false, en: `Check the repeated word: “${rep[0]}”.`, th: `ตรวจคำที่ซ้ำกัน: “${rep[0]}”` });

    /* 5. number of sentences / words the task asks for */
    if (!rules.noCount) {
      const g = parseTargets(promptEn), wc = wordCount(t);
      if (g.sMin) res.push(sents.length >= g.sMin
        ? { ok: true, en: `You wrote ${sents.length} sentences.`, th: `คุณเขียน ${sents.length} ประโยค` }
        : { ok: false, en: `The task asks for at least ${g.sMin} sentences. You wrote ${sents.length}.`, th: `โจทย์ให้เขียนอย่างน้อย ${g.sMin} ประโยค คุณเขียน ${sents.length} ประโยค` });
      if (g.wMin) res.push(wc >= Math.floor(g.wMin * 0.9)   // "about": 10% less is still fine
        ? { ok: true, en: `You wrote about ${wc} words.`, th: `คุณเขียนประมาณ ${wc} คำ` }
        : { ok: false, en: `The task asks for about ${g.wMin} words or more. You wrote ${wc}.`, th: `โจทย์ให้เขียนประมาณ ${g.wMin} คำขึ้นไป คุณเขียน ${wc} คำ` });
      if (g.wMax) res.push(wc <= g.wMax
        ? { ok: true, en: `You kept it to ${wc} words.`, th: `คุณเขียน ${wc} คำ อยู่ในที่กำหนด` }
        : { ok: false, en: `The task asks for ${g.wMax} words or fewer. You wrote ${wc}.`, th: `โจทย์ให้เขียนไม่เกิน ${g.wMax} คำ คุณเขียน ${wc} คำ` });
    }

    /* 6. unit checks */
    const run = (test) => typeof test === 'function' ? !!test(t, sents) : test.test(t);
    (rules.need || []).forEach(r => res.push(run(r.test) ? { ok: true, en: r.ok.en, th: r.ok.th } : { ok: false, en: r.hint.en, th: r.hint.th }));
    (rules.avoid || []).forEach(r => { if (run(r.test)) res.push({ ok: false, en: r.hint.en, th: r.hint.th }); });
    return res;
  }

  window.WritingCheck = { check, splitSentences, wordCount, parseTargets, W };
})();
