/* Word Bistro — spaced repetition (SM-2 style).
   Pure functions, no DOM, so it can be unit-tested in Node. */
(function (root) {
  'use strict';

  /** Local calendar day number (days since 1970-01-01 in the user's timezone). */
  function dayNumber(date) {
    var d = date ? new Date(date) : new Date();
    return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000);
  }

  function newCard(today) {
    return { ef: 2.5, reps: 0, int: 0, due: today, lapses: 0, seen: 0 };
  }

  /**
   * Apply one SM-2 review.
   * quality: 0–5 (we use 1 = Again, 3 = Hard, 4 = Good, 5 = Easy)
   * Returns a NEW card object; does not mutate the input.
   */
  function review(card, quality, today) {
    var c = Object.assign({}, card);
    var q = Math.max(0, Math.min(5, Math.round(quality)));
    c.seen = (c.seen || 0) + 1;
    if (q < 3) {
      // Lapse: start over, see it again today.
      c.reps = 0;
      c.int = 0;
      c.lapses = (c.lapses || 0) + 1;
      c.due = today;
    } else {
      if (c.reps === 0) c.int = 1;
      else if (c.reps === 1) c.int = 6;
      else c.int = Math.max(1, Math.round(c.int * c.ef));
      if (q === 3 && c.reps > 1) c.int = Math.max(1, Math.round(c.int * 0.85)); // "Hard" grows a bit slower
      c.reps += 1;
      c.due = today + c.int;
    }
    // SM-2 ease factor update.
    c.ef = c.ef + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02));
    if (c.ef < 1.3) c.ef = 1.3;
    c.ef = Math.round(c.ef * 1000) / 1000;
    return c;
  }

  function isDue(card, today) {
    return !!card && card.due <= today;
  }

  /** Preview the next interval in days for each grade (for button labels). */
  function preview(card, today) {
    var out = {};
    [1, 3, 4, 5].forEach(function (q) { out[q] = review(card, q, today).due - today; });
    return out;
  }

  var api = { dayNumber: dayNumber, newCard: newCard, review: review, isDue: isDue, preview: preview };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.SRS = api;
})(this);
