/**
 * IRS optional standard mileage rates, cents per mile (irs.gov "Standard mileage rates", reviewed 28-Jul-2026).
 * 2026 changed mid-year: Jan 1 – Jun 30 (IR-2025-128) and Jul 1 – Dec 31 (IR-2026-29). Charity is fixed by statute (14¢).
 * Moving: military only since 2018.
 */
export type Purpose = "business" | "medical" | "charity" | "moving";
export type RatePeriod = { id: string; label: string; from: string; to: string; business: number; charity: number; medical: number; source: string };

export const RATE_PERIODS: RatePeriod[] = [
  { id: "2026b", label: "2026 (Jul 1 – Dec 31)", from: "2026-07-01", to: "2026-12-31", business: 76, charity: 14, medical: 23.5, source: "IR-2026-29" },
  { id: "2026a", label: "2026 (Jan 1 – Jun 30)", from: "2026-01-01", to: "2026-06-30", business: 72.5, charity: 14, medical: 20.5, source: "IR-2025-128" },
  { id: "2025", label: "2025", from: "2025-01-01", to: "2025-12-31", business: 70, charity: 14, medical: 21, source: "IR-2024-312" },
  { id: "2024", label: "2024", from: "2024-01-01", to: "2024-12-31", business: 67, charity: 14, medical: 21, source: "IR-2023-239" },
  { id: "2023", label: "2023", from: "2023-01-01", to: "2023-12-31", business: 65.5, charity: 14, medical: 22, source: "IR-2022-234" },
  { id: "2022b", label: "2022 (Jul 1 – Dec 31)", from: "2022-07-01", to: "2022-12-31", business: 62.5, charity: 14, medical: 22, source: "IR-2022-124" },
  { id: "2022a", label: "2022 (Jan 1 – Jun 30)", from: "2022-01-01", to: "2022-06-30", business: 58.5, charity: 14, medical: 18, source: "IR-2021-251" },
  { id: "2021", label: "2021", from: "2021-01-01", to: "2021-12-31", business: 56, charity: 14, medical: 16, source: "IR-2020-279" },
  { id: "2020", label: "2020", from: "2020-01-01", to: "2020-12-31", business: 57.5, charity: 14, medical: 17, source: "IR-2019-215" },
  { id: "2019", label: "2019", from: "2019-01-01", to: "2019-12-31", business: 58, charity: 14, medical: 20, source: "IR-2018-251" },
];

/** Cents per mile for a purpose in a period (moving uses the medical/military-moving column). */
export function rateFor(p: RatePeriod, purpose: Purpose): number {
  return purpose === "business" ? p.business : purpose === "charity" ? p.charity : p.medical;
}

/** The IRS period containing an ISO date (yyyy-mm-dd), or undefined if outside the table. */
export function periodForDate(iso: string): RatePeriod | undefined {
  return RATE_PERIODS.find((p) => iso >= p.from && iso <= p.to);
}

/** Miles × multipliers: one-way miles, round trip doubles, × number of trips. */
export function totalMiles(oneWay: number, roundTrip: boolean, trips: number): number {
  return oneWay * (roundTrip ? 2 : 1) * trips;
}
