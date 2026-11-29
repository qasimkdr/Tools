import { test, expect } from "@playwright/test";

// Hand-verified values (docs/research/<slug>.md).
test("Blow-in insulation: 1,000 sq ft, 3.5 in old fiberglass → R-49 = 16.1 in, 1,342 cu ft; cellulose; bags; already done", async ({ page }) => {
  await page.goto("/blow-in-insulation-calculator/");
  await expect(page.getByTestId("depth")).toHaveText("16.1 in");
  await expect(page.getByTestId("vol")).toContainText("1,342 cu ft");
  await page.goto("/blow-in-insulation-calculator/?mat=cellulose");
  await expect(page.getByTestId("depth")).toHaveText("10.9 in");
  await page.goto("/blow-in-insulation-calculator/?cov=40&price=12");
  await expect(page.getByTestId("bags")).toHaveText("25");
  await expect(page.getByTestId("cost")).toHaveText("$300");
  await page.goto("/blow-in-insulation-calculator/?ed=20&tr=38");
  await expect(page.getByTestId("depth")).toHaveText("Already R-50");
});

test("Siding: sample house net 1,364 sq ft, 16 squares with 10% waste; pieces; no waste 14", async ({ page }) => {
  await page.goto("/siding-calculator/");
  await expect(page.getByTestId("net")).toHaveText("1,364 sq ft");
  await expect(page.getByTestId("squares")).toHaveText("16 squares");
  await expect(page.getByTestId("pieces")).toHaveText("361");
  await page.goto("/siding-calculator/?waste=0");
  await expect(page.getByTestId("squares")).toHaveText("14 squares");
});

test("Pond: 10×8×3 ft = 1,795 gal, liner 20 × 18 ft, pump 898 gal/h; round; metric", async ({ page }) => {
  await page.goto("/pond-calculator/");
  await expect(page.getByTestId("vol")).toHaveText("1,795 gal");
  await expect(page.getByTestId("liner")).toHaveText("20 × 18 ft");
  await expect(page.getByTestId("pump")).toContainText("898 gal/h");
  await page.goto("/pond-calculator/?sh=round&l=10&d=2");
  await expect(page.getByTestId("vol")).toHaveText("1,175 gal");
  await page.goto("/pond-calculator/?u=m&l=3&w=2&d=0.8&ov=0.5");
  await expect(page.getByTestId("vol")).toHaveText("4,800 L");
  await expect(page.getByTestId("liner")).toHaveText("5.6 × 4.6 m");
});

test("Odds/risk: 20/80 vs 10/90 → OR 2.25 (0.994–5.092), RR 2 (0.987–4.054), NNH 10, p 0.0516; zero cell", async ({ page }) => {
  await page.goto("/odds-risk-calculator/");
  await expect(page.getByTestId("or")).toHaveText("2.25");
  await expect(page.getByTestId("rr")).toHaveText("2");
  await expect(page.getByTestId("rrci")).toHaveText("0.987 – 4.054");
  await expect(page.getByTestId("nnt")).toHaveText("10");
  await expect(page.getByTestId("p")).toHaveText("0.0516");
  await page.goto("/odds-risk-calculator/?a=0");
  await expect(page.getByTestId("corr")).toBeVisible();
});

test("Time-lapse: 4 h event, 45 s at 24 fps → 13.33 s, 1,080 photos, 27 GB; clip mode 60 s; shooting time 30 min", async ({ page }) => {
  await page.goto("/time-lapse-photography-calculator/");
  await expect(page.getByTestId("out")).toHaveText("13.33 s");
  await expect(page.getByTestId("frames")).toHaveText("1,080");
  await expect(page.getByTestId("gb")).toHaveText("27 GB");
  await page.goto("/time-lapse-photography-calculator/?m=clip&eh=2&iv=5");
  await expect(page.getByTestId("out")).toHaveText("60 s");
  await expect(page.getByTestId("speed")).toHaveText("120×");
  await page.goto("/time-lapse-photography-calculator/?m=event&cs=30&fps=30&iv=2");
  await expect(page.getByTestId("out")).toHaveText("30 min 0 s");
});
