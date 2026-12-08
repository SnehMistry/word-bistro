/* Word Bistro — hand-drawn SVG dish icons and kitchen art (all original). */
(function (root) {
  'use strict';
  var plate = function (fill) {
    return '<ellipse cx="50" cy="62" rx="44" ry="26" fill="' + (fill || '#fffaf0') + '" stroke="#5a3a26" stroke-width="2.5"/>' +
      '<ellipse cx="50" cy="60" rx="32" ry="17" fill="none" stroke="#e8d9bd" stroke-width="2"/>';
  };
  var D = {
    paella:
      '<ellipse cx="50" cy="60" rx="44" ry="26" fill="#3a3a3a" stroke="#222" stroke-width="2"/>' +
      '<rect x="2" y="54" width="10" height="6" rx="3" fill="#3a3a3a"/><rect x="88" y="54" width="10" height="6" rx="3" fill="#3a3a3a"/>' +
      '<ellipse cx="50" cy="57" rx="38" ry="21" fill="#f2b632"/>' +
      '<g fill="#fff3c4" opacity=".8"><circle cx="30" cy="55" r="2"/><circle cx="62" cy="50" r="2"/><circle cx="45" cy="66" r="2"/><circle cx="70" cy="63" r="2"/><circle cx="38" cy="48" r="2"/></g>' +
      '<path d="M28 60 q6 -10 14 -2" stroke="#e4572e" stroke-width="5" fill="none" stroke-linecap="round"/>' +
      '<path d="M58 68 q6 -10 14 -2" stroke="#e4572e" stroke-width="5" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="60" cy="52" rx="7" ry="4" fill="#2d2a3a" transform="rotate(-20 60 52)"/>' +
      '<ellipse cx="38" cy="68" rx="7" ry="4" fill="#2d2a3a" transform="rotate(15 38 68)"/>' +
      '<g fill="#4e8a3e"><circle cx="48" cy="54" r="2.5"/><circle cx="72" cy="56" r="2.5"/><circle cx="32" cy="62" r="2.5"/><circle cx="55" cy="63" r="2.5"/></g>' +
      '<path d="M44 44 l8 -4 l2 6 z" fill="#ffe46b" stroke="#c9a227"/>',
    croissant:
      plate() +
      '<path d="M16 58 Q20 34 50 30 Q80 34 84 58 Q72 50 62 56 Q50 48 38 56 Q28 50 16 58 Z" fill="#e0a24a" stroke="#8a5a2b" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M38 56 Q40 40 50 32 M62 56 Q60 40 50 32 M28 52 Q30 40 40 34 M72 52 Q70 40 60 34" stroke="#a8682d" stroke-width="2" fill="none"/>' +
      '<path d="M30 40 q10 -6 20 -6" stroke="#f6d08a" stroke-width="3" fill="none" stroke-linecap="round"/>',
    pretzel:
      plate() +
      '<path d="M50 70 C20 70 18 30 38 28 C52 26 56 48 50 56 C44 48 48 26 62 28 C82 30 80 70 50 70 Z M36 66 L64 44 M64 66 L36 44" fill="none" stroke="#9b5a24" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M50 70 C20 70 18 30 38 28 C52 26 56 48 50 56 C44 48 48 26 62 28 C82 30 80 70 50 70 Z M36 66 L64 44 M64 66 L36 44" fill="none" stroke="#c27a3a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<g fill="#fff"><circle cx="32" cy="40" r="1.6"/><circle cx="66" cy="36" r="1.6"/><circle cx="72" cy="56" r="1.6"/><circle cx="28" cy="58" r="1.6"/><circle cx="50" cy="66" r="1.6"/></g>',
    pizza:
      '<circle cx="50" cy="52" r="42" fill="#d99a4e" stroke="#8a5a2b" stroke-width="2.5"/>' +
      '<circle cx="50" cy="52" r="35" fill="#d9452b"/>' +
      '<g fill="#fff6d8"><ellipse cx="38" cy="40" rx="9" ry="7"/><ellipse cx="64" cy="44" rx="8" ry="7"/><ellipse cx="46" cy="66" rx="9" ry="7"/><ellipse cx="68" cy="66" rx="6" ry="5"/><ellipse cx="30" cy="58" rx="5" ry="4"/></g>' +
      '<g fill="#4e8a3e"><path d="M38 40 q6 -8 10 0 q-6 6 -10 0z"/><path d="M62 62 q6 -8 10 0 q-6 6 -10 0z"/><path d="M48 50 q5 -7 9 0 q-5 5 -9 0z"/></g>' +
      '<path d="M50 52 L50 17 M50 52 L80 70 M50 52 L20 70" stroke="#b8361f" stroke-width="1.5" opacity=".6"/>',
    nata:
      plate() +
      '<path d="M24 54 L30 70 Q50 78 70 70 L76 54 Z" fill="#e3a857" stroke="#8a5a2b" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M30 58 l2 10 M40 60 l1 12 M50 61 v12 M60 60 l-1 12 M70 58 l-2 10" stroke="#b67a35" stroke-width="2"/>' +
      '<ellipse cx="50" cy="54" rx="26" ry="11" fill="#f7d774" stroke="#8a5a2b" stroke-width="2.5"/>' +
      '<g fill="#5a3a26" opacity=".85"><ellipse cx="42" cy="52" rx="5" ry="3"/><ellipse cx="57" cy="55" rx="4" ry="2.5"/><ellipse cx="50" cy="50" rx="2.5" ry="1.6"/></g>' +
      '<g fill="#c58b2c" opacity=".7"><circle cx="64" cy="52" r="2"/><circle cx="36" cy="57" r="1.6"/></g>',
    sushi:
      '<rect x="8" y="58" width="84" height="16" rx="5" fill="#8a5a2b" stroke="#5a3a26" stroke-width="2"/>' +
      '<rect x="16" y="74" width="8" height="6" fill="#5a3a26"/><rect x="76" y="74" width="8" height="6" fill="#5a3a26"/>' +
      '<rect x="14" y="40" width="30" height="18" rx="7" fill="#fffdf5" stroke="#5a3a26" stroke-width="2"/>' +
      '<path d="M12 42 Q28 28 46 40 Q30 46 12 42Z" fill="#f2845c" stroke="#c4532f" stroke-width="1.5"/>' +
      '<path d="M18 38 l6 4 M26 35 l6 5 M34 35 l6 5" stroke="#fff" stroke-width="1.5" opacity=".8"/>' +
      '<circle cx="68" cy="47" r="14" fill="#1f2a2a" stroke="#0e1414" stroke-width="2"/>' +
      '<circle cx="68" cy="47" r="10" fill="#fffdf5"/>' +
      '<circle cx="68" cy="47" r="5" fill="#e4572e"/><circle cx="66" cy="45" r="1.6" fill="#4e8a3e"/>',
    bibimbap:
      '<path d="M10 46 Q12 84 50 86 Q88 84 90 46 Z" fill="#3b3b3b" stroke="#1f1f1f" stroke-width="2.5"/>' +
      '<ellipse cx="50" cy="46" rx="40" ry="16" fill="#fffdf5" stroke="#1f1f1f" stroke-width="2.5"/>' +
      '<path d="M50 46 L20 42 A40 16 0 0 1 36 32 Z" fill="#e4572e"/>' +
      '<path d="M50 46 L36 32 A40 16 0 0 1 64 31 Z" fill="#4e8a3e"/>' +
      '<path d="M50 46 L64 31 A40 16 0 0 1 82 40 Z" fill="#f2b632"/>' +
      '<path d="M50 46 L82 40 A40 16 0 0 1 72 59 Z" fill="#8a5a2b"/>' +
      '<path d="M50 46 L72 59 A40 16 0 0 1 30 59 Z" fill="#9fd36a"/>' +
      '<ellipse cx="50" cy="45" rx="12" ry="7" fill="#fff"/><circle cx="50" cy="45" r="4.5" fill="#f5a623"/>',
    dumplings:
      '<ellipse cx="50" cy="66" rx="44" ry="20" fill="#c99a5b" stroke="#7a5230" stroke-width="2.5"/>' +
      '<ellipse cx="50" cy="62" rx="38" ry="15" fill="#e7c48c"/>' +
      '<path d="M7 66 h86" stroke="#7a5230" stroke-width="1.5" opacity=".5"/>' +
      '<g stroke="#b9a58a" stroke-width="2" fill="#fbf4e6">' +
      '<path d="M18 62 Q20 40 34 40 Q48 40 50 62 Q34 68 18 62Z"/>' +
      '<path d="M50 62 Q52 38 66 38 Q80 38 82 62 Q66 68 50 62Z"/>' +
      '<path d="M34 58 Q36 34 50 32 Q64 34 66 58 Q50 64 34 58Z"/></g>' +
      '<path d="M44 36 q3 4 6 0 q3 4 6 0" stroke="#b9a58a" stroke-width="1.6" fill="none"/>',
    thali:
      '<circle cx="50" cy="52" r="44" fill="#d8dde2" stroke="#7c858d" stroke-width="2.5"/>' +
      '<circle cx="50" cy="52" r="38" fill="#eef1f3"/>' +
      '<circle cx="30" cy="34" r="10" fill="#f2b632" stroke="#9aa3aa" stroke-width="2"/>' +
      '<circle cx="54" cy="26" r="10" fill="#d9452b" stroke="#9aa3aa" stroke-width="2"/>' +
      '<circle cx="74" cy="40" r="10" fill="#4e8a3e" stroke="#9aa3aa" stroke-width="2"/>' +
      '<circle cx="72" cy="66" r="9" fill="#fffaf0" stroke="#9aa3aa" stroke-width="2"/>' +
      '<ellipse cx="38" cy="64" rx="18" ry="12" fill="#fffdf5"/>' +
      '<g fill="#f0e6d0" stroke="#c9b48c"><circle cx="34" cy="62" r="2"/><circle cx="42" cy="66" r="2"/><circle cx="38" cy="58" r="2"/></g>' +
      '<circle cx="50" cy="80" r="8" fill="#e0a24a" stroke="#a8682d" stroke-width="1.5"/>',
    mezze:
      plate() +
      '<circle cx="34" cy="52" r="15" fill="#e9cf9a" stroke="#b99252" stroke-width="2"/>' +
      '<path d="M26 52 q8 -8 16 0" stroke="#c4a160" stroke-width="2" fill="none"/>' +
      '<circle cx="34" cy="52" r="3" fill="#d9452b"/><circle cx="31" cy="48" r="1.5" fill="#4e8a3e"/>' +
      '<g fill="#8a5a2b" stroke="#5a3a26"><circle cx="64" cy="48" r="6"/><circle cx="74" cy="56" r="6"/><circle cx="62" cy="60" r="6"/></g>' +
      '<g fill="#6b7a2b"><ellipse cx="48" cy="70" rx="4" ry="3"/><ellipse cx="56" cy="72" rx="4" ry="3"/></g>' +
      '<path d="M70 36 l14 8 l-12 6z" fill="#f2d39a" stroke="#c4a160" stroke-width="1.5"/>'
  };

  /* ---- Reusable dish kit: "<base>:<c1>:<c2>:<c3>" → a dish drawn from simple parts. ---- */
  var S = 'stroke="#5a3a26" stroke-width="2.5" stroke-linejoin="round"';
  var bowl = function (c) { return '<path d="M12 50 Q14 84 50 84 Q86 84 88 50 Z" fill="' + c + '" ' + S + '/>'; };
  var bowlTop = function (c) { return '<ellipse cx="50" cy="50" rx="38" ry="12" fill="' + c + '" ' + S + '/>'; };
  var dots = function (c, pts, r) { return '<g fill="' + c + '">' + pts.map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (r || 2.5) + '"/>'; }).join('') + '</g>'; };
  var leaf = function (c, x, y, rot) { return '<path d="M' + x + ' ' + y + ' q6 -8 12 0 q-6 6 -12 0z" fill="' + c + '" transform="rotate(' + (rot || 0) + ' ' + x + ' ' + y + ')"/>'; };
  var KIT = {
    bowl: function (a, b, c) { return bowl('#f6eedd') + bowlTop(a) + dots(b, [[36, 48], [56, 46], [64, 52], [44, 53]], 4) + leaf(c, 46, 44, -10) + leaf(c, 60, 50, 20); },
    noodles: function (a, b, c) { return bowl('#c0392b') + bowlTop(a) + '<path d="M22 50 q8 -6 14 0 t14 0 t14 0 t14 0 M28 54 q8 -6 14 0 t14 0 t14 0" stroke="#e9cf9a" stroke-width="3" fill="none"/>' + dots(b, [[40, 46], [60, 47]], 5) + leaf(c, 48, 42, 0) + '<path d="M70 20 L48 52 M78 22 L56 52" stroke="#8a5a2b" stroke-width="3" stroke-linecap="round"/>'; },
    rice: function (a, b, c) { return plate() + '<path d="M22 60 Q24 34 50 32 Q76 34 78 60 Q50 70 22 60 Z" fill="' + a + '" ' + S + '/>' + dots('#fff8e6', [[34, 48], [44, 42], [58, 44], [66, 52], [40, 56], [54, 54]], 1.8) + dots(b, [[38, 50], [62, 48], [50, 58]], 4) + leaf(c, 46, 40, -15) + leaf(c, 62, 56, 15); },
    flatbread: function (a, b, c) { return plate() + '<ellipse cx="50" cy="58" rx="38" ry="20" fill="' + a + '" ' + S + '/>' + dots('#8a5a2b', [[30, 54], [44, 66], [64, 52], [70, 64], [52, 50]], 1.6) + '<ellipse cx="42" cy="56" rx="10" ry="6" fill="' + b + '" ' + S + '/><ellipse cx="62" cy="60" rx="9" ry="5" fill="' + c + '" ' + S + '/>'; },
    skewer: function (a, b, c) { return plate() + '<path d="M10 74 L90 40" stroke="#8a5a2b" stroke-width="3" stroke-linecap="round"/>' + [[26, 67, a], [40, 61, b], [54, 55, a], [68, 49, c], [80, 44, a]].map(function (p) { return '<rect x="' + (p[0] - 7) + '" y="' + (p[1] - 7) + '" width="14" height="14" rx="4" fill="' + p[2] + '" ' + S + ' transform="rotate(-23 ' + p[0] + ' ' + p[1] + ')"/>'; }).join(''); },
    dumplings: function (a, b, c) { return plate() + [[32, 60], [52, 54], [68, 64], [48, 70]].map(function (p) { return '<path d="M' + (p[0] - 12) + ' ' + p[1] + ' Q' + p[0] + ' ' + (p[1] - 20) + ' ' + (p[0] + 12) + ' ' + p[1] + ' Q' + p[0] + ' ' + (p[1] + 6) + ' ' + (p[0] - 12) + ' ' + p[1] + 'Z" fill="' + a + '" ' + S + '/><path d="M' + (p[0] - 5) + ' ' + (p[1] - 9) + ' l3 4 l2 -5 l3 5" stroke="' + b + '" stroke-width="1.6" fill="none"/>'; }).join('') + leaf(c, 70, 44, 10); },
    stew: function (a, b, c) { return '<path d="M14 46 L18 78 Q50 90 82 78 L86 46 Z" fill="#6b3a1f" ' + S + '/><rect x="4" y="46" width="12" height="6" rx="3" fill="#6b3a1f"/><rect x="84" y="46" width="12" height="6" rx="3" fill="#6b3a1f"/>' + '<ellipse cx="50" cy="46" rx="36" ry="11" fill="' + a + '" ' + S + '/>' + dots(b, [[36, 45], [54, 42], [64, 48], [46, 50]], 4.5) + leaf(c, 40, 40, 10) + leaf(c, 58, 50, -20) + '<path d="M38 30 q-4 -6 0 -12 M52 28 q-4 -6 0 -12 M66 30 q-4 -6 0 -12" stroke="#c9b79c" stroke-width="2.5" fill="none" stroke-linecap="round"/>'; },
    pastry: function (a, b, c) { return plate() + '<path d="M20 64 Q30 34 50 36 Q70 34 80 64 Q50 72 20 64Z" fill="' + a + '" ' + S + '/><path d="M30 60 q8 -14 20 -16 M50 62 q6 -14 18 -14" stroke="' + b + '" stroke-width="2.5" fill="none"/>' + dots(c, [[40, 48], [60, 46], [52, 56]], 2); },
    cake: function (a, b, c) { return plate() + '<path d="M24 46 L24 64 Q50 74 76 64 L76 46" fill="' + a + '" ' + S + '/><ellipse cx="50" cy="46" rx="26" ry="9" fill="' + c + '" ' + S + '/><path d="M24 56 Q50 66 76 56" stroke="' + b + '" stroke-width="4" fill="none"/>' + dots(b, [[42, 44], [56, 46], [50, 42]], 2.5); },
    roll: function (a, b, c) { return plate() + [[30, 58], [50, 62], [70, 58]].map(function (p) { return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="11" ry="9" fill="' + a + '" ' + S + '/><ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="5" ry="4" fill="' + b + '"/>'; }).join('') + '<path d="M22 46 q28 -10 56 0" stroke="' + c + '" stroke-width="3" fill="none" stroke-linecap="round"/>'; },
    fish: function (a, b, c) { return plate() + '<path d="M20 58 Q40 40 66 54 L82 44 L80 60 L82 74 L66 64 Q40 78 20 58Z" fill="' + a + '" ' + S + '/><circle cx="30" cy="56" r="2.5" fill="#2d2a3a"/><path d="M44 52 q4 6 0 12 M54 52 q4 6 0 12" stroke="#5a3a26" stroke-width="1.5" fill="none"/>' + '<path d="M60 36 q6 -6 12 0 q-6 6 -12 0z" fill="' + b + '" ' + S + '/>' + leaf(c, 24, 72, -10) + leaf(c, 36, 74, 10); },
    fruit: function (a, b, c) { return plate() + '<circle cx="36" cy="54" r="12" fill="' + a + '" ' + S + '/><circle cx="58" cy="50" r="11" fill="' + b + '" ' + S + '/><circle cx="54" cy="66" r="10" fill="' + c + '" ' + S + '/><circle cx="72" cy="62" r="8" fill="' + a + '" ' + S + '/>' + leaf('#4e8a3e', 34, 42, -30) + leaf('#4e8a3e', 58, 38, 20); },
    cup: function (a, b, c) { return '<ellipse cx="50" cy="80" rx="34" ry="8" fill="#fffaf0" stroke="#5a3a26" stroke-width="2.5"/><path d="M26 34 L32 76 Q50 84 68 76 L74 34Z" fill="#fffaf0" ' + S + '/><ellipse cx="50" cy="34" rx="24" ry="7" fill="' + a + '" ' + S + '/>' + dots(b, [[42, 33], [54, 31], [58, 36]], 3.5) + leaf(c, 46, 28, -20); },
    balls: function (a, b, c) { return bowl('#f6eedd') + bowlTop(b) + '<circle cx="40" cy="42" r="12" fill="' + a + '" ' + S + '/><circle cx="60" cy="40" r="11" fill="' + a + '" ' + S + '/>' + leaf(c, 30, 52, 0) + leaf(c, 62, 52, 15); },
    bun: function (a, b, c) { return plate() + '<path d="M22 62 Q22 32 50 32 Q78 32 78 62Z" fill="' + a + '" ' + S + '/><rect x="20" y="60" width="60" height="7" rx="3" fill="' + b + '" ' + S + '/>' + leaf(c, 26, 60, 0) + leaf(c, 62, 60, 0) + dots('#fff8e6', [[40, 42], [52, 38], [62, 44]], 1.6); },
    pan: function (a, b, c) { return '<path d="M84 52 L98 46" stroke="#3a3a3a" stroke-width="7" stroke-linecap="round"/><ellipse cx="46" cy="58" rx="42" ry="24" fill="#3a3a3a" stroke="#222" stroke-width="2"/><ellipse cx="46" cy="55" rx="36" ry="19" fill="' + a + '"/>' + dots(b, [[32, 52], [48, 48], [60, 58], [40, 62], [56, 50]], 5) + leaf(c, 36, 46, 10) + leaf(c, 54, 62, -10); },
    pie: function (a, b, c) { return plate() + '<ellipse cx="50" cy="58" rx="34" ry="17" fill="' + b + '" ' + S + '/><ellipse cx="50" cy="56" rx="27" ry="12" fill="' + a + '"/><path d="M30 52 L70 60 M34 62 L66 48 M50 44 v24" stroke="' + b + '" stroke-width="3"/>' + dots(c, [[50, 56]], 4); }
  };
  function kit(spec) {
    var p = String(spec).split(':');
    var f = KIT[p[0]];
    return f ? f(p[1] || '#f2b632', p[2] || '#d9452b', p[3] || '#4e8a3e') : null;
  }

  function dish(name, label) {
    var body = D[name] || (name && name.indexOf(':') > 0 && kit(name)) || D.pizza;
    return '<svg class="dish-svg" viewBox="0 0 100 100" ' + (label ? 'role="img" aria-label="' + label + '"' : 'aria-hidden="true"') + '>' + body + '</svg>';
  }

  var steam =
    '<svg class="steam" viewBox="0 0 60 50" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round">' +
    '<path class="s1" d="M15 48 q-6 -8 0 -16 q6 -8 0 -16"/><path class="s2" d="M30 48 q-6 -8 0 -16 q6 -8 0 -16 q-6 -8 0 -14"/><path class="s3" d="M45 48 q-6 -8 0 -16 q6 -8 0 -16"/></g></svg>';

  var chefHat =
    '<svg viewBox="0 0 64 64" aria-hidden="true" class="hat-svg"><path d="M16 40 C6 38 6 22 18 22 C18 10 34 8 36 18 C42 8 58 14 52 26 C62 28 58 42 48 40 Z" fill="#fffdf7" stroke="#5a3a26" stroke-width="2.5" stroke-linejoin="round"/>' +
    '<rect x="16" y="40" width="32" height="14" rx="3" fill="#fffdf7" stroke="#5a3a26" stroke-width="2.5"/><path d="M24 42 v10 M32 42 v10 M40 42 v10" stroke="#e8d9bd" stroke-width="2"/></svg>';

  var spoon =
    '<svg viewBox="0 0 24 24" aria-hidden="true" class="spoon-svg"><ellipse cx="8" cy="8" rx="5.5" ry="6.5" transform="rotate(-45 8 8)" fill="currentColor"/><path d="M11 11 L21 21" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>';

  function pot(pct) {
    var p = Math.max(0, Math.min(100, pct || 0));
    var top = 30, bottom = 82, h = (bottom - top) * p / 100;
    return '<svg class="pot-svg" viewBox="0 0 120 100" role="img" aria-label="Daily goal pot ' + Math.round(p) + '% full">' +
      '<defs><clipPath id="potclip"><path d="M20 30 H100 V72 Q100 84 88 84 H32 Q20 84 20 72 Z"/></clipPath></defs>' +
      '<g clip-path="url(#potclip)"><rect x="18" y="' + (bottom - h + 2) + '" width="84" height="' + (h + 4) + '" class="pot-fill" fill="#e4572e"/>' +
      '<path class="pot-wave" d="M10 ' + (bottom - h + 2) + ' q10 -4 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 v10 h-120z" fill="#f2845c"/></g>' +
      '<path d="M20 30 H100 V72 Q100 84 88 84 H32 Q20 84 20 72 Z" fill="none" stroke="currentColor" stroke-width="4"/>' +
      '<path d="M20 40 H8 M100 40 H112" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>' +
      '<rect x="14" y="24" width="92" height="7" rx="3" fill="currentColor"/>' +
      '</svg>';
  }

  var logo =
    '<svg viewBox="0 0 48 48" aria-hidden="true" class="logo-svg">' +
    '<path d="M13 1 L15 9 M35 1 L33 9" stroke="#b8860b" stroke-width="2" stroke-linecap="round"/>' +
    '<rect x="5" y="8" width="38" height="8" fill="#fbf5e9" stroke="#5a3a26" stroke-width="1.5"/>' +
    '<path d="M9.75 8 v8 M19.25 8 v8 M28.75 8 v8 M38.25 8 v8" stroke="#d9452b" stroke-width="4.75"/>' +
    '<path d="M5 16 q2.4 3.5 4.75 0 q2.4 3.5 4.75 0 q2.4 3.5 4.75 0 q2.4 3.5 4.75 0 q2.4 3.5 4.75 0 q2.4 3.5 4.75 0 q2.4 3.5 4.75 0 q2.4 3.5 4.75 0" fill="#d9452b" stroke="#5a3a26" stroke-width="1.2"/>' +
    '<rect x="6" y="19" width="36" height="26" rx="3" fill="#2f3a33" stroke="#8a5a2b" stroke-width="3"/>' +
    '<text x="24" y="37" text-anchor="middle" font-family="Caveat, cursive" font-weight="700" font-size="17" fill="#f4f1e6">WB</text>' +
    '<path d="M12 40 h24" stroke="#f2b632" stroke-width="1.2" stroke-dasharray="2 2"/></svg>';

  root.Icons = { dish: dish, steam: steam, chefHat: chefHat, spoon: spoon, pot: pot, logo: logo, names: Object.keys(D), kits: Object.keys(KIT) };
})(this);
