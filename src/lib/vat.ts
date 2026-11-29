/** VAT (value-added tax) maths. Pure functions. Rates in percent. */
export const addVat = (net: number, rate: number) => { const vat = net * rate / 100; return { net, vat, gross: net + vat }; };
export const removeVat = (gross: number, rate: number) => { const net = gross / (1 + rate / 100); return { net, vat: gross - net, gross }; };
/** Rate from a net and a gross amount. */
export const rateFrom = (net: number, gross: number) => (net > 0 ? (gross / net - 1) * 100 : NaN);
export const round2 = (x: number) => Math.round((x + Number.EPSILON) * 100) / 100;

/** Standard and reduced rates (%) for common countries (2026; checked against several published rate tables). */
export const COUNTRIES = [
  { id: "uk", name: "United Kingdom", rates: [20, 5, 0] },
  { id: "ie", name: "Ireland", rates: [23, 13.5, 9, 4.8] },
  { id: "de", name: "Germany", rates: [19, 7] },
  { id: "fr", name: "France", rates: [20, 10, 5.5, 2.1] },
  { id: "es", name: "Spain", rates: [21, 10, 4] },
  { id: "it", name: "Italy", rates: [22, 10, 5, 4] },
  { id: "nl", name: "Netherlands", rates: [21, 9] },
] as const;
