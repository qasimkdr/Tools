/** Numerical solutions of y' = f(x, y), y(x0) = y0: Euler, improved Euler (Heun) and classic RK4. Pure functions. */
import type { Fn } from "./fnParse";
export type Method = "euler" | "heun" | "rk4";
export type Row = { n: number; x: number; y: number; slope: number; next: number };
export function solve(f: Fn, x0: number, y0: number, h: number, steps: number, method: Method = "euler") {
  const rows: Row[] = []; let x = x0, y = y0;
  for (let n = 0; n < steps; n++) {
    const k1 = f(x, y); let next: number;
    if (method === "euler") next = y + h * k1;
    else if (method === "heun") { const k2 = f(x + h, y + h * k1); next = y + (h / 2) * (k1 + k2); }
    else { const k2 = f(x + h / 2, y + (h / 2) * k1), k3 = f(x + h / 2, y + (h / 2) * k2), k4 = f(x + h, y + h * k3); next = y + (h / 6) * (k1 + 2 * k2 + 2 * k3 + k4); }
    rows.push({ n, x, y, slope: k1, next });
    x = x0 + (n + 1) * h; y = next;
    if (!Number.isFinite(y)) break;
  }
  return { rows, xEnd: x, yEnd: y };
}
