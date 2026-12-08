/* Word Bistro — app (router, views, quizzes, progress). Vanilla JS, no build step. */
(function () {
  'use strict';

  var STORE_KEY = 'wordBistro.v1';
  var LANGS = window.WordBistro.languages;
  var getLang = window.WordBistro.get;
  var COURSES = ['Starter', 'Soup', 'Main Course', 'Side Dish', 'Dessert', "Chef's Special"];
  var HATS = [
    { min: 0, name: 'Kitchen Helper' }, { min: 3, name: 'Line Cook' }, { min: 7, name: 'Sous Chef' },
    { min: 14, name: 'Head Chef' }, { min: 30, name: 'Master Chef' }
  ];
  var XP = { correct: 2, review: 1, cook: 20, story: 5 };
  var main = document.getElementById('main');

  var INDEX = window.WordBistro.index;
  var meta = window.WordBistro.meta;
  var FULL_UNITS = ['greetings', 'numbers', 'food', 'travel', 'family', 'daily'];
  var TASTING_UNITS = ['essentials', 'everyday'];
  var REGIONS = [
    ['europe', 'Europe'], ['mena', 'Middle East & North Africa'], ['africa', 'Sub-Saharan Africa'], ['southasia', 'South Asia'],
    ['eastasia', 'East & Central Asia'], ['sea', 'Southeast Asia & Pacific'], ['americas', 'Americas'], ['classical', 'Classical & Constructed']
  ];
  var SCRIPT_NAMES = {
    latin: 'Latin', cyrillic: 'Cyrillic', greek: 'Greek', arabic: 'Arabic', hebrew: 'Hebrew', devanagari: 'Devanagari', bengali: 'Bengali',
    gurmukhi: 'Gurmukhi', gujarati: 'Gujarati', oriya: 'Odia', tamil: 'Tamil', telugu: 'Telugu', kannada: 'Kannada', malayalam: 'Malayalam',
    sinhala: 'Sinhala', thai: 'Thai', lao: 'Lao', khmer: 'Khmer', myanmar: 'Myanmar', tibetan: 'Tibetan', ethiopic: 'Ethiopic',
    georgian: 'Georgian', armenian: 'Armenian', hangul: 'Hangul', kana: 'Japanese', hans: 'Chinese (Simplified)', hant: 'Chinese (Traditional)',
    cherokee: 'Cherokee', cans: 'Canadian syllabics', tifinagh: 'Tifinagh'
  };
  // Noto font per script, loaded from Google Fonts only when a language using it is opened.
  var FONTS = {
    greek: 'Noto Sans', cyrillic: 'Noto Sans', arabic: 'Noto Naskh Arabic', hebrew: 'Noto Sans Hebrew', devanagari: 'Noto Sans Devanagari',
    bengali: 'Noto Sans Bengali', gurmukhi: 'Noto Sans Gurmukhi', gujarati: 'Noto Sans Gujarati', oriya: 'Noto Sans Oriya',
    tamil: 'Noto Sans Tamil', telugu: 'Noto Sans Telugu', kannada: 'Noto Sans Kannada', malayalam: 'Noto Sans Malayalam',
    sinhala: 'Noto Sans Sinhala', thai: 'Noto Sans Thai', lao: 'Noto Sans Lao', khmer: 'Noto Sans Khmer', myanmar: 'Noto Sans Myanmar',
    tibetan: 'Noto Serif Tibetan', ethiopic: 'Noto Sans Ethiopic', georgian: 'Noto Sans Georgian', armenian: 'Noto Sans Armenian',
    hangul: 'Noto Sans KR', kana: 'Noto Sans JP', hans: 'Noto Sans SC', hant: 'Noto Sans TC', cherokee: 'Noto Sans Cherokee',
    cans: 'Noto Sans Canadian Aboriginal', tifinagh: 'Noto Sans Tifinagh'
  };
  var fontsLoaded = {};
  function ensureFont(code) {
    var m = meta(code); if (!m || fontsLoaded[code]) return;
    fontsLoaded[code] = true;
    var fam = FONTS[m.script]; if (!fam) return;
    var id = 'font-' + fam.replace(/ /g, '-');
    if (!document.getElementById(id)) {
      var l = document.createElement('link');
      l.id = id; l.rel = 'stylesheet';
      l.href = 'https://fonts.googleapis.com/css2?family=' + fam.replace(/ /g, '+') + ':wght@400;700&display=swap';
      document.head.appendChild(l);
    }
    var st = document.getElementById('lang-fonts');
    if (!st) { st = document.createElement('style'); st.id = 'lang-fonts'; document.head.appendChild(st); }
    st.textContent += '[lang="' + code + '"]{font-family:"' + fam + '",var(--font-body)' + (m.script === 'arabic' ? ';font-size:1.12em;line-height:1.8' : '') + '}\n';
  }

  /* ---------------- Data preparation (runs once per language, when its file loads) ---------------- */
  function prepLang(L) {
    if (L._prepped) return L;
    L._prepped = true;
    L.items = [];
    L.byId = {};
    L.units.forEach(function (u, ui) {
      u.index = ui;
      u.items = [];
      (u.words || []).forEach(function (row, i) {
        var it = L.roman
          ? { t: row[0], r: row[1], e: row[2], xt: row[3], xr: row[4], xe: row[5] }
          : { t: row[0], r: '', e: row[1], xt: row[2], xr: '', xe: row[3] };
        it.kind = 'w'; it.id = L.code + ':' + u.id + ':w' + i; it.unit = ui;
        u.items.push(it);
      });
      (u.phrases || []).forEach(function (row, i) {
        var it = L.roman ? { t: row[0], r: row[1], e: row[2] } : { t: row[0], r: '', e: row[1] };
        it.kind = 'p'; it.id = L.code + ':' + u.id + ':p' + i; it.unit = ui;
        u.items.push(it);
      });
      u.items.forEach(function (it) { L.items.push(it); L.byId[it.id] = it; });
    });
    ensureFont(L.code);
    return L;
  }
  function itemById(id) { var L = getLang(id.split(':')[0]); return L && L.byId ? L.byId[id] : null; }

  /* ---------------- State ---------------- */
  var storageOK = true;
  function defaults() {
    return { v: 1, theme: 'light', lang: null, goal: 30, rate: 0.9, xp: 0, daily: {}, streak: 0, lastDay: null, cards: {}, units: {}, stories: {} };
  }
  function load() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      if (!raw) {
        // Migrate progress saved under the site's previous name.
        raw = localStorage.getItem('lingo' + 'Kitchen.v1');
        if (raw) { localStorage.setItem(STORE_KEY, raw); }
      }
      if (!raw) return defaults();
      return sanitize(JSON.parse(raw));
    } catch (e) { storageOK = false; return defaults(); }
  }
  function sanitize(s) {
    var d = defaults();
    if (!s || typeof s !== 'object') return d;
    Object.keys(d).forEach(function (k) { if (s[k] !== undefined && typeof s[k] === typeof d[k] || (k === 'lang' || k === 'lastDay') && s[k] !== undefined) d[k] = s[k]; });
    return d;
  }
  var state = load();
  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); storageOK = true; }
    catch (e) { storageOK = false; }
  }
  function today() { return SRS.dayNumber(); }
  function xpToday() { return state.daily[today()] || 0; }
  function currentStreak() {
    if (state.lastDay == null) return 0;
    return state.lastDay >= today() - 1 ? state.streak : 0;
  }
  function hatFor(streak) { var h = HATS[0]; HATS.forEach(function (x) { if (streak >= x.min) h = x; }); return h; }
  function addXP(n) {
    var d = today();
    state.xp += n;
    state.daily[d] = (state.daily[d] || 0) + n;
    if (state.lastDay !== d) {
      state.streak = state.lastDay === d - 1 ? state.streak + 1 : 1;
      state.lastDay = d;
    }
    // Keep 90 days of history.
    Object.keys(state.daily).forEach(function (k) { if (+k < d - 90) delete state.daily[k]; });
    save();
    updateHeader();
  }
  function unitKey(L, u) { return L.code + ':' + u.id; }
  function unitDone(L, u) { var s = state.units[unitKey(L, u)]; return !!(s && s.done); }
  function unitsDone(L) { return L.units.filter(function (u) { return unitDone(L, u); }).length; }
  // Work from saved state + the menu index, so the menu doesn't need every data file.
  function unitIdsOf(code) { var L = getLang(code); if (L) return L.units.map(function (u) { return u.id; }); var m = meta(code); return m && m.full ? FULL_UNITS : TASTING_UNITS; }
  function doneCount(code) { return unitIdsOf(code).filter(function (id) { var s = state.units[code + ':' + id]; return s && s.done; }).length; }
  function startedCodes() {
    var seen = {};
    Object.keys(state.cards).concat(Object.keys(state.units)).forEach(function (k) { seen[k.split(':')[0]] = 1; });
    if (state.lang) seen[state.lang] = 1;
    return INDEX.filter(function (m) { return seen[m.code]; }).map(function (m) { return m.code; });
  }
  function dueCodes() {
    var d = today(), seen = {};
    Object.keys(state.cards).forEach(function (id) { if (state.cards[id].due <= d) seen[id.split(':')[0]] = 1; });
    return Object.keys(seen).filter(function (c) { return meta(c); });
  }
  function dueCount(code) {
    var d = today();
    return Object.keys(state.cards).filter(function (id) { return (!code || id.indexOf(code + ':') === 0) && state.cards[id].due <= d && meta(id.split(':')[0]); }).length;
  }
  function nextUnit(L) { for (var i = 0; i < L.units.length; i++) if (!unitDone(L, L.units[i])) return L.units[i]; return null; }
  function dueItems(code) {
    var d = today();
    return Object.keys(state.cards)
      .filter(function (id) { return (!code || id.indexOf(code + ':') === 0) && state.cards[id].due <= d && itemById(id); })
      .sort(function (a, b) { return state.cards[a].due - state.cards[b].due; })
      .map(itemById);
  }
  function cardCount(code) { return Object.keys(state.cards).filter(function (id) { return !code || id.indexOf(code + ':') === 0; }).length; }
  function gradeItem(item, quality) {
    var d = today();
    var c = state.cards[item.id] || SRS.newCard(d);
    state.cards[item.id] = SRS.review(c, quality, d);
    save();
  }

  /* ---------------- Helpers ---------------- */
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function clean(s) { return String(s || '').replace(/\//g, ''); }
  function T(L, text, cls) { return '<span lang="' + L.code + '" dir="' + L.dir + '"' + (cls ? ' class="' + cls + '"' : '') + '>' + esc(clean(text)) + '</span>'; }
  function say(L, text, label) { return '<button type="button" class="say" data-say="' + esc(clean(text)) + '" data-tag="' + L.speech + '" aria-label="' + esc(label || 'Listen') + '">🔊</button>'; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function pick(a, n) { return shuffle(a).slice(0, n); }
  function firstMeaning(e) { return e.split(' / ')[0]; }
  function stripMarks(s) { return s.normalize('NFD').replace(/[̀-ͯ]/g, ''); }
  function norm(s, keepMarks) {
    s = String(s || '').toLowerCase().replace(/\//g, '');
    if (!keepMarks) s = stripMarks(s);
    return s.replace(/[¿?¡!.,;:"'«»“”‘’`´ʼʻʿʾ\-—–()…。、？！，．・「」『』।؟،]/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function normEnglish(s) {
    return norm(s.replace(/\(.*?\)/g, '')).replace(/^(to|the|a|an) /, '').replace(/\bim\b/g, 'i am').replace(/\bits\b/g, 'it is').trim();
  }
  function lev(a, b) {
    if (a === b) return 0;
    var m = a.length, n = b.length; if (!m) return n; if (!n) return m;
    var prev = [], cur = [], i, j;
    for (j = 0; j <= n; j++) prev[j] = j;
    for (i = 1; i <= m; i++) {
      cur = [i];
      for (j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
    return prev[n];
  }
  function similarity(a, b) { var m = Math.max(a.length, b.length); return m ? 1 - lev(a, b) / m : 1; }
  function tilesOf(L, text) {
    return L.noSpaces ? text.split('/').filter(Boolean) : text.replace(/\//g, '').split(' ').filter(Boolean);
  }
  var toastTimer;
  function toast(msg) {
    var t = document.querySelector('.toast');
    if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.textContent = msg; t.hidden = false;
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.hidden = true; }, 2600);
  }
  function announce(msg) { var l = document.getElementById('live'); l.textContent = ''; setTimeout(function () { l.textContent = msg; }, 30); }
  function voiceNote(L) { return '<div data-voice-note="' + L.code + '"></div>'; }
  // true = a voice exists, false = definitely none, null = unknown yet (voices still loading)
  function audioFor(tag) {
    if (!tag || !Speech.supported) return false;
    if (!Speech.voicesLoaded()) return null;
    return Speech.hasVoice(tag);
  }
  function canHear(L) { return audioFor(L.speech) !== false; }
  function refreshVoiceNotes() {
    Array.prototype.forEach.call(document.querySelectorAll('[data-voice-note]'), function (n) {
      var L = getLang(n.getAttribute('data-voice-note')) || meta(n.getAttribute('data-voice-note'));
      if (!L) return;
      var msg = '';
      if (!Speech.supported) msg = 'No voice on this device: your browser can’t read text aloud, so the speaker buttons are hidden. Everything else still works. For audio, try Chrome, Edge or Safari.';
      else if (!L.speech) msg = 'No voice on this device: there is no text-to-speech voice for ' + L.name + ', so the speaker buttons are hidden.';
      else if (audioFor(L.speech) === false) msg = 'No voice on this device for ' + L.name + ', so the speaker buttons are hidden. Tip: add a ' + L.name + ' voice in your system’s language or speech settings, or try Chrome or Edge, which include free online voices.';
      n.innerHTML = msg ? '<p class="note" role="note">🔇 ' + esc(msg) + '</p>' : '';
    });
    // Hide every speaker button whose language has no voice here.
    Array.prototype.forEach.call(document.querySelectorAll('.say[data-tag]'), function (b) {
      b.hidden = audioFor(b.getAttribute('data-tag')) === false;
    });
    var f = document.getElementById('f-audio');
    if (f && f.checked && f._refilter) f._refilter();
  }
  if (window.speechSynthesis) { try { speechSynthesis.addEventListener('voiceschanged', refreshVoiceNotes); } catch (e) {} }

  /* ---------------- Header / theme ---------------- */
  function updateHeader() {
    var s = currentStreak();
    document.getElementById('spoon-pill').innerHTML = Icons.spoon + '<span>' + state.xp + '</span><span class="sr-only"> spoons</span>';
    document.getElementById('streak-pill').innerHTML = '<span aria-hidden="true">🔥</span><span>' + s + '</span><span class="sr-only"> day streak, ' + hatFor(s).name + '</span>';
  }
  function applyTheme() {
    var evening = state.theme === 'evening';
    document.documentElement.setAttribute('data-theme', evening ? 'evening' : 'light');
    var b = document.getElementById('theme-toggle');
    b.textContent = evening ? '☀️' : '🕯️';
    b.setAttribute('aria-label', evening ? 'Switch to daytime kitchen theme' : 'Switch to evening dinner theme');
  }
  document.getElementById('theme-toggle').addEventListener('click', function () {
    state.theme = state.theme === 'evening' ? 'light' : 'evening'; save(); applyTheme();
  });
  document.getElementById('logo').innerHTML = Icons.logo;

  /* ---------------- Global events ---------------- */
  document.addEventListener('click', function (ev) {
    var b = ev.target.closest('[data-say]');
    if (b) {
      var ok = Speech.speak(b.getAttribute('data-say'), b.getAttribute('data-tag'), { rate: state.rate });
      if (!Speech.supported) toast('Sorry, this browser can’t speak aloud.');
      else if (!ok && Speech.voicesLoaded()) toast('No voice for this language on your device.');
    }
  });

  /* ---------------- Router ---------------- */
  var cleanup = null;
  // Which language data files a route needs before it can draw.
  function neededCodes(parts) {
    if ((parts[0] === 'lang' || parts[0] === 'session' || parts[0] === 'review') && parts[1]) return meta(parts[1]) ? [parts[1]] : [];
    if (parts[0] === 'review') return dueCodes();
    if (parts[0] === 'session' && state.lang && meta(state.lang)) return [state.lang];
    return [];
  }
  var loadToken = 0;
  function route() {
    if (cleanup) { try { cleanup(); } catch (e) {} cleanup = null; }
    hideGloss();
    var parts = (location.hash.replace(/^#\/?/, '') || '').split('/').filter(Boolean);
    var missing = neededCodes(parts).filter(function (c) { return !getLang(c); });
    if (missing.length) {
      var tok = ++loadToken, hash = location.hash;
      main.innerHTML = '<div class="view loading" role="status"><p class="center muted" style="margin:60px 0">🍳 Warming up the kitchen…</p></div>';
      missing.forEach(ensureFont);
      Promise.all(missing.map(function (c) { return window.WordBistro.load(c).catch(function (e) { console.warn(e.message); }); }))
        .then(function () { if (tok === loadToken && location.hash === hash) route(); });
      return;
    }
    LANGS.forEach(prepLang);
    var navKey = 'home', view;
    try {
      if (!parts.length) view = viewHome();
      else if (parts[0] === 'languages' && parts.length === 1) { navKey = 'languages'; view = viewLanguages(); }
      else if (parts[0] === 'lang' && getLang(parts[1])) {
        var L = getLang(parts[1]); navKey = 'languages';
        if (state.lang !== L.code) { state.lang = L.code; save(); }
        if (parts.length === 2) view = viewDashboard(L);
        else if (parts[2] === 'unit' && L.units[+parts[3]] && parts.length === 4) view = viewLesson(L, L.units[+parts[3]]);
        else if (parts[2] === 'script' && L.script && parts.length === 3) view = viewScript(L);
        else if (parts[2] === 'stories' && parts.length === 3) view = viewStories(L);
        else if (parts[2] === 'stories' && L.stories[+parts[3]] && parts.length === 4) view = viewStory(L, +parts[3]);
        else if (parts[2] === 'practice' && parts.length === 3) view = viewPractice(L);
      }
      else if (parts[0] === 'review' && (parts.length === 1 || getLang(parts[1]))) { navKey = 'review'; view = viewReview(parts[1] ? getLang(parts[1]) : null); }
      else if (parts[0] === 'session' && (parts.length === 1 || getLang(parts[1]))) { navKey = 'home'; view = viewSession(parts[1] ? getLang(parts[1]) : (state.lang && getLang(state.lang))); }
      else if (parts[0] === 'method' && parts.length === 1) { navKey = 'method'; view = viewMethod(); }
      else if (parts[0] === 'progress' && parts.length === 1) { navKey = 'progress'; view = viewProgress(); }
    } catch (e) { console.error(e); view = null; }
    if (!view) { navKey = ''; view = view404(); }
    document.title = view.title + ' · Word Bistro';
    main.innerHTML = '<div class="view">' + view.html + '</div>';
    Array.prototype.forEach.call(document.querySelectorAll('[data-nav]'), function (a) {
      if (a.getAttribute('data-nav') === navKey) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    if (view.mount) cleanup = view.mount(main) || null;
    refreshVoiceNotes();
    updateHeader();
    window.scrollTo(0, 0);
    var h = main.querySelector('h1');
    if (h && routedOnce) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
    routedOnce = true;
  }
  var routedOnce = false;
  window.addEventListener('hashchange', route);

  /* ---------------- Shared view pieces ---------------- */
  function badgesHTML(m) {
    return '<span class="badges">' + (m.full ? '<span class="badge-pill full">Full Menu</span>' : '<span class="badge-pill tasting">Tasting Menu</span>') +
      (m.beta ? '<span class="badge-pill beta" title="Not yet checked by a native speaker">Beta: help us check</span>' : '') + '</span>';
  }
  function dishItemHTML(m) {
    var n = m.full ? 6 : 2, done = doneCount(m.code);
    var price = done === n ? '★ cooked' : done ? done + '/' + n + ' courses' : (state.cards && Object.keys(state.cards).some(function (k) { return k.indexOf(m.code + ':') === 0; }) ? 'started' : (m.full ? '6 courses' : '2 courses'));
    var c = m.colors || ['#f2b632', '#d9452b'];
    return '<a class="dish-item" href="#/lang/' + m.code + '" data-code="' + m.code + '" style="--lc1:' + c[0] + ';--lc2:' + c[1] + '">' + Icons.dish(m.dish) +
      '<span><span class="name">' + esc(m.name) + ' <span class="native">· <span lang="' + m.code + '" dir="' + m.dir + '">' + esc(m.native) + '</span></span></span>' +
      '<span class="desc">' + esc(m.dishName) + '</span>' + badgesHTML(m) + '</span>' +
      '<span class="price">' + price + '</span></a>';
  }
  function recommended() {
    var mine = startedCodes().map(meta);
    var chef = INDEX.filter(function (m) { return m.full && mine.indexOf(m) < 0; });
    return mine.concat(chef).slice(0, 10);
  }
  function menuHTML(compact) {
    var recs = recommended();
    return '<section class="menu" aria-labelledby="menu-h">' +
      '<div class="menu-head"><p class="flourish" aria-hidden="true">✦ ✦ ✦</p><h2 id="menu-h">' + (compact ? 'Chef’s Recommendations' : 'À la carte') + '</h2>' +
      '<p class="muted small">Every dish is a language, and every course is a unit. ' + INDEX.length + ' languages on the menu.</p></div>' +
      (compact ? '<div class="dish-list">' + recs.map(dishItemHTML).join('') + '</div><p class="center" style="margin-top:14px"><a class="btn btn-primary" href="#/languages">See the full menu: all ' + INDEX.length + ' languages →</a></p>'
        : '') + '</section>';
  }
  function chalkboardHTML() {
    var L = state.lang && meta(state.lang);
    var due = dueCount();
    var goal = state.goal, xp = xpToday();
    var pct = Math.min(100, Math.round(xp / goal * 100));
    var s = currentStreak(), hat = hatFor(s);
    return '<section class="chalkboard" aria-labelledby="specials-h"><h2 id="specials-h">Today’s Specials</h2>' +
      '<div class="chalk-row">' + Icons.pot(pct) + '<span>Daily goal<br><small>' + (pct >= 100 ? 'Pot’s full, well done!' : 'Fill the pot') + '</small></span><span class="val">' + xp + ' / ' + goal + ' spoons</span></div>' +
      '<div class="chalk-row"><span aria-hidden="true" style="font-size:2rem">🃏</span><span>Reviews due</span><span class="val"><a href="#/review">' + due + ' card' + (due === 1 ? '' : 's') + '</a></span></div>' +
      '<div class="chalk-row">' + Icons.chefHat + '<span>' + esc(hat.name) + '<br><small>' + s + '-day streak</small></span><span class="val">🔥 ' + s + '</span></div>' +
      '<a class="btn btn-basil" href="' + (L ? '#/session/' + L.code : '#/languages') + '">⏱️ 5-minute daily session' + (L ? ' · ' + esc(L.name) : '') + '</a>' +
      '</section>';
  }
  function continueHref() {
    var m = state.lang && meta(state.lang);
    if (!m) return '#/languages';
    var ids = unitIdsOf(m.code);
    for (var i = 0; i < ids.length; i++) { var st = state.units[m.code + ':' + ids[i]]; if (!(st && st.done)) return '#/lang/' + m.code + '/unit/' + i; }
    return '#/session/' + m.code;
  }

  /* ---------------- Views ---------------- */
  function viewHome() {
    var L = state.lang && meta(state.lang);
    var label = L ? 'Continue cooking ' + L.name : 'Start cooking: pick a language';
    var hero = '<section class="hero"><div>' +
      '<p class="eyebrow">Bienvenue! Welcome to the bistro.</p>' +
      '<h1 class="hero-title">Cook up a new language, <em>one bite at a time.</em></h1>' +
      '<p class="muted">' + INDEX.length + ' world cuisines on one cosy menu, small daily portions, and a recipe built on research: spaced repetition, active recall, easy stories and shadowing. Free, with no sign-up.</p>' +
      '<div class="btn-row"><a class="btn btn-primary btn-big" href="' + continueHref() + '">▶ ' + esc(label) + '</a>' +
      '<a class="btn btn-ghost" href="#/method">How it works</a></div>' +
      '<div class="hero-dishes" aria-hidden="true" style="margin-top:18px">' + INDEX.filter(function (m) { return m.full; }).slice(0, 10).map(function (x) { return Icons.dish(x.dish); }).join('') + '</div>' +
      '</div>' + chalkboardHTML() + '</section>';
    return { title: 'Home', html: hero + '<div class="section">' + menuHTML(true) + '</div>' };
  }

  function viewLanguages() {
    var scripts = {};
    INDEX.forEach(function (m) { scripts[m.script] = (scripts[m.script] || 0) + 1; });
    var scriptOpts = Object.keys(scripts).sort(function (a, b) { return a === 'latin' ? -1 : b === 'latin' ? 1 : (SCRIPT_NAMES[a] || a).localeCompare(SCRIPT_NAMES[b] || b); });
    var fullN = INDEX.filter(function (m) { return m.full; }).length;
    var html = '<h1>Choose your cuisine</h1><p class="muted">' + INDEX.length + ' languages. <b>Full Menu</b> languages have six courses (greetings, numbers, food, travel, family and daily life). <b>Tasting Menu</b> languages have two (greetings and essentials, then numbers, food and everyday words). Progress is saved for each language.</p>' +
      '<div class="menu-search card">' +
      '<label for="q" class="sr-only">Search languages</label><input id="q" class="input search-input" type="search" placeholder="🔍 Search ' + INDEX.length + ' languages, e.g. Swahili, हिन्दी, Asia, Cyrillic…" autocomplete="off">' +
      '<div class="filters">' +
      '<label><span class="sr-only">Region</span><select class="select" id="f-region"><option value="">All regions</option>' + REGIONS.map(function (r) { return '<option value="' + r[0] + '">' + esc(r[1]) + '</option>'; }).join('') + '</select></label>' +
      '<label><span class="sr-only">Script</span><select class="select" id="f-script"><option value="">All scripts</option>' + scriptOpts.map(function (k) { return '<option value="' + k + '">' + esc(SCRIPT_NAMES[k] || k) + ' (' + scripts[k] + ')</option>'; }).join('') + '</select></label>' +
      '<label><span class="sr-only">Menu type</span><select class="select" id="f-level"><option value="">Full &amp; Tasting</option><option value="full">Full Menu (' + fullN + ')</option><option value="tasting">Tasting Menu (' + (INDEX.length - fullN) + ')</option></select></label>' +
      '<label class="check"><input type="checkbox" id="f-audio"> Has audio on this device</label>' +
      '</div><p class="small muted" id="menu-count" role="status" aria-live="polite"></p></div>' +
      '<section class="menu" aria-labelledby="rec-h" id="recs"><div class="menu-head"><p class="flourish" aria-hidden="true">✦ ✦ ✦</p><h2 id="rec-h">Chef’s Recommendations</h2></div>' +
      '<div class="dish-list">' + recommended().map(dishItemHTML).join('') + '</div></section>' +
      '<div id="regions">' + REGIONS.map(function (r) {
        var list = INDEX.filter(function (m) { return m.region === r[0]; });
        if (!list.length) return '';
        return '<details class="region" data-region="' + r[0] + '"><summary><span class="rname">' + esc(r[1]) + '</span> <span class="rcount">' + list.length + '</span></summary>' +
          '<div class="dish-list">' + list.map(dishItemHTML).join('') + '</div></details>';
      }).join('') + '</div><p class="muted center" id="no-results" hidden>No dishes match. Try another spelling, or clear the filters.</p>';
    function mount(root) {
      var q = root.querySelector('#q'), fr = root.querySelector('#f-region'), fs = root.querySelector('#f-script'), fl = root.querySelector('#f-level'), fa = root.querySelector('#f-audio');
      var count = root.querySelector('#menu-count');
      var hay = {};
      INDEX.forEach(function (m) { hay[m.code] = norm([m.name, m.native, m.code, m.dishName, SCRIPT_NAMES[m.script], REGIONS.filter(function (r) { return r[0] === m.region; })[0][1]].join(' ')) + ' ' + m.native.toLowerCase(); });
      function apply() {
        var term = norm(q.value), raw = q.value.trim().toLowerCase();
        var active = !!(term || raw || fr.value || fs.value || fl.value || fa.checked);
        var shown = 0;
        Array.prototype.forEach.call(root.querySelectorAll('#regions .region'), function (sec) {
          var n = 0;
          Array.prototype.forEach.call(sec.querySelectorAll('.dish-item'), function (a) {
            var m = meta(a.getAttribute('data-code'));
            var ok = (!term || hay[m.code].indexOf(term) >= 0 || (raw && hay[m.code].indexOf(raw) >= 0)) &&
              (!fr.value || m.region === fr.value) && (!fs.value || m.script === fs.value) && (!fl.value || m.level === fl.value) &&
              (!fa.checked || audioFor(m.speech) !== false);
            a.hidden = !ok; if (ok) n++;
          });
          sec.hidden = !n;
          if (active) sec.open = n > 0 && (n <= 40 || !!fr.value);
          sec.querySelector('.rcount').textContent = n;
          shown += n;
        });
        root.querySelector('#recs').hidden = active;
        root.querySelector('#no-results').hidden = shown > 0;
        count.textContent = active ? shown + ' of ' + INDEX.length + ' languages' : '';
      }
      fa._refilter = apply;
      q.addEventListener('input', apply);
      [fr, fs, fl, fa].forEach(function (el) { el.addEventListener('change', apply); });
    }
    return { title: 'Choose a language', html: html, mount: mount };
  }

  function viewDashboard(L) {
    var done = unitsDone(L), due = dueItems(L.code).length, known = cardCount(L.code);
    var nu = nextUnit(L);
    var html = '<a class="back-link" href="#/languages">← Menu</a>' +
      '<section class="lang-hero" style="--lc1:' + L.colors[0] + ';--lc2:' + L.colors[1] + '">' + Icons.dish(L.dish, L.dishName) +
      '<div><h1>' + esc(L.name) + '</h1><p>' + T(L, L.native) + ' · ' + esc(L.dishName) + '</p><p>' + done + ' of ' + L.units.length + ' courses cooked · ' + known + ' ingredients learned</p>' + badgesHTML(meta(L.code) || L) + '</div></section>' +
      (L.beta ? '<p class="note beta-note" role="note">🧪 <b>Beta: help us check.</b> This tasting menu hasn’t been checked by a native speaker yet. We used only very common words, but if you spot a mistake, please tell us on <a href="https://github.com/SnehMistry/word-bistro/issues" target="_blank" rel="noopener">GitHub</a>.</p>' : '') +
      voiceNote(L) +
      '<div class="btn-row" style="margin:16px 0"><a class="btn btn-primary btn-big" href="' + (nu ? '#/lang/' + L.code + '/unit/' + nu.index : '#/session/' + L.code) + '">▶ ' + (nu ? 'Continue: ' + esc(nu.title) : 'Daily session') + '</a></div>' +
      '<div class="quick-actions">' +
      '<a class="qa" href="#/session/' + L.code + '"><span class="qi" aria-hidden="true">⏱️</span>5-min session<span class="qs">reviews + new words</span></a>' +
      '<a class="qa" href="#/review/' + L.code + '"><span class="qi" aria-hidden="true">🃏</span>Review<span class="qs">' + due + ' due today</span></a>' +
      '<a class="qa" href="#/lang/' + L.code + '/practice"><span class="qi" aria-hidden="true">🍳</span>Practice<span class="qs">quizzes</span></a>' +
      '<a class="qa" href="#/lang/' + L.code + '/stories"><span class="qi" aria-hidden="true">📚</span>Story Corner<span class="qs">' + L.stories.length + (L.stories.length === 1 ? ' tiny story' : ' tiny stories') + '</span></a>' +
      '</div>' +
      (L.script ? '<p style="margin-top:14px"><a class="btn btn-ghost" href="#/lang/' + L.code + '/script">✍️ ' + esc(L.script.title) + '</a></p>' : '') +
      '<section class="section"><h2>The recipe card</h2><div class="recipe-card">' +
      L.units.map(function (u, i) {
        var st = state.units[unitKey(L, u)];
        var d = st && st.done;
        return '<a class="course' + (d ? ' done' : '') + '" href="#/lang/' + L.code + '/unit/' + i + '"><span class="num">' + (d ? '✓' : i + 1) + '</span>' +
          '<span><span class="ctype">' + COURSES[i % COURSES.length] + '</span><span class="ctitle">' + esc(u.title) + '</span><br><span class="small muted">' + u.items.length + ' ingredients</span></span>' +
          '<span class="cstatus">' + (d ? '<span class="stars" aria-label="' + (st.stars || 3) + ' stars">' + '★'.repeat(st.stars || 3) + '</span>' : (nu === u ? 'Up next' : 'Not cooked')) + '</span></a>';
      }).join('') + '</div></section>';
    return { title: L.name, html: html };
  }

  function ingredientHTML(L, it) {
    return '<article class="ingredient"><span class="bullet" aria-hidden="true"></span><div>' +
      '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">' + T(L, it.t, 'tgt') + say(L, it.t, 'Listen to ' + clean(it.t)) + '</div>' +
      (it.r ? '<div class="rom">' + esc(it.r) + '</div>' : '') +
      '<div class="en">' + esc(it.e) + '</div>' +
      (Speech.canListen() ? '<button type="button" class="btn btn-small btn-ghost" data-shadow="' + it.id + '" style="margin-top:6px">🎤 Shadow it</button><div class="speak-result" aria-live="polite"></div>' : '') +
      '</div>' +
      (it.xt ? '<div class="ex">' + say(L, it.xt, 'Listen to example') + '<div>' + T(L, it.xt) + (it.xr ? '<span class="exen"><i>' + esc(it.xr) + '</i></span>' : '') + '<span class="exen">' + esc(it.xe) + '</span></div></div>' : '') +
      '</article>';
  }

  function bindShadow(root, L) {
    root.addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-shadow]');
      if (!b) return;
      var it = itemById(b.getAttribute('data-shadow'));
      var out = b.nextElementSibling;
      shadow(L, it.t, b, out);
    });
  }
  function shadow(L, target, btn, out, cb) {
    btn.classList.add('mic-on'); btn.disabled = true;
    out.textContent = '🎙️ Listening… say it now!';
    Speech.listen(L.speech, function (err, alts) {
      btn.classList.remove('mic-on'); btn.disabled = false;
      if (err) {
        var m = err.message === 'not-allowed' ? 'Microphone permission was blocked. Allow it in the address bar to shadow.' : 'I didn’t catch that. Tap and try again.';
        out.textContent = m; if (cb) cb(null); return;
      }
      var t = norm(target).replace(/ /g, '');
      var best = 0, heard = alts[0];
      alts.forEach(function (a) { var s = similarity(norm(a).replace(/ /g, ''), t); if (s > best) { best = s; heard = a; } });
      var pct = Math.round(best * 100);
      out.innerHTML = (pct >= 80 ? '😋 Delicious! ' : pct >= 50 ? '👌 Nearly there! ' : '🧂 Needs more salt! ') + 'I heard “<span lang="' + L.code + '" dir="' + L.dir + '">' + esc(heard) + '</span>” · ' + pct + '% match';
      if (cb) cb(best);
    });
  }

  function viewLesson(L, u) {
    var step = 0;
    var words = u.items.filter(function (i) { return i.kind === 'w'; });
    var phrases = u.items.filter(function (i) { return i.kind === 'p'; });
    var stepNames = ['Gather ingredients', 'Mix phrases', 'Taste test'];
    var html = '<a class="back-link" href="#/lang/' + L.code + '">← ' + esc(L.name) + ' recipe card</a>' +
      '<p class="eyebrow">' + COURSES[u.index % COURSES.length] + '</p><h1>' + esc(u.title) + '</h1>' + voiceNote(L) +
      '<ol class="steps" id="steps">' + stepNames.map(function (n, i) { return '<li>Step ' + (i + 1) + '<br>' + n + '</li>'; }).join('') + '</ol>' +
      '<div id="lesson-body"></div>';
    function mount(root) {
      var body = root.querySelector('#lesson-body');
      bindShadow(body, L);
      function paintSteps() {
        Array.prototype.forEach.call(root.querySelectorAll('#steps li'), function (li, i) {
          if (i === step) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current');
          li.classList.toggle('done', i < step);
        });
      }
      function show() {
        paintSteps();
        if (step === 0) {
          body.innerHTML = '<p class="muted">Tap 🔊 to hear each ingredient, then say it out loud. Read the example too, because words stick better in context.</p>' +
            '<div class="ingredient-list">' + words.map(function (w) { return ingredientHTML(L, w); }).join('') + '</div>' +
            '<div class="btn-row" style="margin-top:18px"><button class="btn btn-primary" id="next">Next: mix the phrases →</button></div>';
        } else if (step === 1) {
          body.innerHTML = '<p class="muted"><b>Shadowing:</b> play a phrase, then repeat it straight away, copying the rhythm and melody.' + (Speech.canListen() ? ' Use 🎤 to check yourself.' : '') + '</p>' +
            '<div class="ingredient-list">' + phrases.map(function (w) { return ingredientHTML(L, w); }).join('') + '</div>' +
            '<div class="btn-row" style="margin-top:18px"><button class="btn" id="back">← Back</button><button class="btn btn-primary" id="next">Taste test →</button></div>';
        } else {
          body.innerHTML = '<p class="muted">Answer from memory. Score 6 out of 8 to cook this course!</p><div id="quiz"></div>';
          var qs = buildQuestions(L, pick(words, 6), ['mc', 'type', 'listen', 'mc', 'type', 'mc']).concat(buildQuestions(L, pick(phrases, 2), ['build', 'build']));
          runQuiz(body.querySelector('#quiz'), L, qs, {
            onDone: function (score, total) {
              var pass = score >= Math.ceil(total * 0.75);
              var qz = body.querySelector('#quiz');
              if (pass) {
                var key = unitKey(L, u), prev = state.units[key];
                var stars = score === total ? 3 : score >= total - 1 ? 2 : 1;
                var first = !(prev && prev.done);
                state.units[key] = { done: true, stars: Math.max(stars, prev && prev.stars || 0), date: today() };
                u.items.forEach(function (it) { if (!state.cards[it.id]) state.cards[it.id] = SRS.review(SRS.newCard(today()), 4, today()); });
                save();
                if (first) addXP(XP.cook);
                qz.innerHTML = '<div class="card center"><h2>Course cooked! ' + '★'.repeat(stars) + '</h2><p>You scored ' + score + '/' + total + '. These ingredients are now in your review deck.</p>' +
                  '<div class="btn-row" style="justify-content:center">' + (nextUnit(L) ? '<a class="btn btn-primary" href="#/lang/' + L.code + '/unit/' + nextUnit(L).index + '">Next course →</a>' : '') +
                  '<a class="btn" href="#/lang/' + L.code + '">Recipe card</a></div></div>';
                cookCelebration(L, u, first);
              } else {
                qz.innerHTML = '<div class="card center"><h2>🧂 Needs more salt!</h2><p>You scored ' + score + '/' + total + '. Have another look at the ingredients and try again. Practice is how dishes get perfect.</p>' +
                  '<div class="btn-row" style="justify-content:center"><button class="btn" id="restart">Back to ingredients</button><button class="btn btn-primary" id="retry">Try again</button></div></div>';
                qz.querySelector('#retry').onclick = function () { show(); };
                qz.querySelector('#restart').onclick = function () { step = 0; show(); };
              }
            }
          });
        }
        var n = body.querySelector('#next'), b = body.querySelector('#back');
        if (n) n.onclick = function () { step++; show(); window.scrollTo(0, 0); };
        if (b) b.onclick = function () { step--; show(); window.scrollTo(0, 0); };
        refreshVoiceNotes();
      }
      show();
    }
    return { title: u.title + ' · ' + L.name, html: html, mount: mount };
  }

  function cookCelebration(L, u, first) {
    var o = document.createElement('div');
    o.className = 'cook-overlay';
    o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true'); o.setAttribute('aria-labelledby', 'cook-h');
    var sparks = '';
    for (var i = 0; i < 14; i++) {
      var a = i / 14 * Math.PI * 2, r = 70 + Math.random() * 40;
      sparks += '<i style="--dx:' + Math.round(Math.cos(a) * r) + 'px;--dy:' + Math.round(Math.sin(a) * r * 0.7) + 'px;--d:' + (Math.random() * .4).toFixed(2) + 's;background:' + (i % 2 ? L.colors[0] : L.colors[1]) + '"></i>';
    }
    o.innerHTML = '<div class="cook-box"><div class="cook-stage"><div class="sizzle" aria-hidden="true">' + sparks + '</div>' + Icons.steam + Icons.dish(L.dish, L.dishName) + '</div>' +
      '<p class="eyebrow">Tssss… sizzle!</p><h2 id="cook-h">' + esc(L.dishName) + ': ' + esc(u.title) + ' cooked!</h2>' +
      '<p class="muted">' + (first ? '+' + XP.cook + ' spoons. Added to your Recipe Book.' : 'Even tastier the second time.') + '</p>' +
      '<div class="btn-row" style="justify-content:center"><button class="btn btn-primary" id="cook-close">Yum! Continue</button><a class="btn" href="#/progress" id="cook-book">Recipe Book</a></div></div>';
    document.body.appendChild(o);
    var prev = document.activeElement;
    function close() { o.remove(); document.removeEventListener('keydown', key); if (prev && prev.focus) prev.focus(); }
    function key(e) {
      if (e.key === 'Escape') close();
      if (e.key === 'Tab') { var f = o.querySelectorAll('button, a'); if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); } }
    }
    document.addEventListener('keydown', key);
    o.querySelector('#cook-close').onclick = close;
    o.querySelector('#cook-book').onclick = function () { o.remove(); document.removeEventListener('keydown', key); };
    o.querySelector('#cook-close').focus();
    announce(L.dishName + ' ' + u.title + ' cooked!');
  }

  /* ---------------- Quiz engine ---------------- */
  function buildQuestions(L, items, types) {
    return items.map(function (it, i) {
      var type = types[i % types.length];
      if (type === 'build' && tilesOf(L, it.kind === 'p' ? it.t : (it.xt || it.t)).length < 2) type = 'mc';
      if (type === 'listen' && !canHear(L)) type = 'mc';
      if (type === 'speak' && !Speech.canListen()) type = 'type';
      return { type: type, item: it };
    });
  }
  function distractors(L, it, n, field) {
    var pool = L.items.filter(function (x) { return x.kind === it.kind && x.id !== it.id && norm(x[field]) !== norm(it[field]) && norm(x.e) !== norm(it.e); });
    var seen = {}, out = [];
    shuffle(pool).forEach(function (x) { var k = norm(x[field]); if (!seen[k] && out.length < n) { seen[k] = 1; out.push(x); } });
    return out;
  }
  function checkTyped(L, it, val) {
    var v = norm(val), vs = v.replace(/ /g, '');
    if (!v) return { ok: false };
    var targets = [];
    [it.t, it.r].forEach(function (s) { if (s) s.split(' / ').forEach(function (x) { targets.push(x); }); });
    for (var i = 0; i < targets.length; i++) {
      var raw = norm(targets[i], true), plain = norm(targets[i]);
      if (norm(val, true) === raw) return { ok: true };
      if (v === plain || vs === plain.replace(/ /g, '')) return { ok: true, note: L.roman ? '' : 'Watch the accents: ' + clean(targets[i]) };
      if (plain.length >= 5 && lev(vs, plain.replace(/ /g, '')) <= 1) return { ok: true, note: 'Tiny typo: it’s ' + clean(targets[i]) };
    }
    return { ok: false };
  }

  /**
   * Run a quiz in `box`. questions: [{type, item, isNew}]. Types: intro, mc, type, listen, build, speak.
   * Every answered item feeds the SM-2 scheduler if it is already in the deck (or isNew).
   */
  function runQuiz(box, L, questions, opts) {
    opts = opts || {};
    var i = 0, score = 0, scored = 0;
    function progress() {
      var pct = Math.round(i / questions.length * 100);
      return '<div class="quiz-progress"><span class="small muted">' + (i + 1) + '/' + questions.length + '</span><div class="meter" role="progressbar" aria-valuemin="0" aria-valuemax="' + questions.length + '" aria-valuenow="' + i + '" aria-label="Quiz progress"><span style="width:' + pct + '%"></span></div><span class="small muted">' + score + ' ✓</span></div>';
    }
    function next() { i++; show(); }
    function show() {
      if (i >= questions.length) { if (opts.onDone) opts.onDone(score, scored); return; }
      var q = questions[i], it = q.item, QL = getLang(it.id.split(':')[0]) || L;
      var h = progress() + '<div class="quiz card">';
      if (q.type === 'intro') {
        h += '<p class="eyebrow">New ingredient!</p><div class="prompt"><span class="big">' + T(QL, it.t) + '</span>' + (it.r ? '<span class="rom">' + esc(it.r) + '</span>' : '') + '<p style="margin:8px 0 0"><b>' + esc(it.e) + '</b></p>' + say(QL, it.t) + '</div>' +
          (it.xt ? '<p class="center">' + T(QL, it.xt) + '<br><span class="small muted">' + esc(it.xe) + '</span></p>' : '') +
          '<div class="btn-row" style="justify-content:center"><button class="btn btn-primary" id="got">Got it, test me →</button></div>';
      } else if (q.type === 'mc') {
        var rev = q.rev != null ? q.rev : Math.random() < 0.35;
        var opt = [it].concat(distractors(QL, it, 3, rev ? 't' : 'e'));
        q._opts = shuffle(opt);
        h += '<div class="prompt"><span class="q">' + (rev ? 'Which is…' : 'What does this mean?') + '</span>' +
          (rev ? '<span class="big">' + esc(firstMeaning(it.e)) + '</span>' : '<span class="big">' + T(QL, it.t) + '</span>' + (it.r ? '<span class="rom">' + esc(it.r) + '</span>' : '') + say(QL, it.t)) + '</div>' +
          '<div class="choices">' + q._opts.map(function (o, k) { return '<button type="button" class="choice" data-k="' + k + '">' + (rev ? T(QL, o.t) + (o.r ? ' <span class="small muted">' + esc(o.r) + '</span>' : '') : esc(firstMeaning(o.e))) + '</button>'; }).join('') + '</div>';
        q._rev = rev;
      } else if (q.type === 'listen') {
        var lo = [it].concat(distractors(QL, it, 3, 't'));
        q._opts = shuffle(lo);
        h += '<div class="prompt"><span class="q">Listen and pick what you hear</span><button type="button" class="btn btn-big" id="play" data-say="' + esc(clean(it.t)) + '" data-tag="' + QL.speech + '">🔊 Play</button></div>' +
          '<div class="choices">' + q._opts.map(function (o, k) { return '<button type="button" class="choice" data-k="' + k + '">' + T(QL, o.t) + (o.r ? ' <span class="small muted">' + esc(o.r) + '</span>' : '') + '</button>'; }).join('') + '</div>';
      } else if (q.type === 'type') {
        h += '<form class="prompt" id="tform" autocomplete="off"><span class="q">Type it in ' + esc(QL.name) + '</span><span class="big">' + esc(firstMeaning(it.e)) + '</span>' +
          '<label class="sr-only" for="ans">Your answer</label><input class="answer-input" id="ans" lang="' + (QL.roman ? 'en' : QL.code) + '" autocapitalize="off" spellcheck="false" placeholder="' + (QL.roman ? 'Type in ' + esc(QL.name) + ' script or romanisation' : 'Type your answer') + '">' +
          '<div class="btn-row" style="justify-content:center;margin-top:12px"><button type="button" class="btn btn-ghost" id="idk">I don’t know</button><button class="btn btn-primary" type="submit">Check</button></div></form>';
      } else if (q.type === 'build') {
        var src = it.kind === 'p' ? { t: it.t, r: it.r, e: it.e } : { t: it.xt, r: it.xr, e: it.xe };
        q._src = src;
        q._answer = tilesOf(QL, src.t);
        var extra = distractors(QL, it, 4, 't').map(function (x) { return tilesOf(QL, x.kind === 'p' ? x.t : x.t)[0]; })
          .filter(function (w) { return w && q._answer.indexOf(w) < 0; }).slice(0, 2);
        q._tiles = shuffle(q._answer.concat(extra));
        q._picked = [];
        h += '<div class="prompt"><span class="q">Build the sentence</span><span class="big" style="font-size:1.4rem">' + esc(src.e) + '</span></div>' +
          '<div class="tray" id="tray" aria-label="Your sentence" role="group"></div><div class="tiles" id="tiles" role="group" aria-label="Word tiles">' +
          q._tiles.map(function (w, k) { return '<button type="button" class="tile" data-k="' + k + '" lang="' + QL.code + '" dir="' + QL.dir + '">' + esc(w) + '</button>'; }).join('') + '</div>' +
          '<div class="btn-row" style="justify-content:center"><button type="button" class="btn btn-ghost" id="clear">Clear</button><button type="button" class="btn btn-primary" id="check">Check</button></div>';
      } else if (q.type === 'speak') {
        h += '<div class="prompt"><span class="q">Shadow it: listen, then say it</span><span class="big">' + T(QL, it.t) + '</span>' + (it.r ? '<span class="rom">' + esc(it.r) + '</span>' : '') + '<span class="muted">' + esc(it.e) + '</span><div class="btn-row" style="justify-content:center;margin-top:10px">' + say(QL, it.t) + '<button type="button" class="btn btn-primary" id="mic">🎤 Speak</button><button type="button" class="btn btn-ghost" id="skip">Skip</button></div><div class="speak-result" id="sres" aria-live="polite"></div></div>';
      }
      h += '<div id="fb"></div></div>';
      box.innerHTML = h;
      bind(q, it, QL);
    }
    function finish(q, it, QL, ok, correctHTML, note) {
      if (q.type !== 'intro') {
        scored++;
        if (ok) { score++; addXP(XP.correct); }
        var c = state.cards[it.id];
        if (q.isNew || (c && (c.due <= today() || !ok))) gradeItem(it, ok ? 4 : 1);
      }
      var fb = box.querySelector('#fb');
      fb.innerHTML = '<div class="feedback ' + (ok ? 'good' : 'bad') + '" role="status">' + (ok ? Icons.steam : '<span class="salt" aria-hidden="true">🧂</span>') +
        '<div><span class="fb-title">' + (ok ? 'Delicious!' : 'Needs more salt!') + '</span>' +
        (note ? '<span class="small">' + esc(note) + '</span><br>' : '') +
        (!ok ? '<span>The answer: ' + correctHTML + '</span> ' : '') + '</div></div>' +
        '<div class="btn-row" style="justify-content:flex-end;margin-top:12px">' + (!ok ? say(QL, q._src ? q._src.t : it.t) : '') + '<button type="button" class="btn btn-primary" id="next">Next →</button></div>';
      if (!ok) { var qc = box.querySelector('.quiz'); qc.classList.remove('shake'); void qc.offsetWidth; qc.classList.add('shake'); }
      announce(ok ? 'Delicious! Correct.' : 'Needs more salt. The answer is ' + (q._src ? clean(q._src.t) : clean(it.t)) + ', ' + it.e);
      var nb = box.querySelector('#next'); nb.onclick = next; nb.focus();
    }
    function answerHTML(QL, it) { return T(QL, it.t) + (it.r ? ' <i>(' + esc(it.r) + ')</i>' : '') + ' = ' + esc(firstMeaning(it.e)); }
    function bind(q, it, QL) {
      if (q.type === 'intro') { var g = box.querySelector('#got'); g.onclick = next; g.focus(); Speech.speak(it.t, QL.speech, { rate: state.rate }); return; }
      if (q.type === 'mc' || q.type === 'listen') {
        var btns = box.querySelectorAll('.choice');
        Array.prototype.forEach.call(btns, function (b) {
          b.onclick = function () {
            var o = q._opts[+b.getAttribute('data-k')];
            var ok = o.id === it.id;
            Array.prototype.forEach.call(btns, function (x) { x.disabled = true; if (q._opts[+x.getAttribute('data-k')].id === it.id) x.classList.add('correct'); });
            if (!ok) b.classList.add('wrong');
            if (q.type === 'mc' && !q._rev && ok) Speech.speak(it.t, QL.speech, { rate: state.rate });
            finish(q, it, QL, ok, answerHTML(QL, it));
          };
        });
        if (q.type === 'listen') { setTimeout(function () { Speech.speak(it.t, QL.speech, { rate: state.rate }); }, 250); box.querySelector('#play').focus(); }
        else btns[0].focus();
        return;
      }
      if (q.type === 'type') {
        var f = box.querySelector('#tform'), inp = box.querySelector('#ans');
        inp.focus();
        var done = false;
        f.onsubmit = function (e) {
          e.preventDefault(); if (done || !inp.value.trim()) return;
          done = true; inp.disabled = true;
          var r = checkTyped(QL, it, inp.value);
          finish(q, it, QL, r.ok, answerHTML(QL, it), r.note);
        };
        box.querySelector('#idk').onclick = function () { if (done) return; done = true; inp.disabled = true; finish(q, it, QL, false, answerHTML(QL, it)); };
        return;
      }
      if (q.type === 'build') {
        var tray = box.querySelector('#tray'), tiles = box.querySelectorAll('#tiles .tile');
        var locked = false;
        function paint() {
          tray.innerHTML = q._picked.map(function (k, pos) { return '<button type="button" class="tile" data-pos="' + pos + '" lang="' + QL.code + '" dir="' + QL.dir + '" aria-label="Remove ' + esc(q._tiles[k]) + '">' + esc(q._tiles[k]) + '</button>'; }).join('');
          Array.prototype.forEach.call(tiles, function (t) { t.classList.toggle('used', q._picked.indexOf(+t.getAttribute('data-k')) >= 0); });
        }
        Array.prototype.forEach.call(tiles, function (t) { t.onclick = function () { if (locked) return; var k = +t.getAttribute('data-k'); if (q._picked.indexOf(k) < 0) { q._picked.push(k); paint(); } }; });
        tray.onclick = function (e) { var t = e.target.closest('[data-pos]'); if (!t || locked) return; q._picked.splice(+t.getAttribute('data-pos'), 1); paint(); };
        box.querySelector('#clear').onclick = function () { if (locked) return; q._picked = []; paint(); };
        box.querySelector('#check').onclick = function () {
          if (locked || !q._picked.length) return;
          locked = true;
          var built = q._picked.map(function (k) { return q._tiles[k]; });
          var ok = built.join(' ') === q._answer.join(' ');
          finish(q, it, QL, ok, T(QL, q._src.t) + (q._src.r ? ' <i>(' + esc(q._src.r) + ')</i>' : ''));
        };
        if (tiles[0]) tiles[0].focus();
        return;
      }
      if (q.type === 'speak') {
        var mic = box.querySelector('#mic'), out = box.querySelector('#sres');
        mic.onclick = function () {
          shadow(QL, it.t, mic, out, function (best) {
            if (best == null) return;
            mic.disabled = true; box.querySelector('#skip').disabled = true;
            finish(q, it, QL, best >= 0.6, answerHTML(QL, it));
          });
        };
        box.querySelector('#skip').onclick = function () { i++; show(); };
        mic.focus();
      }
    }
    show();
  }

  function viewPractice(L) {
    var learned = L.items.filter(function (it) { return state.cards[it.id]; });
    var modes = [
      { id: 'mixed', icon: '🍲', name: 'Chef’s mix', d: 'A bit of everything' },
      { id: 'type', icon: '⌨️', name: 'Type the answer', d: 'Strongest recall' },
      { id: 'mc', icon: '🔘', name: 'Multiple choice', d: 'Quick warm-up' },
      canHear(L) ? { id: 'listen', icon: '👂', name: 'Listen & pick', d: 'Train your ear' } : null,
      { id: 'build', icon: '🧩', name: 'Build the sentence', d: 'Word tiles' }
    ].filter(Boolean);
    if (Speech.canListen()) modes.push({ id: 'speak', icon: '🎤', name: 'Shadow & speak', d: 'Pronunciation check' });
    var html = '<a class="back-link" href="#/lang/' + L.code + '">← ' + esc(L.name) + '</a><h1>Practice kitchen</h1>' +
      '<p class="muted">Active recall: test yourself instead of re-reading. Wrong answers go back into your review deck sooner.</p>' + voiceNote(L) +
      '<p><label for="src"><b>Ingredients from:</b></label><br><select class="select" id="src">' +
      '<option value="learned">Everything I’ve learned (' + learned.length + ')</option>' +
      L.units.map(function (u, i) { return '<option value="' + i + '">' + COURSES[i] + ': ' + esc(u.title) + '</option>'; }).join('') + '</select></p>' +
      '<div class="mode-grid">' + modes.map(function (m) { return '<button type="button" class="mode" data-mode="' + m.id + '"><span class="mi" aria-hidden="true">' + m.icon + '</span><strong>' + m.name + '</strong><span>' + m.d + '</span></button>'; }).join('') + '</div>' +
      '<div id="pq" class="section"></div>';
    function mount(root) {
      var sel = root.querySelector('#src');
      if (!learned.length) sel.value = String((nextUnit(L) || L.units[0]).index);
      root.querySelector('.mode-grid').onclick = function (e) {
        var b = e.target.closest('[data-mode]'); if (!b) return;
        var mode = b.getAttribute('data-mode');
        var pool = sel.value === 'learned' ? learned : L.units[+sel.value].items;
        if (!pool.length) { toast('Cook a course first, or pick one from the list.'); return; }
        var items;
        if (mode === 'build') items = pick(pool.filter(function (x) { return x.kind === 'p' || x.xt; }), 8);
        else if (mode === 'type' || mode === 'mc' || mode === 'listen') items = pick(pool.filter(function (x) { return x.kind === 'w'; }).length ? pool.filter(function (x) { return x.kind === 'w'; }) : pool, 10);
        else items = pick(pool, 10);
        var types = mode === 'mixed' ? ['mc', 'type', 'listen', 'build', 'mc', 'type'] : [mode];
        var qs = buildQuestions(L, items, types).map(function (q) { if (mode === 'mixed' && q.item.kind === 'p' && q.type !== 'build') q.type = 'build'; return q; });
        var box = root.querySelector('#pq');
        box.scrollIntoView({ behavior: 'smooth', block: 'start' });
        runQuiz(box, L, qs, { onDone: function (s, t) {
          box.innerHTML = '<div class="card center"><h2>' + (s / t >= 0.8 ? '😋 Delicious work!' : '🧂 A little more salt next time') + '</h2><p>You got ' + s + ' of ' + t + ' right.</p><div class="btn-row" style="justify-content:center"><button class="btn btn-primary" data-mode="' + mode + '" id="again">Cook again</button><a class="btn" href="#/review/' + L.code + '">Review due cards</a></div></div>';
          box.querySelector('#again').onclick = function () { b.click(); };
        } });
      };
    }
    return { title: 'Practice · ' + L.name, html: html, mount: mount };
  }

  function viewReview(L) {
    var queue = dueItems(L && L.code);
    var total = queue.length, doneN = 0;
    var title = L ? 'Review · ' + L.name : 'Review';
    var html = (L ? '<a class="back-link" href="#/lang/' + L.code + '">← ' + esc(L.name) + '</a>' : '') +
      '<h1>Recipe card review</h1><p class="muted">Spaced repetition: try to recall the meaning <b>before</b> you flip. Then be honest, because the schedule adapts to you.</p>' +
      '<div id="rv"></div>';
    function mount(root) {
      var box = root.querySelector('#rv');
      var keyHandler = null;
      function empty() {
        var tomorrow = Object.keys(state.cards).filter(function (id) { return (!L || id.indexOf(L.code + ':') === 0) && state.cards[id].due === today() + 1; }).length;
        var anyCards = cardCount(L && L.code) > 0;
        box.innerHTML = '<div class="card center">' + Icons.steam.replace('class="steam"', 'class="steam" style="width:80px;height:60px;color:var(--ink-soft)"') +
          '<h2>' + (total ? 'Kitchen’s clean! All reviews done.' : 'Nothing due today') + '</h2>' +
          '<p class="muted">' + (anyCards ? tomorrow + ' card' + (tomorrow === 1 ? '' : 's') + ' due tomorrow. Come back then: the spacing is what makes it stick.' : 'Cook your first course and its ingredients will appear here.') + '</p>' +
          '<div class="btn-row" style="justify-content:center">' + (L ? '<a class="btn btn-primary" href="#/lang/' + L.code + '/practice">Extra practice</a>' : '<a class="btn btn-primary" href="' + continueHref() + '">Continue cooking</a>') + '<a class="btn" href="#/progress">My progress</a></div></div>';
      }
      function showCard() {
        if (!queue.length) { empty(); return; }
        var it = queue[0], QL = getLang(it.id.split(':')[0]);
        var card = state.cards[it.id], pv = SRS.preview(card, today());
        function lbl(d) { return d <= 0 ? 'today' : d === 1 ? '1 day' : d < 30 ? d + ' days' : Math.round(d / 30) + ' mo'; }
        box.innerHTML = '<div class="quiz-progress" style="max-width:520px;margin:0 auto 12px"><span class="small muted">' + doneN + ' done</span><div class="meter" aria-hidden="true"><span style="width:' + Math.round(doneN / Math.max(1, doneN + queue.length) * 100) + '%"></span></div><span class="small muted">' + queue.length + ' left</span></div>' +
          '<div class="fc-wrap"><button type="button" class="flashcard" id="fc" aria-pressed="false" aria-label="Recipe card. Press to flip">' +
          '<span class="fc-face fc-front"><span class="fc-label">' + esc(QL.name) + ' · ' + (it.kind === 'p' ? 'phrase' : 'ingredient') + '</span><span class="fc-big">' + T(QL, it.t) + '</span><span class="fc-hint">What does it mean? Tap to flip</span></span>' +
          '<span class="fc-face fc-back"><span class="fc-label">Answer</span><span class="fc-big" style="font-size:1.7rem">' + esc(it.e) + '</span>' + T(QL, it.t) + (it.r ? '<i class="muted">' + esc(it.r) + '</i>' : '') +
          (it.xt ? '<span class="small" style="margin-top:8px">' + T(QL, it.xt) + '<br><span class="muted">' + esc(it.xe) + '</span></span>' : '') + '</span></button></div>' +
          '<div class="center" style="margin-top:10px">' + say(QL, it.t) + '</div>' +
          '<div class="grade-row" id="grades" hidden>' +
          '<button class="btn g-again" data-q="1">Again<small>' + lbl(pv[1]) + '</small></button>' +
          '<button class="btn" data-q="3">Hard<small>' + lbl(pv[3]) + '</small></button>' +
          '<button class="btn btn-basil" data-q="4">Good<small>' + lbl(pv[4]) + '</small></button>' +
          '<button class="btn" data-q="5">Easy<small>' + lbl(pv[5]) + '</small></button></div>' +
          '<p class="center small muted" style="margin-top:10px">Keys: Space = flip · 1–4 = grade</p>';
        var fc = box.querySelector('#fc'), grades = box.querySelector('#grades');
        function flip() {
          var f = !fc.classList.contains('flipped');
          fc.classList.toggle('flipped', f); fc.setAttribute('aria-pressed', String(f));
          if (f) { grades.hidden = false; Speech.speak(it.t, QL.speech, { rate: state.rate }); announce(it.e); }
        }
        fc.onclick = flip;
        grades.onclick = function (e) { var b = e.target.closest('[data-q]'); if (b) grade(+b.getAttribute('data-q')); };
        function grade(q) {
          gradeItem(it, q); addXP(XP.review);
          queue.shift(); doneN++;
          if (q < 3) queue.push(it); // see it again this session
          if (q >= 4) { toast('😋 Delicious!'); } else if (q < 3) { toast('🧂 Needs more salt! It’ll come back soon.'); }
          showCard();
          var nfc = box.querySelector('#fc'); if (nfc) nfc.focus();
        }
        keyHandler = function (e) {
          if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;
          if (e.key === ' ' && e.target !== fc) { e.preventDefault(); flip(); }
          else if (!grades.hidden && '1234'.indexOf(e.key) >= 0 && e.key.length === 1) grade([1, 3, 4, 5][+e.key - 1]);
        };
      }
      function onKey(e) { if (keyHandler) keyHandler(e); }
      document.addEventListener('keydown', onKey);
      showCard();
      return function () { document.removeEventListener('keydown', onKey); };
    }
    return { title: title, html: html, mount: mount };
  }

  function viewSession(L) {
    if (!L) return { title: 'Daily session', html: '<h1>5-minute daily session</h1><p>First, pick a cuisine to cook.</p>' + menuHTML(false) };
    var due = pick(dueItems(L.code), 10);
    var fresh = L.items.filter(function (it) { return !state.cards[it.id]; }).slice(0, due.length >= 8 ? 2 : 4);
    var qs = [];
    var types = ['mc', 'type', 'listen', 'type'];
    due.forEach(function (it, k) {
      var t = it.kind === 'p' ? 'build' : types[k % types.length];
      qs.push(buildQuestions(L, [it], [t])[0]);
    });
    var newQs = [];
    fresh.forEach(function (it) {
      newQs.push({ type: 'intro', item: it });
      var q = buildQuestions(L, [it], [it.kind === 'p' ? 'build' : 'mc'])[0]; q.isNew = true; q.rev = false; newQs.push(q);
    });
    // Interleave: reviews first, then new words woven in.
    var all = [], a = qs.slice(), b = newQs.slice();
    while (a.length || b.length) { if (a.length) all.push(a.shift()); if (a.length) all.push(a.shift()); if (b.length) { all.push(b.shift()); all.push(b.shift()); } }
    var html = '<a class="back-link" href="#/lang/' + L.code + '">← ' + esc(L.name) + '</a><p class="eyebrow">About 5 minutes</p><h1>Daily session: ' + esc(L.name) + '</h1>' +
      '<p class="muted">' + due.length + ' review' + (due.length === 1 ? '' : 's') + ' + ' + fresh.length + ' new ingredient' + (fresh.length === 1 ? '' : 's') + '. Small daily portions beat one big feast.</p>' + voiceNote(L) + '<div id="sq"></div>';
    function mount(root) {
      var box = root.querySelector('#sq');
      if (!all.length) { box.innerHTML = '<div class="card center"><h2>All caught up! 🎉</h2><p>You’ve learned every ingredient and nothing is due. Try a story or extra practice.</p><div class="btn-row" style="justify-content:center"><a class="btn btn-primary" href="#/lang/' + L.code + '/stories">Story Corner</a><a class="btn" href="#/lang/' + L.code + '/practice">Practice</a></div></div>'; return; }
      runQuiz(box, L, all, { onDone: function (s, t) {
        var pct = Math.min(100, Math.round(xpToday() / state.goal * 100));
        box.innerHTML = '<div class="card center"><div style="max-width:160px;margin:0 auto;color:var(--ink)">' + Icons.pot(pct) + '</div><h2>' + (pct >= 100 ? 'Pot’s full! Daily goal reached 🎉' : 'Session done!') + '</h2><p>' + s + ' of ' + t + ' correct · ' + xpToday() + '/' + state.goal + ' spoons today · 🔥 ' + currentStreak() + '-day streak</p>' +
          '<div class="btn-row" style="justify-content:center"><a class="btn btn-primary" href="' + continueHref() + '">Keep cooking</a><a class="btn" href="#/lang/' + L.code + '/stories">Read a story</a></div></div>';
      } });
    }
    return { title: 'Daily session · ' + L.name, html: html, mount: mount };
  }

  function viewStories(L) {
    var html = '<a class="back-link" href="#/lang/' + L.code + '">← ' + esc(L.name) + '</a><h1>Story Corner</h1>' +
      '<p class="muted"><b>Comprehensible input:</b> tiny stories made only from your course ingredients. Read for meaning, tap any word you don’t know, and only peek at the translation when you need to.</p>' +
      '<div class="grid">' + L.stories.map(function (s, i) {
        var read = state.stories[L.code + ':' + i];
        return '<a class="card story-card" href="#/lang/' + L.code + '/stories/' + i + '"><span class="sn" aria-hidden="true">' + (read ? '✓' : ['🥐', '🍵', '🏡'][i % 3]) + '</span><span><b>' + T(L, s.title) + '</b><br><span class="muted small">' + esc(s.en) + ' · ' + s.lines.length + ' lines' + (read ? ' · read' : '') + '</span></span></a>';
      }).join('') + '</div>';
    return { title: 'Stories · ' + L.name, html: html };
  }

  var glossEl = null;
  function hideGloss() { if (glossEl) { glossEl.remove(); glossEl = null; } var x = document.querySelector('.w[aria-expanded="true"]'); if (x) x.setAttribute('aria-expanded', 'false'); }
  function viewStory(L, idx) {
    var s = L.stories[idx];
    var lines = s.lines.map(function (ln) {
      var toks = ln[0], rom = L.roman ? ln[1] : '', en = L.roman ? ln[2] : ln[1];
      var parts = toks.split('|');
      var plain = parts.map(function (p) { return p.split('~')[0]; });
      var out = '';
      parts.forEach(function (p, k) {
        var bits = p.split('~'), w = bits[0], g = bits[1];
        var isPunct = !g;
        var sp = (k > 0 && !L.noSpaces && !(isPunct && /^[.,!?;:。、！？،؟।…»”)]+$/.test(w)) && !/^[¿¡«“(—]+$/.test(plain[k - 1])) ? ' ' : '';
        out += sp + (isPunct ? '<span class="p">' + esc(w) + '</span>' : '<button type="button" class="w" data-g="' + esc(g) + '" aria-expanded="false" aria-label="' + esc(w) + ': ' + esc(g) + '">' + esc(w) + '</button>');
      });
      var full = plain.join(L.noSpaces ? '' : ' ');
      return '<div class="story-line"><div style="display:flex;gap:10px;align-items:flex-start">' + say(L, full, 'Listen to this line') +
        '<div style="flex:1;min-width:0"><p class="story-text" lang="' + L.code + '" dir="' + L.dir + '" style="margin:0">' + out + '</p>' +
        (rom ? '<p class="story-rom" data-rom hidden>' + esc(rom) + '</p>' : '') +
        '<p class="story-en" data-en hidden>' + esc(en) + '</p></div></div></div>';
    }).join('');
    var key = L.code + ':' + idx;
    var html = '<a class="back-link" href="#/lang/' + L.code + '/stories">← Story Corner</a><article class="story card"><p class="eyebrow">Story ' + (idx + 1) + '</p><h1>' + T(L, s.title) + '</h1><p class="muted">' + esc(s.en) + '</p>' + voiceNote(L) +
      '<div class="btn-row" style="margin:6px 0 4px">' + (L.roman ? '<button class="btn btn-small btn-ghost" id="trom" aria-pressed="false">Show romanisation</button>' : '') + '<button class="btn btn-small btn-ghost" id="ten" aria-pressed="false">Show translation</button><button class="btn btn-small btn-ghost" id="playall">▶ Play all</button></div>' +
      lines + '<div class="btn-row" style="margin-top:18px;justify-content:center"><button class="btn btn-primary" id="understood">' + (state.stories[key] ? 'Read again ✓' : 'I understood it! (+' + XP.story + ' spoons)') + '</button>' +
      (L.stories[idx + 1] ? '<a class="btn" href="#/lang/' + L.code + '/stories/' + (idx + 1) + '">Next story →</a>' : '') + '</div></article>';
    function mount(root) {
      function toggler(id, attr) {
        var b = root.querySelector(id); if (!b) return;
        b.onclick = function () {
          var on = b.getAttribute('aria-pressed') !== 'true';
          b.setAttribute('aria-pressed', String(on));
          b.textContent = (on ? 'Hide ' : 'Show ') + (attr === 'data-en' ? 'translation' : 'romanisation');
          Array.prototype.forEach.call(root.querySelectorAll('[' + attr + ']'), function (p) { p.hidden = !on; });
        };
      }
      toggler('#trom', 'data-rom'); toggler('#ten', 'data-en');
      root.querySelector('#playall').onclick = function () {
        var btns = Array.prototype.slice.call(root.querySelectorAll('.story-line .say'));
        (function playN(n) { if (n >= btns.length) return; Speech.speak(btns[n].getAttribute('data-say'), L.speech, { rate: state.rate, onend: function () { setTimeout(function () { playN(n + 1); }, 350); } }); })(0);
      };
      root.addEventListener('click', function (e) {
        var w = e.target.closest('.w');
        if (!w) { if (!e.target.closest('.gloss-pop')) hideGloss(); return; }
        var was = w.getAttribute('aria-expanded') === 'true';
        hideGloss();
        if (was) return;
        w.setAttribute('aria-expanded', 'true');
        glossEl = document.createElement('div'); glossEl.className = 'gloss-pop'; glossEl.setAttribute('role', 'tooltip');
        glossEl.textContent = w.textContent + ' = ' + w.getAttribute('data-g');
        document.body.appendChild(glossEl);
        var r = w.getBoundingClientRect(), gw = glossEl.offsetWidth;
        glossEl.style.left = Math.max(8, Math.min(window.innerWidth - gw - 8, r.left + r.width / 2 - gw / 2)) + 'px';
        glossEl.style.top = Math.max(8, r.top - glossEl.offsetHeight - 8) + 'px';
        Speech.speak(w.textContent, L.speech, { rate: state.rate });
        announce(w.getAttribute('data-g'));
      });
      root.querySelector('#understood').onclick = function () {
        if (!state.stories[key]) { state.stories[key] = today(); save(); addXP(XP.story); toast('😋 Delicious reading! +' + XP.story + ' spoons'); this.textContent = 'Read again ✓'; }
        else toast('Re-reading is great input. Enjoy!');
      };
      var onScroll = function () { hideGloss(); };
      window.addEventListener('scroll', onScroll, { passive: true });
      return function () { window.removeEventListener('scroll', onScroll); hideGloss(); };
    }
    return { title: s.en + ' · ' + L.name, html: html, mount: mount };
  }

  function viewScript(L) {
    var sc = L.script;
    var html = '<a class="back-link" href="#/lang/' + L.code + '">← ' + esc(L.name) + '</a><h1>' + esc(sc.title) + '</h1>' + voiceNote(L) +
      sc.intro.map(function (p) { return '<p>' + p + '</p>'; }).join('') +
      sc.sections.map(function (sec) {
        return '<section class="section"><h2>' + esc(sec.title) + '</h2>' + (sec.note ? '<p class="muted">' + sec.note + '</p>' : '') +
          (sec.wide ? '<div class="grid grid-2">' + sec.items.map(function (x) {
            return '<div class="card" style="display:flex;gap:12px;align-items:center"><button type="button" class="glyph" style="min-width:76px" data-say="' + esc(x[2] || x[0]) + '" data-tag="' + L.speech + '" aria-label="Listen: ' + esc(x[0]) + '"><span class="g" lang="' + L.code + '" dir="' + L.dir + '">' + esc(x[0]) + '</span></button><span>' + esc(x[1]) + '</span></div>';
          }).join('') + '</div>'
            : '<div class="script-grid">' + sec.items.map(function (x) {
              if (!x || !x[0]) return '<span class="glyph empty" aria-hidden="true"></span>';
              return '<button type="button" class="glyph" data-say="' + esc(x[2] || x[0]) + '" data-tag="' + L.speech + '" aria-label="' + esc(x[0] + ', ' + x[1]) + '"><span class="g" lang="' + L.code + '" dir="' + L.dir + '">' + esc(x[0]) + '</span><span class="r">' + esc(x[1]) + '</span></button>';
            }).join('') + '</div>') + '</section>';
      }).join('');
    return { title: sc.title, html: html };
  }

  function viewMethod() {
    var M = [
      { i: '⏰', t: 'Spaced repetition', p: 'You remember much longer when reviews are spread out over days instead of crammed. Our recipe cards use an SM-2 schedule: each card comes back just before you’d forget it, and the gaps grow as you improve.', l: [['Cepeda et al. (2006), Distributed practice: review & synthesis', 'https://digitalcommons.usf.edu/psy_facpub/1771/'], ['Kim (2022), Spacing effects in L2 vocabulary: a meta-analysis', 'https://ir.lib.uwo.ca/etd/8600/'], ['Dunlosky et al. (2013), Effective learning techniques', 'https://journals.sagepub.com/doi/10.1177/1529100612453266'], ['The SM-2 algorithm', 'https://super-memory.com/english/ol/sm2.htm']] },
      { i: '🧠', t: 'Active recall', p: 'Pulling an answer out of your memory strengthens it more than reading it again. That’s why you answer before flipping, type answers, and build sentences from tiles.', l: [['Roediger & Karpicke (2006), Test-enhanced learning', 'https://psychology.ecu.edu/wp-content/pv-uploads/sites/216/2019/03/Roediger-Karpicke-2006.pdf'], ['Washington University summary', 'https://source.washu.edu/?p=55770']] },
      { i: '🥇', t: 'Most common words first', p: 'A small set of very frequent words covers a big share of everyday language. In English, about 2,000 word families cover roughly 80% of text. Our six courses start with the everyday essentials.', l: [['Nation & Waring (1997), Vocabulary size, text coverage and word lists', 'https://lextutor.ca/research/nation_waring_97.html'], ['Nation (2006), How large a vocabulary is needed?', 'https://www.wgtn.ac.nz/__data/assets/pdf_file/0018/1626120/2006-How-large-a-vocab.pdf']] },
      { i: '📖', t: 'Comprehensible input', p: 'You acquire language by understanding messages that are just within reach. The Story Corner has tiny stories made only from course words, with tap-a-word help. We combine input with recall practice, because the research supports both.', l: [['Krashen (2018), on comprehensible input', 'https://sdkrashen.com/content/llt_15_01.01.2018.pdf'], ['Cambridge, on extensive reading research', 'https://www.cambridge.org/elt/readers/prowse1.htm']] },
      { i: '🗣️', t: 'Listening & shadowing', p: 'Shadowing means hearing a native-like model and repeating it straight away. Studies link it to clearer, more fluent speech, especially rhythm and intonation. Every word has 🔊 audio, and in Chrome or Edge the 🎤 button checks your attempt.', l: [['Oxford systematic review of shadowing and pronunciation (2024)', 'https://ora.ox.ac.uk/objects/uuid:3104cae1-3a6b-400a-b173-de44384238d2'], ['Shao & Saito (2022), TESOL Quarterly', 'https://discovery.ucl.ac.uk/10143786/1/TESOL%20Quarterly%20-%202022.pdf']] },
      { i: '🍲', t: 'Small daily portions', p: 'Spacing only works if you come back. A daily goal you can fill in 5 minutes, a streak, and chef’s hat levels make that easy. Little and often beats one giant feast.', l: [] }
    ];
    var html = '<p class="eyebrow">The secret recipe</p><h1>Our Method</h1><p class="muted">We follow the evidence on how people really learn languages, not the latest trend. Here are the six ingredients, in plain words, with sources so you can check them.</p>' +
      '<div class="method-list">' + M.map(function (m) {
        return '<article class="card method-item"><span class="mi" aria-hidden="true">' + m.i + '</span><div><h2 style="font-size:1.3rem">' + m.t + '</h2><p>' + m.p + '</p>' +
          (m.l.length ? '<ul>' + m.l.map(function (x) { return '<li><a href="' + x[1] + '" target="_blank" rel="noopener">' + esc(x[0]) + '</a></li>'; }).join('') + '</ul>' : '') + '</div></article>';
      }).join('') + '</div>' +
      '<section class="section card"><h2>A good day in the kitchen</h2><ol><li>Press <b>5-minute daily session</b> to do your due reviews plus a few new words.</li><li>When you have more time, cook the next <b>course</b>: listen, shadow, then take the taste test.</li><li>Finish with a <b>tiny story</b> for easy, enjoyable input.</li></ol></section>';
    return { title: 'Our Method', html: html };
  }

  function viewProgress() {
    var d = today(), s = currentStreak(), hat = hatFor(s);
    var learned = Object.keys(state.cards).length;
    var mastered = Object.keys(state.cards).filter(function (k) { return state.cards[k].int >= 21; }).length;
    var week = [], max = state.goal;
    for (var k = 6; k >= 0; k--) { var v = state.daily[d - k] || 0; week.push({ v: v, d: d - k }); if (v > max) max = v; }
    var started = startedCodes();
    var book = (started.length ? started : INDEX.filter(function (m) { return m.full; }).map(function (m) { return m.code; })).map(meta);
    var dayName = function (n) { return new Date(n * 86400000 + new Date().getTimezoneOffset() * 60000 + 43200000).toLocaleDateString(undefined, { weekday: 'short' }); };
    var html = '<h1>My Recipe Book</h1>' + (!storageOK ? '<p class="note">⚠️ This browser is blocking storage (private mode?), so progress won’t be saved after you close the tab. Use Export to keep a copy.</p>' : '') +
      '<div class="stat-grid"><div class="card stat"><span class="sv">' + state.xp + '</span><span class="sl">spoons (XP)</span></div><div class="card stat"><span class="sv">🔥 ' + s + '</span><span class="sl">day streak</span></div><div class="card stat"><span class="sv">' + learned + '</span><span class="sl">ingredients learned</span></div><div class="card stat"><span class="sv">' + mastered + '</span><span class="sl">mastered (21+ days)</span></div></div>' +
      '<section class="section card"><h2>Chef’s hat: ' + esc(hat.name) + '</h2><ol class="hat-ladder">' + HATS.map(function (h) { return '<li class="' + (h === hat ? 'on' : '') + '"' + (h === hat ? ' aria-current="step"' : '') + '>' + esc(h.name) + ' <span class="small">(' + h.min + '+ days)</span></li>'; }).join('') + '</ol>' +
      '<h3 style="margin-top:18px">Last 7 days</h3><div class="week" role="img" aria-label="Spoons earned in the last 7 days: ' + week.map(function (w) { return w.v; }).join(', ') + '">' + week.map(function (w) { return '<div class="bar" style="height:' + Math.max(3, Math.round(w.v / max * 100)) + '%" title="' + w.v + ' spoons"></div>'; }).join('') + '</div>' +
      '<div class="week-labels" aria-hidden="true">' + week.map(function (w) { return '<span>' + dayName(w.d) + '</span>'; }).join('') + '</div></section>' +
      '<section class="section"><h2>Dishes collected</h2><p class="muted">Cook a course to light up a cuisine’s dish. Every course you finish adds a ★.' + (started.length ? '' : ' Start any language from the <a href="#/languages">menu</a> and its dish will appear here.') + '</p><div class="book">' +
      book.map(function (m) {
        var n = doneCount(m.code), total = unitIdsOf(m.code).length;
        return '<a class="badge' + (n ? '' : ' locked') + '" href="#/lang/' + m.code + '" style="text-decoration:none;color:inherit">' + Icons.dish(m.dish) + '<span class="bname">' + esc(m.dishName) + '</span><span class="bsub">' + esc(m.name) + '</span><br><span class="stars" aria-label="' + n + ' of ' + total + ' courses">' + '★'.repeat(n) + '<span style="opacity:.3">' + '★'.repeat(total - n) + '</span></span></a>';
      }).join('') + '</div></section>' +
      '<section class="section card"><h2>Kitchen settings</h2>' +
      '<p><label for="goal"><b>Daily goal</b></label><br><select class="select" id="goal">' + [10, 20, 30, 50, 80].map(function (g) { return '<option value="' + g + '"' + (g === state.goal ? ' selected' : '') + '>' + g + ' spoons/day' + (g === 30 ? ' (about 5–10 min)' : '') + '</option>'; }).join('') + '</select></p>' +
      '<p><label for="rate"><b>Voice speed</b></label><br><select class="select" id="rate">' + [[0.7, 'Slow'], [0.9, 'Relaxed'], [1, 'Natural']].map(function (r) { return '<option value="' + r[0] + '"' + (r[0] === state.rate ? ' selected' : '') + '>' + r[1] + '</option>'; }).join('') + '</select></p>' +
      '<h3>Back up your progress</h3><p class="muted small">Progress is stored only in this browser. Export a file to keep it safe or move it to another device.</p>' +
      '<div class="btn-row"><button class="btn" id="export">⬇️ Export progress</button><label class="btn" for="import" tabindex="0" id="import-label">⬆️ Import progress</label><input type="file" id="import" accept="application/json,.json" class="sr-only"><button class="btn btn-ghost" id="reset">Reset everything</button></div>' +
      '</section>';
    function mount(root) {
      root.querySelector('#goal').onchange = function () { state.goal = +this.value; save(); toast('Daily goal set to ' + state.goal + ' spoons'); };
      root.querySelector('#rate').onchange = function () { state.rate = +this.value; save(); Speech.setRate(state.rate); };
      root.querySelector('#export').onclick = function () {
        var blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
        var a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'word-bistro-progress-' + new Date().toISOString().slice(0, 10) + '.json';
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
        toast('Progress exported 📦');
      };
      var lbl = root.querySelector('#import-label');
      lbl.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); root.querySelector('#import').click(); } };
      root.querySelector('#import').onchange = function () {
        var f = this.files && this.files[0]; if (!f) return;
        var r = new FileReader();
        r.onload = function () {
          try {
            var data = JSON.parse(r.result);
            if (!data || data.v !== 1 || typeof data.cards !== 'object') throw new Error('bad');
            if (!confirm('Replace your current progress with this file?')) return;
            state = sanitize(data); save(); applyTheme(); toast('Progress imported! 🎉'); route();
          } catch (e) { toast('That file doesn’t look like a Word Bistro backup.'); }
        };
        r.readAsText(f);
      };
      root.querySelector('#reset').onclick = function () {
        if (!confirm('Really reset ALL progress? This cannot be undone (export first if unsure).')) return;
        var theme = state.theme; state = defaults(); state.theme = theme; save(); toast('Fresh kitchen!'); route();
      };
    }
    return { title: 'My Progress', html: html, mount: mount };
  }

  function view404() {
    return { title: 'Page not found', html: '<div class="not-found">' + Icons.dish('pizza') + '<p class="eyebrow">Oops, we dropped that plate!</p><h1>404: this dish isn’t on the menu</h1><p class="muted">The page you ordered has gone back to the kitchen. Let’s get you something tasty.</p><div class="btn-row" style="justify-content:center"><a class="btn btn-primary" href="#/">Back to the menu</a><a class="btn" href="#/languages">Choose a language</a></div></div>' };
  }

  /* ---------------- Start ---------------- */
  Speech.setRate(state.rate);
  applyTheme();
  route();

  // Expose a tiny API for testing/debugging.
  window.LK = { state: function () { return state; }, route: route, checkTyped: checkTyped, norm: norm };
})();
