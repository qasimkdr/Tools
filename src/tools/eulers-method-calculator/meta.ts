import type { ToolMeta } from "../types";

const meta: ToolMeta = {
  slug: "eulers-method-calculator",
  name: "Euler's Method Calculator",
  title: "Euler's Method Calculator: Steps, Table, Graph and Error",
  description: "Approximate the solution of dy/dx = f(x, y) with Euler's method step by step, compare improved Euler and RK4, see the table and graph, and check the error.",
  short: "Solve dy/dx = f(x, y) by Euler, improved Euler or RK4 with steps, table and error.",
  category: "math",
  primaryKw: "euler's method calculator",
  keywords: ["euler method calculator", "euler's method differential equations", "improved euler method calculator", "runge kutta calculator", "numerical methods ode", "euler's method table"],
  related: ["implicit-differentiation-calculator", "partial-fraction-calculator", "exponent-calculator", "scientific-notation-calculator"],
  sources: [
    { name: "Paul's Online Math Notes (Lamar University): Euler's method", url: "https://tutorial.math.lamar.edu/Classes/DE/EulersMethod.aspx" },
    { name: "MIT OpenCourseWare 18.03SC: Euler's method", url: "https://ocw.mit.edu/ans7870/18/18.03SC/eulersMethod.html" },
  ], // hidden until this time (scripts/publish-scheduled.mjs)
  publishAt: "2026-12-18T12:15:00+05:00", // hidden until this time (scripts/publish-scheduled.mjs)
  published: "2026-12-18",
  updated: "2026-12-18",
  icon: "📉",
};
export default meta;
