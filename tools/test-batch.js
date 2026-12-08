#!/usr/bin/env node
/* Browser test for a batch of languages.
   Needs: puppeteer-core (npm i puppeteer-core in any folder, then set PUPPETEER_DIR to that folder's node_modules),
          Google Chrome, and the site served at BASE, for example:
     mkdir -p /tmp/srv && ln -s "$PWD/site" /tmp/srv/word-bistro && (cd /tmp/srv && python3 -m http.server 8931 --bind 127.0.0.1)
   Usage: PUPPETEER_DIR=/path/to/node_modules node tools/test-batch.js bn id ur ...
   Checks: menu (all sections, search, filters), each language's dashboard + one full lesson (passes the taste test),
   story and script pages, phone width (375px) overflow, RTL direction, and no console errors anywhere. */
'use strict';
const path = require('path');
const puppeteer = require(process.env.PUPPETEER_DIR ? path.join(process.env.PUPPETEER_DIR, 'puppeteer-core') : 'puppeteer-core');
const BASE = process.env.BASE || 'http://127.0.0.1:8931/word-bistro/';
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const LIST = require('./languages.js');
const META = {}; LIST.forEach(r => { META[r[0]] = { name: r[1], script: r[4], flags: r[7] }; });
const codes = process.argv.slice(2);
if (!codes.length) { console.log('Usage: node tools/test-batch.js <codes...>'); process.exit(2); }

// Answers any quiz question using the loaded language data (so a correct answer must be graded "Delicious!").
const solver = `(function(){
  const cur=location.hash.split('/')[2]; const L=WordBistro.get(cur); const all=L.items;
  const clean=s=>String(s).replace(/\\//g,''); const fm=e=>e.split(' / ')[0];
  const q=document.querySelector('.quiz'); if(!q) return 'noquiz';
  const got=q.querySelector('#got'); if(got){got.click();return 'intro';}
  const big=q.querySelector('.prompt .big'); const qt=(q.querySelector('.prompt .q')||{}).textContent||'';
  const choices=[...q.querySelectorAll('.choice')];
  if(q.querySelector('#play')){ const t=q.querySelector('#play').getAttribute('data-say'); choices.find(b=>b.querySelector('span[lang]').textContent===t).click(); return 'listen'; }
  if(choices.length){ const bt=big.textContent; if(qt.startsWith('Which')){ const it=all.find(x=>fm(x.e)===bt); choices.find(b=>b.querySelector('span[lang]').textContent===clean(it.t)).click(); return 'mc-rev'; } const it=all.find(x=>clean(x.t)===bt); choices.find(b=>b.textContent===fm(it.e)).click(); return 'mc'; }
  const inp=q.querySelector('#ans'); if(inp){ const it=all.find(x=>fm(x.e)===big.textContent && x.kind==='w'); inp.value=clean(it.t); q.querySelector('button[type=submit]').click(); return 'type'; }
  const tiles=[...q.querySelectorAll('#tiles .tile')]; if(tiles.length){ const e=big.textContent; const it=all.find(x=>x.kind==='p'? x.e===e : x.xe===e); const src=it.kind==='p'?it.t:it.xt; const parts=L.noSpaces?src.split('/').filter(Boolean):src.replace(/\\//g,'').split(' ').filter(Boolean); const used=new Set(); parts.forEach(p=>{const i=tiles.findIndex((b,k)=>!used.has(k)&&b.textContent===p); used.add(i); tiles[i].click();}); q.querySelector('#check').click(); return 'build'; }
  return 'unknown';
})()`;

(async () => {
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--no-sandbox'] });
  const errors = [];
  const page = await browser.newPage();
  await page.setViewport({ width: 375, height: 740 });
  page.on('console', m => { if (m.type() === 'error') errors.push(`console: ${m.text()} @ ${page.url()}`); });
  page.on('pageerror', e => errors.push(`pageerror: ${e.message} @ ${page.url()}`));
  page.on('requestfailed', r => { if (!/fonts\.g/.test(r.url())) errors.push(`request failed: ${r.url()}`); });
  const wait = ms => page.evaluate(m => new Promise(r => setTimeout(r, m)), ms);
  async function go(hash) {
    await page.goto(BASE + '#/' + hash, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => !document.querySelector('.view.loading'), { timeout: 8000 }).catch(() => errors.push('stuck loading #/' + hash));
    await wait(80);
    const o = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth, h1: (document.querySelector('main h1') || {}).textContent || '', title: document.title }));
    if (o.sw > o.iw) errors.push(`phone overflow on #/${hash}: ${o.sw}px > ${o.iw}px`);
    if (/not found/i.test(o.title)) errors.push(`404 on #/${hash}`);
    return o;
  }
  await page.goto(BASE, { waitUntil: 'networkidle2' });
  await page.evaluate(() => localStorage.clear());

  // ---- Menu ----
  await go('languages');
  const menu = await page.evaluate(() => ({ items: document.querySelectorAll('#regions .dish-item').length, idx: WordBistro.index.length, loaded: WordBistro.languages.length, recs: document.querySelectorAll('#recs .dish-item').length }));
  if (menu.items !== menu.idx) errors.push(`menu shows ${menu.items} of ${menu.idx} languages`);
  if (menu.loaded !== 0) errors.push(`menu eagerly loaded ${menu.loaded} language files (should be 0)`);
  if (!menu.recs) errors.push('no Chef’s Recommendations');
  for (const c of codes) {
    const name = META[c].name;
    const r = await page.evaluate((name, c) => {
      const q = document.querySelector('#q'); q.value = name; q.dispatchEvent(new Event('input'));
      const vis = [...document.querySelectorAll('#regions .dish-item')].filter(a => !a.hidden && a.closest('.region').open);
      return { n: vis.length, has: vis.some(a => a.dataset.code === c) };
    }, name, c);
    if (!r.has) errors.push(`search "${name}" did not show ${c}`);
  }
  const f = await page.evaluate(() => {
    const q = document.querySelector('#q'); q.value = ''; q.dispatchEvent(new Event('input'));
    const s = document.querySelector('#f-script'); s.value = 'arabic'; s.dispatchEvent(new Event('change'));
    const vis = [...document.querySelectorAll('#regions .dish-item')].filter(a => !a.hidden).map(a => WordBistro.meta(a.dataset.code).script);
    s.value = ''; s.dispatchEvent(new Event('change'));
    const l = document.querySelector('#f-level'); l.value = 'full'; l.dispatchEvent(new Event('change'));
    const full = [...document.querySelectorAll('#regions .dish-item')].filter(a => !a.hidden).length;
    l.value = ''; l.dispatchEvent(new Event('change'));
    return { arabicOnly: vis.length > 0 && vis.every(x => x === 'arabic'), full };
  });
  if (!f.arabicOnly) errors.push('script filter broken');
  if (f.full !== 10) errors.push(`Full Menu filter shows ${f.full}, expected 10`);
  console.log(`menu: ${menu.items} languages, ${menu.recs} recommendations, search+filters checked`);

  // ---- Each language ----
  for (const c of codes) {
    const m = META[c];
    const d = await go('lang/' + c);
    if (!d.h1.includes(m.name)) errors.push(`${c}: dashboard h1 "${d.h1}"`);
    const dash = await page.evaluate(() => ({ badge: !!document.querySelector('.lang-hero .badge-pill'), beta: !!document.querySelector('.beta-note'), courses: document.querySelectorAll('.course').length }));
    if (!dash.badge) errors.push(`${c}: no menu badge`);
    if (dash.beta !== m.flags.includes('B')) errors.push(`${c}: beta note ${dash.beta}`);
    const expect = m.flags.includes('F') ? 6 : 2;
    if (dash.courses !== expect) errors.push(`${c}: ${dash.courses} courses, expected ${expect}`);
    // Lesson 1: steps 1-2 then the taste test.
    await go('lang/' + c + '/unit/0');
    const dir = await page.evaluate(() => { const s = document.querySelector('.ingredient span[lang], .view span[lang]'); return s && s.getAttribute('dir'); });
    if (dir !== (m.flags.includes('R') ? 'rtl' : 'ltr')) errors.push(`${c}: text dir ${dir}`);
    await page.click('#next'); await page.click('#next');
    const kinds = [];
    for (let i = 0; i < 12; i++) {
      const k = await page.evaluate(solver);
      if (k === 'noquiz') break;
      kinds.push(k);
      if (k === 'intro') continue;
      const fb = await page.$eval('.feedback .fb-title', e => e.textContent).catch(() => 'NO FEEDBACK');
      if (fb !== 'Delicious!') errors.push(`${c} q${i} (${k}) graded "${fb}"`);
      const nx = await page.$('#next'); if (!nx) break; await nx.click();
      if (await page.$('.cook-overlay')) break;
    }
    const cooked = await page.evaluate(() => !!document.querySelector('.cook-overlay'));
    if (!cooked) errors.push(`${c}: lesson not completed`);
    await page.keyboard.press('Escape');
    // Story + script + practice + review pages render.
    await go('lang/' + c + '/stories/0');
    const words = await page.evaluate(() => document.querySelectorAll('.story .w').length);
    if (!words) errors.push(`${c}: story has no tappable words`);
    if (m.script !== 'latin') { const s = await go('lang/' + c + '/script'); if (!s.h1) errors.push(`${c}: no script page`); }
    await go('lang/' + c + '/practice');
    await go('review/' + c);
    console.log(`${c} ${m.name}: lesson ${cooked ? 'cooked' : 'FAILED'} (${kinds.join(',')})`);
  }
  // Global review loads due languages lazily.
  await page.evaluate(() => { const s = JSON.parse(localStorage.getItem('wordBistro.v1')); Object.keys(s.cards).forEach(k => { s.cards[k].due = 0; }); localStorage.setItem('wordBistro.v1', JSON.stringify(s)); });
  await page.goto(BASE + '#/', { waitUntil: 'networkidle2' }); await page.reload({ waitUntil: 'networkidle2' });
  await go('review');
  const fc = await page.evaluate(() => !!document.querySelector('#fc'));
  if (!fc) errors.push('global review shows no cards after reload');
  await go(''); await go('progress');
  const book = await page.evaluate(() => document.querySelectorAll('.book .badge').length);
  if (book < codes.length) errors.push(`progress book shows ${book} dishes`);

  await browser.close();
  if (errors.length) { console.log('\nFAILURES:\n' + errors.map(e => ' - ' + e).join('\n')); process.exit(1); }
  console.log(`\nAll checks passed for ${codes.length} language(s).`);
})().catch(e => { console.error(e); process.exit(1); });
