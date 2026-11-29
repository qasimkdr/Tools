import { test, expect } from "@playwright/test";

// Hand-verified values (docs/research/<slug>.md).
test("Rucking: 180 lb + 30 lb, 3 mph, 1 h = 331 kcal; 6% grade 561; sand 574", async ({ page }) => {
  await page.goto("/rucking-calorie-calculator/");
  await expect(page.getByTestId("kcal")).toHaveText("331 kcal");
  await expect(page.getByTestId("unloaded")).toHaveText("295 kcal");
  await expect(page.getByTestId("extra")).toContainText("+36 kcal (12%)");
  await page.goto("/rucking-calorie-calculator/?g=6");
  await expect(page.getByTestId("kcal")).toHaveText("561 kcal");
  await page.goto("/rucking-calorie-calculator/?ter=sand");
  await expect(page.getByTestId("kcal")).toHaveText("574 kcal");
  await page.goto("/rucking-calorie-calculator/?pack=500");
  await expect(page.getByTestId("result")).toContainText("up to your body weight");
});

test("NJ tax: single $75k = $2,596; MFJ $120k 2 kids = $3,578.75; property tax; threshold", async ({ page }) => {
  await page.goto("/new-jersey-tax-calculator/");
  await expect(page.getByTestId("njtax")).toHaveText("$2,596");
  await expect(page.getByTestId("taxable")).toHaveText("$74,000");
  await expect(page.getByTestId("fed")).toHaveText("$7,670");
  await page.goto("/new-jersey-tax-calculator/?st=mfj&inc=120000&dep=2");
  await expect(page.getByTestId("steps")).toContainText("$3,578.75");
  await page.goto("/new-jersey-tax-calculator/?st=mfj&inc=120000&dep=2&pt=9000");
  await expect(page.getByTestId("steps")).toContainText("$3,081.50");
  await page.goto("/new-jersey-tax-calculator/?inc=9000");
  await expect(page.getByTestId("njtax")).toHaveText("$0");
  await expect(page.getByTestId("result")).toContainText("filing threshold");
  await page.goto("/new-jersey-tax-calculator/?buy=100");
  await expect(page.getByTestId("sales")).toContainText("$106.63");
});

test("Cake: $30 materials, 10% overhead, 4 h × $20, 30% markup = $146.90, $9.18/slice; margin $161.43", async ({ page }) => {
  await page.goto("/cake-pricing-calculator/");
  await expect(page.getByTestId("price")).toHaveText("$146.90");
  await expect(page.getByTestId("cost")).toHaveText("$113.00");
  await expect(page.getByTestId("perserving")).toHaveText("$9.18");
  await page.goto("/cake-pricing-calculator/?mode=margin");
  await expect(page.getByTestId("price")).toHaveText("$161.43");
  await page.goto("/cake-pricing-calculator/?kind=wedding");
  await expect(page.getByTestId("perserving")).toHaveText("$5.88");
});

test("Megawatt: 1 MW = 1,341.022 hp; 13.8 kV 1000 A pf 0.9 3-phase = 21.51207 MW; energy and homes", async ({ page }) => {
  await page.goto("/megawatt-calculator/");
  await expect(page.getByTestId("kw")).toHaveText("1,000 kW");
  await expect(page.getByTestId("hp")).toHaveText("1,341.022 hp");
  await page.goto("/megawatt-calculator/?m=vi");
  await expect(page.getByTestId("mw")).toHaveText("21.51207 MW");
  await page.goto("/megawatt-calculator/?m=energy");
  await expect(page.getByTestId("mw")).toHaveText("120 MWh");
  await page.goto("/megawatt-calculator/?m=energy&mw=1&hr=8760&cf=25");
  await expect(page.getByTestId("homes")).toHaveText("203");
  await expect(page.getByTestId("yearly")).toHaveText("2,190 MWh/yr");
});

test("Substitution: 2x+3y=12, x−y=1 → (3, 2); 3×3 → (1, 2, 3); no solution; parse error", async ({ page }) => {
  await page.goto("/substitution-calculator/");
  await expect(page.getByTestId("sol")).toHaveText("x = 3, y = 2");
  await expect(page.getByTestId("check")).toContainText("12 = 12 ✓");
  await expect(page.getByTestId("graph")).toBeVisible();
  const q = (o: Record<string, string>) => "?" + Object.entries(o).map(([k, v]) => `${k}=${encodeURIComponent(v)}`).join("&");
  await page.goto("/substitution-calculator/" + q({ n: "3", e1: "x + y + z = 6", e2: "2x - y + z = 3", e3: "x + 2y - z = 2" }));
  await expect(page.getByTestId("sol")).toHaveText("x = 1, y = 2, z = 3");
  await page.goto("/substitution-calculator/" + q({ e1: "2x + 4y = 8", e2: "x + 2y = 5" }));
  await expect(page.getByTestId("sol")).toHaveText("No solution");
  await page.goto("/substitution-calculator/" + q({ e1: "x/2 + 1/3y = 4", e2: "0.5x - y = -4" }));
  await expect(page.getByTestId("sol")).toHaveText("x = 4, y = 6");
  await page.goto("/substitution-calculator/" + q({ e1: "2x + 3y" }));
  await expect(page.getByTestId("result")).toContainText("exactly one = sign");
});
