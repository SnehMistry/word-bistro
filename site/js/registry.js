/* Word Bistro — language registry. Each data/xx.js file calls WordBistro.addLanguage({...}). */
(function (root) {
  'use strict';
  var langs = [];
  var byCode = {};
  function addLanguage(def) {
    try {
      if (!def || !def.code || !def.units) throw new Error('Language needs code and units');
      if (byCode[def.code]) return;
      def.dir = def.dir || 'ltr';
      def.stories = def.stories || [];
      byCode[def.code] = def;
      langs.push(def);
    } catch (e) {
      if (root.console) console.warn('Word Bistro: could not add language', e);
    }
  }
  root.WordBistro = { addLanguage: addLanguage, languages: langs, get: function (c) { return byCode[c]; } };
})(this);
