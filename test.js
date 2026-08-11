const { FitRank } = require('./src/index');
const ranker = new FitRank({
  weights: { engagement: 0.4, followers: 0.3, quality: 0.3 },
  tiers: [
    { name: 'S', min: 0.9 },
    { name: 'A', min: 0.75 },
    { name: 'B', min: 0.5 },
    { name: 'C', min: 0.0 },
  ]
});
const creators = [
  { name: 'Alice', engagement: 0.95, followers: 0.8, quality: 0.9 },
  { name: 'Bob', engagement: 0.6, followers: 0.4, quality: 0.7 },
  { name: 'Carol', engagement: 0.85, followers: 0.6, quality: 0.8 },
];
const ranked = ranker.assignTiers(creators);
ranked.forEach(c => console.log(`${c.name}: score=${c._score.toFixed(3)} tier=${c._tier}`));
