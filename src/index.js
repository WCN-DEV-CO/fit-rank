// fit-rank — transparent weighted scoring + tiering engine. Zero deps.
// Original code, released under MIT. NO Math.random — fully deterministic & explainable.
// You supply the factors + weights. This library just scores, explains, and tiers.
function score(record, factors) {
  // factors: [{ key, weight, fn(record) -> 0..1 }]
  const totalWeight = factors.reduce((s, f) => s + f.weight, 0);
  if (totalWeight <= 0) throw new Error("total weight must be > 0");
  const breakdown = {};
  let acc = 0;
  for (const f of factors) {
    const raw = Math.max(0, Math.min(1, f.fn(record)));
    const contribution = (raw * f.weight) / totalWeight;
    breakdown[f.key] = { raw: Math.round(raw * 1000) / 1000, weight: f.weight, points: Math.round(contribution * 100 * 100) / 100 };
    acc += contribution;
  }
  return { score: Math.round(acc * 100 * 100) / 100, breakdown };
}
// tiers: [{ name, min }] sorted high->low. Returns the first whose min <= score.
function tier(scoreValue, tiers) {
  const sorted = [...tiers].sort((a, b) => b.min - a.min);
  for (const t of sorted) if (scoreValue >= t.min) return t.name;
  return sorted.length ? sorted[sorted.length - 1].name : null;
}
function rank(records, factors, tiers) {
  return records
    .map((r) => { const s = score(r, factors); return { record: r, score: s.score, tier: tiers ? tier(s.score, tiers) : null, breakdown: s.breakdown }; })
    .sort((a, b) => b.score - a.score);
}
module.exports = { score, tier, rank };
