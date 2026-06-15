const assert = require("assert");
const { score, tier, rank } = require("../src/index.js");
const factors = [
  { key: "engagement", weight: 2, fn: (r) => r.eng },
  { key: "reach", weight: 1, fn: (r) => r.reach },
];
const s = score({ eng: 1, reach: 0 }, factors);
assert.strictEqual(s.score, 66.67); // 2/3 weight on engagement, maxed
assert.ok(s.breakdown.engagement.points > s.breakdown.reach.points);
assert.throws(() => score({}, [{ key: "x", weight: 0, fn: () => 1 }]));
const tiers = [{ name: "A", min: 80 }, { name: "B", min: 50 }, { name: "C", min: 0 }];
assert.strictEqual(tier(90, tiers), "A");
assert.strictEqual(tier(60, tiers), "B");
assert.strictEqual(tier(10, tiers), "C");
const ranked = rank([{ eng: 0.2, reach: 0.2 }, { eng: 1, reach: 1 }], factors, tiers);
assert.ok(ranked[0].score > ranked[1].score); // sorted desc
console.log("fit-rank: all tests passed");
