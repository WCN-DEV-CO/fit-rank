# fit-rank
**Transparent, deterministic** weighted-scoring + tiering engine. *You* supply the factors and weights — it scores 0–100, returns a full point-by-point breakdown, and assigns tiers. **No `Math.random`** — every score is explainable and reproducible. Zero dependencies. Original code, released under MIT.
## Install
```
npm install fit-rank
```
## Use
```js
const { rank } = require("fit-rank");
const factors = [
  { key: "engagement", weight: 2, fn: (r) => r.engagementRate / 10 }, // -> 0..1
  { key: "reach",      weight: 1, fn: (r) => Math.min(1, r.followers / 100000) },
];
const tiers = [{ name: "A", min: 80 }, { name: "B", min: 50 }, { name: "C", min: 0 }];
rank(records, factors, tiers); // [{ record, score, tier, breakdown }] sorted desc
```
You own the weights and factor logic — this library keeps scoring honest and auditable.
## License
Original code, released under the [MIT License](./LICENSE). © 2026 WCN Development Co.
