/* Word Bistro — free browser speech: speechSynthesis (listen) + SpeechRecognition (speak). */
(function (root) {
  'use strict';
  var synth = root.speechSynthesis || null;
  var voices = [];
  function loadVoices() { try { voices = synth ? synth.getVoices() : []; } catch (e) { voices = []; } }
  var settled = false; // true once voices arrived, or after a short wait with none (some browsers never fire voiceschanged)
  function onVoices() { loadVoices(); if (voices.length) settled = true; }
  if (synth) {
    loadVoices();
    try { synth.addEventListener('voiceschanged', onVoices); } catch (e) { synth.onvoiceschanged = onVoices; }
    setTimeout(function () {
      loadVoices(); settled = true;
      try { synth.dispatchEvent(new Event('voiceschanged')); } catch (e) {}
    }, 1500);
  }

  /** Best voice for a BCP-47 tag like "es-ES": exact match, then same language. */
  function pickVoice(tag) {
    if (!voices.length) loadVoices();
    if (!tag) return null;
    var t = tag.toLowerCase().replace('_', '-');
    var base = t.split('-')[0];
    var norm = function (v) { return (v.lang || '').toLowerCase().replace('_', '-'); };
    var exact = voices.filter(function (v) { return norm(v) === t; });
    var same = voices.filter(function (v) { return norm(v).split('-')[0] === base; });
    var list = exact.length ? exact : same;
    if (!list.length) return null;
    // Prefer natural / Google / Microsoft online voices, which usually sound best.
    list.sort(function (a, b) { return score(b) - score(a); });
    return list[0];
    function score(v) { var n = (v.name || '').toLowerCase(); return (/natural|neural|online/.test(n) ? 3 : 0) + (/google/.test(n) ? 2 : 0) + (v.localService ? 0 : 1); }
  }

  function hasVoice(tag) { return !!pickVoice(tag); }

  var rate = 0.9;
  function speak(text, tag, opts) {
    opts = opts || {};
    if (!synth || !text) return false;
    try {
      synth.cancel();
      var u = new SpeechSynthesisUtterance(String(text).replace(/\//g, ''));
      var v = pickVoice(tag);
      u.lang = v ? v.lang : tag;
      if (v) u.voice = v;
      u.rate = opts.rate || rate;
      if (opts.onend) u.onend = opts.onend;
      synth.speak(u);
      return !!v;
    } catch (e) { return false; }
  }

  var Rec = root.SpeechRecognition || root.webkitSpeechRecognition || null;
  function canListen() { return !!Rec; }

  /** Listen once. cb(err, transcripts[]) */
  function listen(tag, cb) {
    if (!Rec) { cb(new Error('unsupported')); return null; }
    var r;
    try {
      r = new Rec();
      r.lang = tag;
      r.interimResults = false;
      r.maxAlternatives = 5;
      var done = false;
      r.onresult = function (ev) {
        done = true;
        var alts = [];
        var res = ev.results[0];
        for (var i = 0; i < res.length; i++) alts.push(res[i].transcript);
        cb(null, alts);
      };
      r.onerror = function (ev) { if (!done) { done = true; cb(new Error(ev.error || 'error')); } };
      r.onend = function () { if (!done) { done = true; cb(new Error('no-speech')); } };
      r.start();
    } catch (e) { cb(e); }
    return r;
  }

  root.Speech = {
    supported: !!synth, speak: speak, hasVoice: hasVoice, pickVoice: pickVoice,
    canListen: canListen, listen: listen,
    setRate: function (r) { rate = r; }, voicesLoaded: function () { if (!voices.length) loadVoices(); return voices.length > 0 || settled; }
  };
})(this);
