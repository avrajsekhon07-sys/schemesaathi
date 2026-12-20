/* SchemeSaathi — runs every scheme's rules against a profile and adds up the money. */
(function () {
  const data = typeof module !== "undefined" && module.exports ? require("./schemes.js") : window.SchemeData;

  const amount = (v, p) => (typeof v === "function" ? v(p) : v || 0);

  function match(profile) {
    const likely = [], maybe = [];
    for (const s of data.SCHEMES) {
      let r = null;
      try { r = s.check(profile); } catch (e) { r = null; }
      if (r === "likely") likely.push(s);
      else if (r === "maybe") maybe.push(s);
    }
    // Show the schemes that put the most money in people's hands first; the rest keep their data order.
    const worth = (s) => amount(s.money.yearly, profile) + amount(s.money.once, profile);
    likely.sort((a, b) => worth(b) - worth(a));
    maybe.sort((a, b) => worth(b) - worth(a));
    // Money totals count only "likely" schemes, so the headline never overstates.
    const totals = { yearly: 0, once: 0, cover: 0 };
    let bestHealthCover = 0;
    for (const s of likely) {
      totals.yearly += amount(s.money.yearly, profile);
      totals.once += amount(s.money.once, profile);
      if (s.cat === "health") bestHealthCover = Math.max(bestHealthCover, amount(s.money.cover, profile));
      else totals.cover += amount(s.money.cover, profile);
    }
    totals.cover += bestHealthCover; // health covers do not stack, so count only the largest one
    return { likely, maybe, totals };
  }

  const api = { match };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else window.SchemeMatch = api;
})();
