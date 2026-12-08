/* Word Bistro — language registry.
   data/index.js calls WordBistro.setIndex([...]) with a small menu entry per language.
   Each data/xx.js file calls WordBistro.addLanguage({...}) and is loaded only when needed (WordBistro.load). */
(function (root) {
  'use strict';
  var langs = [];
  var byCode = {};
  var index = [];
  var metaBy = {};
  var pending = {};

  function kitColors(kit) {
    var p = String(kit || '').split(':');
    return p.length >= 3 ? [p[1], p[2]] : null;
  }

  function setIndex(arr) {
    index.length = 0;
    (arr || []).forEach(function (m) {
      var e = {
        code: m.c, name: m.n, native: m.nn, region: m.r, script: m.s, speakers: m.sp, speech: m.t,
        full: m.f.indexOf('F') >= 0, beta: m.f.indexOf('B') >= 0,
        dir: m.f.indexOf('R') >= 0 ? 'rtl' : 'ltr', noSpaces: m.f.indexOf('N') >= 0,
        dishName: m.d, dish: m.k
      };
      e.level = e.full ? 'full' : 'tasting';
      e.colors = kitColors(m.k);
      index.push(e);
      metaBy[e.code] = e;
    });
  }

  function addLanguage(def) {
    try {
      if (!def || !def.code || !def.units) throw new Error('Language needs code and units');
      if (byCode[def.code]) return;
      var m = metaBy[def.code] || {};
      def.dir = def.dir || m.dir || 'ltr';
      def.stories = def.stories || [];
      def.level = def.level || m.level || 'full';
      def.region = m.region; def.scriptName = m.script; def.beta = !!m.beta;
      if (!def.dish) def.dish = m.dish;
      if (!def.dishName) def.dishName = m.dishName;
      if (!def.colors) def.colors = m.colors || ['#f2b632', '#d9452b'];
      if (!def.blurb) def.blurb = 'A tasting menu of ' + (def.dishName || 'local dishes') + '.';
      if (!def.speech) def.speech = m.speech;
      if (m.name) def.name = m.name; // the menu index name wins, so menu and pages always match
      byCode[def.code] = def;
      langs.push(def);
    } catch (e) {
      if (root.console) console.warn('Word Bistro: could not add language', e);
    }
  }

  /** Load a language's data file on demand. Resolves with the language, rejects if missing. */
  function load(code) {
    if (byCode[code]) return Promise.resolve(byCode[code]);
    if (!metaBy[code]) return Promise.reject(new Error('Unknown language: ' + code));
    if (pending[code]) return pending[code];
    pending[code] = new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = 'data/' + code + '.js';
      s.async = true;
      s.onload = function () { byCode[code] ? resolve(byCode[code]) : reject(new Error('No data in ' + code)); };
      s.onerror = function () { delete pending[code]; s.remove(); reject(new Error('Could not load ' + code)); };
      document.head.appendChild(s);
    });
    return pending[code];
  }

  root.WordBistro = {
    addLanguage: addLanguage, setIndex: setIndex, load: load,
    languages: langs, index: index,
    get: function (c) { return byCode[c]; },
    meta: function (c) { return metaBy[c]; }
  };
})(this);
