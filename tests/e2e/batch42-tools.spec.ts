import { test, expect } from "@playwright/test";

// Hand-verified values (docs/research/<slug>.md).
test("Rate buydown: $400k at 7% 2-1 costs $9,323.18; 3-2-1; points break-even 61 months", async ({ page }) => {
  await page.goto("/rate-buydown-calculator/");
  await expect(page.getByTestId("cost")).toHaveText("$9,323.18");
  await expect(page.getByTestId("y1")).toHaveText("$2,147.29");
  await expect(page.getByTestId("full")).toHaveText("$2,661.21");
  await expect(page.getByTestId("pricecut")).toContainText("$62.03");
  await page.goto("/rate-buydown-calculator/?type=321");
  await expect(page.getByTestId("cost")).toHaveText("$18,341.76");
  await expect(page.getByTestId("y1")).toHaveText("$1,909.66");
  await page.goto("/rate-buydown-calculator/?type=custom&custom=4,2");
  await expect(page.getByTestId("fannie")).toBeVisible();
  await page.goto("/rate-buydown-calculator/?m=perm");
  await expect(page.getByTestId("ptcost")).toHaveText("$8,000");
  await expect(page.getByTestId("saving")).toHaveText("$132.94");
  await expect(page.getByTestId("breakeven")).toHaveText("61 months");
  await expect(page.getByTestId("net")).toHaveText("$3,167");
});

test("Mileage: 500 business miles at 76¢ = $380; odometer at 72.5¢; split-year trip log", async ({ page }) => {
  await page.goto("/mileage-calculator/");
  await expect(page.getByTestId("miles")).toHaveText("500");
  await expect(page.getByTestId("amount")).toHaveText("$380.00");
  await page.goto("/mileage-calculator/?per=2026a&dm=odo&o1=12000&o2=12150&rt=0&n=1");
  await expect(page.getByTestId("amount")).toHaveText("$108.75");
  await page.goto("/mileage-calculator/?mpg=25&gas=3.5");
  await expect(page.getByTestId("fuel")).toHaveText("$70.00");
  await page.goto("/mileage-calculator/?m=log");
  await expect(page.getByTestId("logtotal")).toHaveText("$121.62");
  await page.goto("/mileage-calculator/?pur=charity");
  await expect(page.getByTestId("amount")).toHaveText("$70.00");
});

test("Construction: feet-inch-fraction math, area, volume, metric, count and triangle", async ({ page }) => {
  await page.goto("/construction-calculator/");
  await expect(page.getByTestId("out")).toHaveText("13′ 11 1/4″");
  await expect(page.getByTestId("dft")).toHaveText("13.9375 ft");
  const go = (e: string) => page.goto(`/construction-calculator/?e=${encodeURIComponent(e)}`);
  await go(`16' − 5' 8 3/8"`); await expect(page.getByTestId("out")).toHaveText("10′ 3 5/8″");
  await go(`12' 3" × 4`); await expect(page.getByTestId("out")).toHaveText("49′ 0″");
  await go(`12' × 14'`); await expect(page.getByTestId("out")).toHaveText("168 sq ft");
  await go(`20' × 10' × 4"`); await expect(page.getByTestId("cuyd")).toHaveText("2.469 cu yd");
  await go(`3.5 m`); await expect(page.getByTestId("out")).toHaveText("11′ 5 13/16″");
  await go(`30' ÷ 16"`); await expect(page.getByTestId("ceil")).toHaveText("23");
  await go(`5' 6 + 2'`); await expect(page.getByTestId("out")).toHaveText("7′ 6″");
  await page.goto("/construction-calculator/?m=tri");
  await expect(page.getByTestId("diag")).toHaveText("13′ 5″");
  await expect(page.getByTestId("angle")).toHaveText("26.57°");
  await page.goto("/construction-calculator/?m=tri&k=rp&run=12%27&pitch=4");
  await expect(page.getByTestId("rise")).toHaveText("4′ 0″");
});

test("Draw length: 70 in wingspan = 28 in; 180 cm = 28.5 in; height 72 in = 29 in; AMO measured", async ({ page }) => {
  await page.goto("/draw-length-calculator/");
  await expect(page.getByTestId("dl")).toHaveText("28″");
  await expect(page.getByTestId("arrow")).toContainText("29″");
  await expect(page.getByTestId("alt")).toHaveText("27.5″");
  await page.getByRole("button", { name: "Metric (cm)" }).click();
  await expect(page.locator("#span")).toHaveValue("177.8");
  await page.goto("/draw-length-calculator/?u=cm&span=180");
  await expect(page.getByTestId("dl")).toHaveText("28.5″");
  await page.goto("/draw-length-calculator/?me=height&h=72&bow=recurve");
  await expect(page.getByTestId("dl")).toHaveText("29″");
  await expect(page.getByTestId("arrow")).toContainText("31″");
  await page.goto("/draw-length-calculator/?me=measured&ms=26.25");
  await expect(page.getByTestId("dl")).toHaveText("28″");
});

test("Cardiac output: 72 × 70 = 5.04 L/min, CI 2.64; EDV/ESV EF 58.3%; Fick 5.22", async ({ page }) => {
  await page.goto("/cardiac-output-calculator/");
  await expect(page.getByTestId("co")).toHaveText("5.04 L/min");
  await expect(page.getByTestId("bsa")).toHaveText("1.91 m²");
  await expect(page.getByTestId("ci")).toContainText("2.64 L/min/m²");
  await page.goto("/cardiac-output-calculator/?m=vol");
  await expect(page.getByTestId("ef")).toContainText("58.3%");
  await page.goto("/cardiac-output-calculator/?m=fick&vo2=250");
  await expect(page.getByTestId("co")).toHaveText("5.22 L/min");
  await expect(page.getByTestId("o2")).toHaveText("19.98 / 15.2 mL/dL");
  await page.goto("/cardiac-output-calculator/?m=fick");
  await expect(page.getByTestId("co")).toHaveText("4.98 L/min");
});
