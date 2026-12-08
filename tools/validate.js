#!/usr/bin/env node
/* Validate Word Bistro language data files.
   Usage: node tools/validate.js bn id ur      (or: node tools/validate.js --all)
   Exit code 1 if any ERROR. WARN lines are worth a look but don't fail. */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const ROOT = path.join(__dirname, '..');
const LIST = require('./languages.js');
const META = {};
LIST.forEach(r => { META[r[0]] = { code: r[0], name: r[1], script: r[4], flags: r[7] }; });

let codes = process.argv.slice(2);
if (codes[0] === '--all') codes = LIST.map(r => r[0]).filter(c => fs.existsSync(path.join(ROOT, 'site/data', c + '.js')));
if (!codes.length) { console.log('Usage: node tools/validate.js <code> [code...] | --all'); process.exit(2); }

let errors = 0, warns = 0;
for (const code of codes) {
  const E = m => { errors++; console.log(`  ERROR [${code}] ${m}`); };
  const W = m => { warns++; console.log(`  WARN  [${code}] ${m}`); };
  const meta = META[code];
  const file = path.join(ROOT, 'site/data', code + '.js');
  console.log(`${code} (${meta ? meta.name : '?'})`);
  if (!meta) { E('code not in tools/languages.js'); continue; }
  if (!fs.existsSync(file)) { E('missing file ' + file); continue; }
  const box = { console };
  box.window = box;
  const reg = [];
  box.WordBistro = { addLanguage: d => reg.push(d) };
  try { vm.runInNewContext(fs.readFileSync(file, 'utf8'), box, { filename: file }); } catch (e) { E('JS error: ' + e.message); continue; }
  if (reg.length !== 1) { E('file must call WordBistro.addLanguage exactly once'); continue; }
  const L = reg[0];
  const full = meta.flags.includes('F');
  if (L.code !== code) E(`code is "${L.code}", expected "${code}"`);
  const expectRoman = full ? L.roman : meta.script !== 'latin';
  if (!full) {
    if (L.level !== 'tasting') E('level must be "tasting"');
    if (!!L.roman !== expectRoman) E(`roman must be ${expectRoman} (script: ${meta.script})`);
    if ((L.dir === 'rtl') !== meta.flags.includes('R')) E(`dir must be ${meta.flags.includes('R') ? "'rtl'" : "'ltr'"}`);
    if (!!L.noSpaces !== meta.flags.includes('N')) E(`noSpaces must be ${meta.flags.includes('N')}`);
    const ids = (L.units || []).map(u => u.id).join(',');
    if (ids !== 'essentials,everyday') E(`units must be [essentials, everyday], got [${ids}]`);
  }
  const wl = L.roman ? [3, 6] : [2, 4], pl = L.roman ? 3 : 2, sl = L.roman ? 3 : 2;
  let nW = 0, nP = 0;
  const seenE = {}, seenT = {};
  const latinRe = /[A-Za-z]/;
  (L.units || []).forEach(u => {
    if (!u.title) E(`unit ${u.id} needs a title`);
    (u.words || []).forEach((r, i) => {
      nW++;
      if (!Array.isArray(r) || !wl.includes(r.length)) E(`${u.id} word ${i}: expected ${wl.join(' or ')} columns, got ${r && r.length}: ${JSON.stringify(r)}`);
      else {
        if (r.some(x => typeof x !== 'string' || !x.trim())) E(`${u.id} word ${i}: empty value ${JSON.stringify(r)}`);
        const en = L.roman ? r[2] : r[1];
        const k = (en || '').split(' / ')[0].trim().toLowerCase();
        if (seenE[k]) W(`duplicate first English meaning "${k}" (makes quizzes ambiguous; add a (note) to tell them apart)`); seenE[k] = 1;
        if (seenT[r[0]]) W(`duplicate word "${r[0]}"`); seenT[r[0]] = 1;
        if (!full && meta.script !== 'latin' && latinRe.test(r[0])) W(`word "${r[0]}" contains Latin letters but script is ${meta.script}`);
      }
    });
    (u.phrases || []).forEach((r, i) => {
      nP++;
      if (!Array.isArray(r) || r.length !== pl) E(`${u.id} phrase ${i}: expected ${pl} columns: ${JSON.stringify(r)}`);
      else {
        if (r.some(x => typeof x !== 'string' || !x.trim())) E(`${u.id} phrase ${i}: empty value`);
        if (L.noSpaces && r[0].length > 4 && !r[0].includes('/')) W(`phrase "${r[0]}" has no "/" tile breaks (noSpaces language)`);
      }
    });
  });
  if (!full) {
    if (nW < 26) E(`only ${nW} words (need ~30, min 26)`);
    if (nP < 10) E(`only ${nP} phrases (need ~12, min 10)`);
    (L.units || []).forEach(u => { if ((u.words || []).length < 10) E(`unit ${u.id} has only ${(u.words || []).length} words`); if ((u.phrases || []).length < 4) E(`unit ${u.id} has only ${(u.phrases || []).length} phrases`); });
  }
  if (!L.stories || !L.stories.length) E('needs at least 1 story');
  (L.stories || []).forEach((s, si) => {
    if (!s.title || !s.en) E(`story ${si} needs title and en`);
    if (!s.lines || s.lines.length < 3) E(`story ${si} needs at least 3 lines`);
    (s.lines || []).forEach((ln, li) => {
      if (!Array.isArray(ln) || ln.length !== sl) { E(`story ${si} line ${li}: expected ${sl} columns`); return; }
      ln[0].split('|').forEach(t => {
        if (!t) E(`story ${si} line ${li}: empty token (double "|")`);
        const b = t.split('~');
        if (b.length > 2 || (b.length === 2 && !b[1].trim())) E(`story ${si} line ${li}: bad token "${t}"`);
        if (b.length === 1 && /[\p{L}\p{N}]/u.test(b[0])) E(`story ${si} line ${li}: word "${t}" has no ~gloss`);
      });
    });
  });
  if (!full && meta.script !== 'latin') {
    if (!L.script || !L.script.title || !Array.isArray(L.script.intro) || !Array.isArray(L.script.sections) || !L.script.sections.length) E('non-Latin script needs a script guide {title, intro:[], sections:[{title, items}]}');
    else L.script.sections.forEach((sec, i) => { if (!sec.title || !Array.isArray(sec.items) || !sec.items.length) E(`script section ${i} needs title and items`); });
  }
  console.log(`  ${nW} words, ${nP} phrases, ${(L.stories || []).length} story/stories`);
}
console.log(`\n${codes.length} file(s): ${errors} error(s), ${warns} warning(s)`);
process.exit(errors ? 1 : 0);
