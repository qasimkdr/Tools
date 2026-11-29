/**
 * TV mounting height and viewing distance. Pure functions; inches.
 * Screen width/height from diagonal and aspect ratio; centre at seated eye height; vertical angle = atan((centre − eye) ÷ distance).
 * Viewing distance for a horizontal viewing angle θ: distance = width ÷ (2·tan(θ/2)) (SMPTE ≈ 30°, THX ≈ 40°).
 */
export function screenSize(diag: number, aw = 16, ah = 9) {
  const k = diag / Math.hypot(aw, ah);
  return { w: k * aw, h: k * ah };
}
export const distanceFor = (width: number, angleDeg: number) => width / (2 * Math.tan((angleDeg / 2) * Math.PI / 180));
export const viewingAngle = (width: number, distance: number) => 2 * Math.atan(width / (2 * distance)) * 180 / Math.PI;
export const verticalAngle = (centre: number, eye: number, distance: number) => Math.atan((centre - eye) / distance) * 180 / Math.PI;
