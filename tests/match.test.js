// Run with: node --test tests/
const test = require("node:test");
const assert = require("node:assert/strict");
const { match } = require("../js/match.js");
const { SCHEMES, DOCS, CATEGORIES } = require("../js/schemes.js");

const base = { state: "PB", area: "urban", age: 30, gender: "m", income: 300000, category: "gen", minority: false,
  occ: [], sit: [], taxpayer: false, pf: false, govtFamily: false };
const ids = (r) => ({ likely: r.likely.map((s) => s.id), maybe: r.maybe.map((s) => s.id) });

test("every scheme has complete English and Hindi text, docs and links", () => {
  const seen = new Set();
  for (const s of SCHEMES) {
    assert.ok(!seen.has(s.id), `duplicate id ${s.id}`); seen.add(s.id);
    for (const f of ["name", "benefit", "who", "apply"]) {
      assert.ok(s[f]?.en && s[f]?.hi, `${s.id} is missing ${f}`);
    }
    assert.ok(CATEGORIES[s.cat], `${s.id} has unknown category ${s.cat}`);
    for (const d of s.docs) assert.ok(DOCS[d], `${s.id} uses unknown document ${d}`);
    assert.match(s.url, /^https:\/\//); assert.match(s.source, /^https:\/\//);
    assert.equal(typeof s.check, "function");
  }
  assert.ok(SCHEMES.length >= 30, `only ${SCHEMES.length} schemes`);
});

test("Punjab small farmer, 35", () => {
  const r = ids(match({ ...base, area: "rural", age: 35, occ: ["farmer"], ownsLand: true, smallFarm: true, income: 150000 }));
  for (const id of ["pm-kisan", "pmfby", "kcc", "pm-kmy", "pb-mmsy", "apy", "pmjjby", "pmsby", "eshram", "pb-free-power"]) {
    assert.ok(r.likely.includes(id), `expected ${id}`);
  }
  assert.ok(!r.likely.includes("pb-mawan-dheeyan"), "men should not get the women's scheme");
});

test("PM-KISAN excludes income-tax payers and government families", () => {
  const farmer = { ...base, occ: ["farmer"], ownsLand: true };
  assert.ok(ids(match(farmer)).likely.includes("pm-kisan"));
  assert.ok(!ids(match({ ...farmer, taxpayer: true })).likely.includes("pm-kisan"));
  assert.ok(!ids(match({ ...farmer, govtFamily: true })).likely.includes("pm-kisan"));
});

test("SC woman engineering student in Punjab", () => {
  const p = { ...base, age: 19, gender: "f", category: "sc", income: 200000, occ: ["student"], studentLevel: "ug", technical: true, marks80: true };
  const r = match(p);
  const { likely, maybe } = ids(r);
  for (const id of ["matric-scholarship", "pragati", "csss", "pb-mawan-dheeyan", "pb-free-bus", "pb-mmsy"]) {
    assert.ok(likely.includes(id), `expected ${id}`);
  }
  assert.ok(maybe.includes("vidyalaxmi"));
  // ₹50,000 Pragati + ₹12,000 CSSS + ₹18,000 (SC rate) Mawan Dheeyan
  assert.equal(r.totals.yearly, 80000);
});

test("senior woman in Punjab with low income", () => {
  const r = match({ ...base, age: 72, gender: "f", income: 50000, sit: ["ration"] });
  const { likely } = ids(r);
  for (const id of ["pb-old-age", "vay-vandana", "pb-mmsy", "pmgkay"]) assert.ok(likely.includes(id), `expected ${id}`);
  // Unclear whether a state pensioner can also get Mawan Dheeyan, so it must not be counted in the total.
  assert.ok(ids(r).maybe.includes("pb-mawan-dheeyan"));
  assert.equal(r.totals.yearly, 18000);
  assert.ok(!likely.includes("apy") && !likely.includes("pmjjby"), "age-limited schemes must not show");
  assert.equal(r.totals.cover, 1000000, "health covers should not stack");
});

test("old age pension ages differ for men and women", () => {
  const man62 = ids(match({ ...base, age: 62, income: 40000 })).likely;
  const woman62 = ids(match({ ...base, age: 62, gender: "f", income: 40000 })).likely;
  assert.ok(!man62.includes("pb-old-age"));
  assert.ok(woman62.includes("pb-old-age"));
});

test("urban street vendor outside Punjab", () => {
  const { likely, maybe } = ids(match({ ...base, state: "UP", age: 28, income: 120000, occ: ["vendor"], sit: ["noPucca"] }));
  for (const id of ["svanidhi", "mudra", "pm-sym", "eshram", "pmay-u"]) assert.ok(likely.includes(id), `expected ${id}`);
  assert.ok(maybe.includes("pmjay"));
  assert.ok(!likely.some((id) => id.startsWith("pb-")), "no Punjab schemes outside Punjab");
});

test("pregnant woman, low income, with daughter and no LPG", () => {
  const { likely } = ids(match({ ...base, state: "BR", area: "rural", age: 24, gender: "f", income: 90000, occ: ["homemaker"],
    sit: ["pregnant", "daughter10", "noLPG", "ration"] }));
  for (const id of ["pmmvy", "ssy", "ujjwala", "pmgkay", "pm-sym"]) assert.ok(likely.includes(id), `expected ${id}`);
});

test("well-off salaried taxpayer still gets universal schemes but no welfare", () => {
  const r = match({ ...base, age: 45, income: 2400000, occ: ["private"], taxpayer: true, pf: true, sit: ["roof"] });
  const { likely, maybe } = ids(r);
  assert.ok(likely.includes("surya-ghar") && likely.includes("pmjjby") && likely.includes("pb-mmsy"));
  for (const id of ["apy", "pm-sym", "eshram", "pmgkay", "pmay-u"]) assert.ok(!likely.includes(id) && !maybe.includes(id), `${id} should not show`);
});

test("a rule that throws never breaks the whole result", () => {
  const r = match({});
  assert.ok(Array.isArray(r.likely));
});
