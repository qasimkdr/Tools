export const faq = [
  { q: "How do you multiply two matrices?", a: "Each entry of the product is a row of the first matrix times a column of the second: multiply matching entries and add them. For [[1, 2], [3, 4]] × [[5, 6], [7, 8]], the top-left entry is 1·5 + 2·7 = 19 and the bottom-right is 3·6 + 4·8 = 50." },
  { q: "When can two matrices be multiplied?", a: "Only when the number of columns of the first equals the number of rows of the second. A 2 × 3 matrix times a 3 × 4 matrix gives a 2 × 4 matrix; a 2 × 3 times a 2 × 3 isn't defined." },
  { q: "Is matrix multiplication commutative?", a: "No. In general AB ≠ BA, and one product can exist when the other doesn't. With the example matrices, AB = [[19, 22], [43, 50]] but BA = [[23, 34], [31, 46]]. Use Swap A and B to compare." },
  { q: "How do you add or subtract matrices?", a: "Add or subtract the entries in the same position. Both matrices must have the same size; the result has that size too." },
  { q: "What is the transpose of a matrix?", a: "The matrix flipped over its main diagonal: rows become columns. A 2 × 3 matrix becomes 3 × 2, and entry (i, j) moves to (j, i)." },
  { q: "How do I raise a matrix to a power?", a: "Multiply the square matrix by itself: A³ = A × A × A. A⁰ is the identity matrix. For [[1, 2], [3, 4]], A³ = [[37, 54], [81, 118]]." },
  { q: "How do I find the inverse or determinant?", a: "Use the matrix inverse calculator, which finds the determinant and inverse of square matrices with exact fractions and Gauss–Jordan steps." },
];
