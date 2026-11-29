/**
 * Boat propeller slip. Pure functions. Theoretical speed = pitch (in) × prop RPM ÷ constant, prop RPM = engine RPM ÷ gear ratio.
 * Constants: 1056 for mph (63,360 in/mile ÷ 60 min), 656.17 for km/h, 1215.2 for knots.
 */
export const K = { mph: 1056, kmh: 39370.0787 / 60, kn: 72913.3858 / 60 } as const;
export type SpeedUnit = keyof typeof K;
export const theoretical = (pitch: number, rpm: number, gear: number, u: SpeedUnit) => (pitch * rpm) / (gear * K[u]);
export const slipPct = (theo: number, actual: number) => ((theo - actual) / theo) * 100;
export const speedAtSlip = (theo: number, slip: number) => theo * (1 - slip / 100);
export const pitchFor = (speed: number, rpm: number, gear: number, slip: number, u: SpeedUnit) => (speed * gear * K[u]) / (rpm * (1 - slip / 100));
