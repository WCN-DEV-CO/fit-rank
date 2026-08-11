/** WCN FitRank — Weighted scoring and tiering system. */

class FitRank {
  constructor(config) {
    this.weights = config.weights || {};
    this.tiers = config.tiers || [];
    this.normalize = config.normalize !== false;
  }

  score(item) {
    let total = 0;
    let totalWeight = 0;
    for (const [key, weight] of Object.entries(this.weights)) {
      const raw = item[key] !== undefined ? item[key] : 0;
      const normalized = this.normalize ? this._normalizeValue(raw, key) : raw;
      total += normalized * weight;
      totalWeight += weight;
    }
    return totalWeight > 0 ? total / totalWeight : 0;
  }

  _normalizeValue(value, key) {
    if (value <= 0) return 0;
    if (value >= 1) return 1;
    return value;
  }

  rank(items) {
    return items
      .map(item => ({ ...item, _score: this.score(item) }))
      .sort((a, b) => b._score - a._score);
  }

  tier(score) {
    for (const t of this.tiers) {
      if (score >= t.min && score < (t.max !== undefined ? t.max : Infinity)) {
        return t.name;
      }
    }
    return 'unranked';
  }

  assignTiers(items) {
    return this.rank(items).map(item => ({
      ...item,
      _tier: this.tier(item._score)
    }));
  }

  topN(items, n) {
    return this.rank(items).slice(0, n);
  }
}

module.exports = { FitRank };
