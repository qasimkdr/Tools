export const faq = [
  { q: "How do you calculate probability?", a: "For equally likely outcomes, probability = favorable outcomes ÷ total outcomes. The chance of drawing a heart from a 52-card deck is 13 ÷ 52 = 0.25, or 25%." },
  { q: "How do I find P(A and B)?", a: "If A and B are independent, multiply: P(A) × P(B). If they're dependent, use P(A) × P(B | A). If they're mutually exclusive (can't both happen), P(A and B) = 0." },
  { q: "How do I find P(A or B)?", a: "Use the addition rule: P(A or B) = P(A) + P(B) − P(A and B). Subtracting the overlap stops it being counted twice. For mutually exclusive events it's simply P(A) + P(B)." },
  { q: "What is conditional probability?", a: "The probability of A given that B has happened: P(A | B) = P(A and B) ÷ P(B). If 20% of people both exercise and eat well and 40% eat well, then P(exercise | eat well) = 0.2 ÷ 0.4 = 50%." },
  { q: "What's the chance of something happening at least once?", a: "Work out the chance it never happens and subtract from 1: P(at least once) = 1 − (1 − p)ⁿ for n independent tries. Rolling at least one six in four rolls: 1 − (5/6)⁴ = 0.518." },
  { q: "What is the difference between independent and mutually exclusive?", a: "Independent events don't affect each other (two coin flips) and can happen together. Mutually exclusive events can't happen together (rolling a 1 and a 6 on the same die). Mutually exclusive events with non-zero probabilities are never independent." },
  { q: "How do I convert probability to odds?", a: "Odds in favor = p ÷ (1 − p). A 25% chance is 0.25 ÷ 0.75 = 1 : 3 in favor (3 : 1 against). In the other direction, odds of a : b in favor give a probability of a ÷ (a + b)." },
];
