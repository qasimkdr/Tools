export const faq = [
  { q: "How do you calculate OPS?", a: "Add on-base percentage and slugging percentage. OBP = (H + BB + HBP) ÷ (AB + BB + HBP + SF) and SLG = total bases ÷ AB. With OBP .377 and SLG .530, OPS = .907." },
  { q: "What is a good OPS?", a: "On Bill James's scale, .900 and up is great, .8334–.8999 very good, .7667–.8333 above average, .7000–.7666 average, .6334–.6999 below average, .5667–.6333 poor and below that very poor. League averages change from year to year, which is what OPS+ adjusts for." },
  { q: "What is OPS+?", a: "OPS+ compares a hitter with the league: 100 × (OBP ÷ league OBP + SLG ÷ league SLG − 1). 100 is league average and 150 is 50% better. Official figures (for example on Baseball-Reference) also adjust for ballparks, so this simple version can differ slightly." },
  { q: "How are total bases counted?", a: "A single is 1 base, a double 2, a triple 3 and a home run 4. Total bases = 1B + 2×2B + 3×3B + 4×HR; singles are hits minus doubles, triples and homers. Walks and hit-by-pitches don't count as total bases." },
  { q: "Why do sacrifice flies count in OBP but not batting average?", a: "Sac flies aren't at-bats, so they don't affect batting average, but they are in the OBP denominator (plate appearances that could have reached base). Sacrifice bunts are left out of both." },
  { q: "Is OPS better than batting average?", a: "It captures more: getting on base by walks and hitting for power. A .260 hitter with lots of walks and homers can be more valuable than a .300 singles hitter, and OPS shows it. Note that it simply adds OBP and SLG, giving them equal weight." },
  { q: "What is isolated power (ISO)?", a: "ISO = SLG − AVG, which measures extra-base power alone. In the example, .530 − .300 = .230." },
];
