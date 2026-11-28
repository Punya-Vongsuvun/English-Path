#!/usr/bin/env node
/* English Path — Thai readings checker
   Usage:  node tools/validate-readings.js [A1 A2 ...] [--complete]
   Without level codes it checks every level that has a file in levels/.
   Checks: every listed reading belongs to a real word, format is clean (Thai letters, spaces, balanced *...*),
   and with --complete every word of the checked levels has a reading.
   It only READS files. Exit code 0 = OK, 1 = errors. */
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const args = process.argv.slice(2), complete = args.includes('--complete');
let codes = args.filter(a => /^[ABC][12]$/i.test(a)).map(a => a.toUpperCase());
if (!codes.length) codes = fs.readdirSync(path.join(root, 'levels')).filter(f => /^[abc][12]\.js$/i.test(f)).map(f => f.slice(0, 2).toUpperCase()).sort();
global.window = {};
codes.forEach(c => require(path.join(root, 'levels', c.toLowerCase() + '.js')));
require(path.join(root, 'levels', 'readings.js'));
const R = window.READINGS; let errors = 0;
const err = m => { errors++; console.log('  ERROR  ' + m); };
const level = {};   // word -> level code (first level it appears in)
codes.forEach(c => window.LEVEL_DATA[c].units.forEach(u => u.vocab.forEach(w => { const k = w.w.toLowerCase(); if (!level[k]) level[k] = c; })));
const allWords = new Set(); // all words of every level file, so a reading for a later level is not "extra"
fs.readdirSync(path.join(root, 'levels')).filter(f => /^[abc][12]\.js$/i.test(f)).forEach(f => {
  const c = f.slice(0, 2).toUpperCase(); if (!window.LEVEL_DATA[c]) require(path.join(root, 'levels', f));
  window.LEVEL_DATA[c].units.forEach(u => u.vocab.forEach(w => allWords.add(w.w.toLowerCase())));
});
Object.keys(R).forEach(k => {
  if (k !== k.toLowerCase()) err('key not lowercase: ' + k);
  if (!allWords.has(k)) err('reading for a word that is not in any level: ' + k);
  const v = R[k];
  if (typeof v !== 'string' || !v.trim()) { err('empty reading: ' + k); return; }
  if (!/^[฀-๿* ]+$/.test(v)) err(k + ': only Thai letters, spaces and * allowed → ' + v);
  if (/่|้|๊|๋/.test(v)) err(k + ': remove tone marks → ' + v);
  if ((v.match(/\*/g) || []).length % 2) err(k + ': unbalanced * → ' + v);
  if (/  |^ | $/.test(v)) err(k + ': extra spaces');
  const parts = k.split(/[\s-]+/).length;
  if (/[\s-]/.test(k) && v.split(' ').length !== parts) err(k + ': phrase needs ' + parts + ' space-separated parts → ' + v);
});
const miss = Object.keys(level).filter(k => !R[k]);
const have = Object.keys(level).length - miss.length;
console.log(codes.join(', ') + ': ' + have + ' of ' + Object.keys(level).length + ' words have a reading');
if (complete && miss.length) err(miss.length + ' words have no reading yet, e.g. ' + miss.slice(0, 5).join(', '));
console.log(errors ? 'FAILED (' + errors + ' errors)' : 'OK');
process.exit(errors ? 1 : 0);
