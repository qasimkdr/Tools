/**
 * Archery draw length estimates (starting points; confirm at full draw / pro shop):
 * - Wingspan method: draw length ≈ wingspan (fingertip to fingertip, inches) ÷ 2.5 (the common ATA/AMO-style rule).
 * - Height method: height ÷ 2.5, rougher (assumes wingspan ≈ height).
 * - Measured method: string apex to the bow's pivot point at full draw + 1.75 in (AMO draw length).
 */
export const drawFromSpan = (spanIn: number) => spanIn / 2.5;
export const AMO_ADD = 1.75;
/** Round to the nearest half inch (compound bows usually adjust in ½-inch steps). */
export const half = (x: number) => Math.round(x * 2) / 2;
/** Typical arrow length: about 1 in (compound) or 2 in (recurve/longbow) longer than the draw length. */
export const arrowLength = (draw: number, bow: "compound" | "recurve" | "longbow") => draw + (bow === "compound" ? 1 : 2);
