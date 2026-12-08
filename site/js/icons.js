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

  function dish(name, label) {
    var body = D[name] || D.pizza;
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

  root.Icons = { dish: dish, steam: steam, chefHat: chefHat, spoon: spoon, pot: pot, logo: logo, names: Object.keys(D) };
})(this);
