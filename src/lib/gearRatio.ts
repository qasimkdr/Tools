/**
 * Gear ratios and vehicle speed. Pure functions.
 * Gear ratio = driven teeth ÷ driver teeth (a compound train multiplies the stage ratios).
 * Engine RPM = mph × axle ratio × gear ratio × 336.13 ÷ tire diameter (in)   (336.13 = 63,360 in/mile ÷ 60 min ÷ π)
 * mph = RPM × tire diameter × π × 60 ÷ (gear × axle × 63,360)
 */
export const K336 = 63360 / (60 * Math.PI);
export const ratioFromTeeth = (pairs: { driver: number; driven: number }[]) => pairs.reduce((a, p) => a * (p.driven / p.driver), 1);
export const rpmFromMph = (mph: number, axle: number, gear: number, tireIn: number) => (mph * axle * gear * K336) / tireIn;
export const mphFromRpm = (rpm: number, axle: number, gear: number, tireIn: number) => (rpm * tireIn) / (axle * gear * K336);
export const axleFor = (rpm: number, mph: number, gear: number, tireIn: number) => (rpm * tireIn) / (mph * gear * K336);
/** Output speed and torque multiplication through a ratio (ignoring losses). */
export const outputRpm = (inRpm: number, ratio: number) => inRpm / ratio;
export const outputTorque = (inTorque: number, ratio: number) => inTorque * ratio;
