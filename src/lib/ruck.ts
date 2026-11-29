/**
 * Loaded-walking (rucking) energy cost with the Pandolf, Givoni & Goldman (1977) equation:
 *   M = 1.5·W + 2.0·(W + L)·(L/W)² + η·(W + L)·(1.5·V² + 0.35·V·G)
 * M = metabolic rate (watts), W = body mass (kg), L = load (kg), V = speed (m/s), G = grade (%), η = terrain factor.
 * Pure functions. 1 W = 0.859845 kcal/h (1 kcal = 4186.8 J, International Table calorie).
 */
export const KG_PER_LB = 0.45359237;
export const MS_PER_MPH = 0.44704;
export const KCALH_PER_W = 3600 / 4186.8;

/** Terrain factors (η) published with the Pandolf equation (Soule & Goldman 1972 / Pandolf et al. 1977). */
export const TERRAIN = [
  { id: "road", label: "Paved road / treadmill", eta: 1.0 },
  { id: "dirt", label: "Dirt road", eta: 1.1 },
  { id: "light", label: "Light brush", eta: 1.2 },
  { id: "heavy", label: "Heavy brush", eta: 1.5 },
  { id: "sand", label: "Loose sand", eta: 2.1 },
] as const;
export type TerrainId = (typeof TERRAIN)[number]["id"];

export type RuckIn = { bodyKg: number; loadKg: number; speedMs: number; grade: number; eta: number };

/** Metabolic rate in watts and its three parts (standing, load, walking). */
export function pandolf({ bodyKg: W, loadKg: L, speedMs: V, grade: G, eta }: RuckIn) {
  const standing = 1.5 * W;
  const load = 2.0 * (W + L) * (L / W) ** 2;
  const walking = eta * (W + L) * (1.5 * V * V + 0.35 * V * G);
  return { watts: standing + load + walking, standing, load, walking };
}

export const kcalPerHour = (watts: number) => watts * KCALH_PER_W;

/** Full estimate for a ruck of a given duration (hours). */
export function ruck(i: RuckIn, hours: number) {
  const m = pandolf(i), base = pandolf({ ...i, loadKg: 0 });
  const kph = kcalPerHour(m.watts), baseKph = kcalPerHour(base.watts);
  const km = (i.speedMs * 3600 / 1000) * hours;
  return {
    ...m, kcalPerHour: kph, total: kph * hours, unloadedTotal: baseKph * hours, extra: (kph - baseKph) * hours,
    extraPct: baseKph > 0 ? (kph / baseKph - 1) * 100 : 0, km, miles: km / 1.609344,
    perMile: km > 0 ? (kph * hours) / (km / 1.609344) : 0, perKm: km > 0 ? (kph * hours) / km : 0,
  };
}
