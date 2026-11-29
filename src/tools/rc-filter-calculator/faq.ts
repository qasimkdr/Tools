export const faq = [
  { q: "How do you calculate the cutoff frequency of an RC filter?", a: "f_c = 1 ÷ (2π × R × C), with R in ohms and C in farads. For R = 10 kΩ and C = 100 nF: 1 ÷ (2π × 10,000 × 0.0000001) = 159.2 Hz." },
  { q: "Is the formula different for high-pass filters?", a: "No. A first-order RC high-pass filter (capacitor in series, resistor to ground) has the same cutoff, 1/(2πRC). Only the shape of the response is mirrored: it passes frequencies above f_c instead of below." },
  { q: "What does −3 dB mean at the cutoff?", a: "At f_c the output amplitude is 1/√2 ≈ 70.7% of the input, which is −3.01 dB, and the output power is half. The phase shift there is −45° for a low-pass and +45° for a high-pass." },
  { q: "How fast does an RC filter roll off?", a: "A single RC stage falls at 20 dB per decade (about 6 dB per octave) beyond the cutoff: at 10 × f_c a low-pass passes about 10% (−20 dB), at 100 × f_c about 1% (−40 dB)." },
  { q: "How do I choose R and C for a cutoff frequency?", a: "Pick a convenient capacitor, then R = 1 ÷ (2π × f_c × C). For 1 kHz with 10 nF, R = 15.9 kΩ, so use a standard 16 kΩ resistor. Keep R much smaller than the next stage's input impedance to avoid loading." },
  { q: "What is the RC time constant?", a: "τ = R × C, in seconds. It's the time for the capacitor voltage to reach about 63% of a step change; the 10–90% rise time is about 2.2τ, and τ = 1 ÷ (2π f_c)." },
  { q: "What happens if I cascade identical RC stages?", a: "Each buffered stage adds 20 dB per decade of roll-off, but the overall −3 dB point moves: for n identical low-pass stages it's f_c × √(2^(1/n) − 1), so two stages at 159 Hz give about 102 Hz. Unbuffered stages load each other and shift it further." },
];
