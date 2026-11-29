import type { ToolMeta } from "../types";

const meta: ToolMeta = {
  slug: "matrix-calculator",
  name: "Matrix Multiplication Calculator",
  title: "Matrix Multiplication Calculator: Multiply, Add, Transpose",
  description: "Multiply matrices up to 8×8 with every row-by-column step, or add, subtract, scale, transpose and raise a matrix to a power, using exact fractions.",
  short: "Multiply matrices up to 8×8 with steps; add, subtract, scale, transpose, power.",
  category: "math",
  primaryKw: "matrix multiplication calculator",
  keywords: ["matrix calculator", "multiply matrices calculator", "matrix math calculator", "8x8 matrix calculator", "matrix transpose calculator", "matrix power calculator"],
  related: ["matrix-inverse-calculator", "substitution-calculator", "fraction-calculator", "scientific-notation-calculator"],
  sources: [
    { name: "OpenStax Algebra and Trigonometry 2e, 11.5: Matrices and matrix operations", url: "https://openstax.org/books/algebra-and-trigonometry-2e/pages/11-5-matrices-and-matrix-operations" },
  ], // hidden until this time (scripts/publish-scheduled.mjs)
  publishAt: "2026-12-17T11:47:00+05:00", // hidden until this time (scripts/publish-scheduled.mjs)
  published: "2026-12-17",
  updated: "2026-12-17",
  icon: "▦",
};
export default meta;
