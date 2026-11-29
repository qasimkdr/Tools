import { test, expect } from "@playwright/test";

const q = (o: Record<string, string>) => "?" + Object.entries(o).map(([k, v]) => `${k}=${encodeURIComponent(v)}`).join("&");

// Hand-verified values (docs/research/<slug>.md).
test("TV height: 65 in, eye 42 = center 42, bottom 26.1; fireplace 50 → center 65.9, 11.3°; plate offset; 30° distance", async ({ page }) => {
  await page.goto("/tv-mounting-height-calculator/");
  await expect(page.getByTestId("center")).toHaveText("42 in");
  await expect(page.getByTestId("bottom")).toHaveText("26.1 in");
  await expect(page.getByTestId("hangle")).toHaveText("26.6°");
  await page.goto("/tv-mounting-height-calculator/?fp=50");
  await expect(page.getByTestId("center")).toHaveText("65.9 in");
  await expect(page.getByTestId("vangle")).toHaveText("11.3°");
  await page.goto("/tv-mounting-height-calculator/?off=10");
  await expect(page.getByTestId("plate")).toHaveText("36.1 in");
});

test("Cost basis: 3 lots total $4,760, avg $23.80; sell 120 @ $35 FIFO gain $1,588 (all long-term); average $1,339; split", async ({ page }) => {
  await page.goto("/basis-calculator/");
  await expect(page.getByTestId("basis")).toHaveText("$4,760.00");
  await expect(page.getByTestId("avg")).toHaveText("$23.8000");
  await expect(page.getByTestId("out")).toHaveText("$1,588.00");
  await expect(page.getByTestId("lt")).toHaveText("$1,588.00");
  await page.goto("/basis-calculator/?m=avg");
  await expect(page.getByTestId("out")).toHaveText("$1,339.00");
  await page.goto("/basis-calculator/?m=lifo");
  await expect(page.getByTestId("soldbasis")).toHaveText("$3,156.00");
  await page.goto("/basis-calculator/?split=2&qty=0");
  await expect(page.getByTestId("avg")).toHaveText("$11.9000");
  await page.goto("/basis-calculator/?qty=500");
  await expect(page.getByTestId("result")).toContainText("only own 200");
});

test("Numerical expression: 3 + 4 × (2 − 5)^2 = 39; 8 ÷ 2(2+2) = 16; −3^2 = −9; fractions 5/6; decimals 1.1; errors", async ({ page }) => {
  await page.goto("/numerical-expression-calculator/");
  await expect(page.getByTestId("out")).toHaveText("39");
  await expect(page.getByTestId("steps")).toContainText("Exponent: (−3) ^ 2 = 9");
  await page.goto("/numerical-expression-calculator/" + q({ e: "8 ÷ 2(2+2)" }));
  await expect(page.getByTestId("out")).toHaveText("16");
  await page.goto("/numerical-expression-calculator/" + q({ e: "-3^2" }));
  await expect(page.getByTestId("out")).toHaveText("−9");
  await page.goto("/numerical-expression-calculator/" + q({ e: "1/2 + 1/3" }));
  await expect(page.getByTestId("out")).toHaveText("5/6");
  await expect(page.getByTestId("dec")).toHaveText("0.833333333333");
  await page.goto("/numerical-expression-calculator/" + q({ e: "0.1 + 0.2 × 5" }));
  await expect(page.getByTestId("out")).toHaveText("1.1");
  await page.goto("/numerical-expression-calculator/" + q({ e: "5/0" }));
  await expect(page.getByTestId("result")).toContainText("Division by zero");
});

test("Stem and leaf: sample → 5 stems, median 31; decimals; negatives; back-to-back; split", async ({ page }) => {
  await page.goto("/stem-and-leaf-plot-generator/");
  await expect(page.getByTestId("plot")).toContainText("1 4 4 8");
  await expect(page.getByTestId("median")).toHaveText("31");
  await expect(page.getByTestId("key")).toContainText("1|2 = 12");
  await page.goto("/stem-and-leaf-plot-generator/" + q({ d: "1.2, 1.5, 2.3, 3.8" }));
  await expect(page.getByTestId("key")).toContainText("leaf unit 0.1");
  await page.goto("/stem-and-leaf-plot-generator/" + q({ d: "-12, -5, 3, 14" }));
  await expect(page.getByTestId("plot")).toContainText("−0");
  await page.goto("/stem-and-leaf-plot-generator/" + q({ two: "1", d2: "18, 22, 25, 30, 34, 40" }));
  await expect(page.getByTestId("nstems")).toContainText("19 values");
  await page.goto("/stem-and-leaf-plot-generator/?sp=2");
  await expect(page.getByTestId("nstems")).toContainText("9 stems");
});

test("Gear ratio: 12→36 = 3:1, 1500 → 500 RPM; compound 12:1; 60 mph 3.73 28 in = 2,687 RPM; 67 mph; axle 4.50; tire 31.5", async ({ page }) => {
  await page.goto("/gear-ratio-calculator/");
  await expect(page.getByTestId("out")).toHaveText("3 : 1");
  await expect(page.getByTestId("rpmout")).toHaveText("500 RPM");
  await page.goto("/gear-ratio-calculator/?a2=10&b2=40");
  await expect(page.getByTestId("out")).toHaveText("12 : 1");
  await page.goto("/gear-ratio-calculator/?m=car");
  await expect(page.getByTestId("out")).toHaveText("2,687 RPM");
  await page.goto("/gear-ratio-calculator/?m=car&solve=speed");
  await expect(page.getByTestId("out")).toHaveText("67 mph");
  await page.goto("/gear-ratio-calculator/?m=car&solve=axle&rpm=2000&mph=65&gear=0.63&tire=31");
  await expect(page.getByTestId("out")).toHaveText("4.5 : 1");
  await page.goto("/gear-ratio-calculator/?m=car&solve=tire&rpm=2000&mph=75&gear=0.67");
  await expect(page.getByTestId("out")).toHaveText("31.5 in");
  await expect(page.getByTestId("gears")).toBeVisible();
});
