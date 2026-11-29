export const faq = [
  { q: "How do you calculate an exponent?", a: "Multiply the base by itself as many times as the exponent says: 3⁴ = 3 × 3 × 3 × 3 = 81. Any non-zero number to the power 0 is 1, and to the power 1 is itself." },
  { q: "What does a negative exponent mean?", a: "It means one over the positive power: b⁻ⁿ = 1 ÷ bⁿ. So 2⁻³ = 1 ÷ 2³ = 1/8 = 0.125, and 10⁻² = 0.01." },
  { q: "How do fractional exponents work?", a: "The denominator is a root and the numerator a power: b^(p/q) is the q-th root of b, raised to p. 8^(2/3) = (cube root of 8)² = 2² = 4, and 9^(1/2) = √9 = 3. An even root of a negative number (like (−4)^(1/2)) isn't a real number." },
  { q: "How do I rewrite an expression using a single positive exponent?", a: "Combine the powers with the exponent rules, then move any negative exponent to the denominator. x³ · x⁻⁵ ÷ x² = x^(3 − 5 − 2) = x⁻⁴ = 1/x⁴. Use the calculator's Simplify mode to see each step." },
  { q: "What are the rules of exponents?", a: "Product rule: aᵐ · aⁿ = aᵐ⁺ⁿ. Quotient rule: aᵐ ÷ aⁿ = aᵐ⁻ⁿ. Power of a power: (aᵐ)ⁿ = aᵐⁿ. Zero exponent: a⁰ = 1. Negative exponent: a⁻ⁿ = 1/aⁿ. Power of a product: (ab)ⁿ = aⁿbⁿ." },
  { q: "How do I solve for the exponent?", a: "Use logarithms: if bⁿ = r then n = log(r) ÷ log(b). For 2ⁿ = 1,024, n = ln 1,024 ÷ ln 2 = 10. To solve for the base instead, take the n-th root: x = r^(1/n), so x⁴ = 81 gives x = 3." },
  { q: "Why is 2^100 shown in full?", a: "For whole-number bases and exponents the calculator uses exact big-integer arithmetic, so you get every digit (2^100 has 31 digits, starting 1267650600…) rather than a rounded decimal." },
];
