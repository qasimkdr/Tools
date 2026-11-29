import { test, expect } from "@playwright/test";

// Hand-verified values (docs/research/<slug>.md).
test("Bra size: 32/36 in = 32D (UK 32D, EU 70D); 33/38 = 34D; cm 76/89 = 30DD; converter", async ({ page }) => {
  await page.goto("/bra-size-calculator/");
  await expect(page.getByTestId("us")).toHaveText("32D");
  await expect(page.getByTestId("uk")).toHaveText("32D");
  await expect(page.getByTestId("eu")).toHaveText("70D");
  await expect(page.getByTestId("sisters")).toContainText("30DD");
  await page.goto("/bra-size-calculator/?under=33&bust=38");
  await expect(page.getByTestId("us")).toHaveText("34D");
  await page.goto("/bra-size-calculator/?u=cm&under=76&bust=89");
  await expect(page.getByTestId("us")).toHaveText("30DD");
  await expect(page.getByTestId("eu")).toHaveText("65E");
  await page.goto("/bra-size-calculator/?cs=uk&cb=34&cc=6");
  await expect(page.getByTestId("convert")).toContainText("EU 75F");
});

test("OPS: 500 AB line = .377/.530/.907 Great, TB 265, OPS+ 147; direct entry", async ({ page }) => {
  await page.goto("/ops-calculator/");
  await expect(page.getByTestId("ops")).toHaveText(".907");
  await expect(page.getByTestId("obp")).toHaveText(".377");
  await expect(page.getByTestId("slg")).toHaveText(".530");
  await expect(page.getByTestId("tb")).toHaveText("265");
  await expect(page.getByTestId("grade")).toHaveText("Great");
  await page.goto("/ops-calculator/?lobp=0.320&lslg=0.410");
  await expect(page.getByTestId("plus")).toHaveText("147");
  await page.goto("/ops-calculator/?m=direct&obp=0.340&slg=0.400");
  await expect(page.getByTestId("ops")).toHaveText(".740");
  await expect(page.getByTestId("grade")).toHaveText("Average");
});

test("Octagon: side 5 = 120.71 area; from area 200 → side 6.4359; across flats 36 → side 14.9117", async ({ page }) => {
  await page.goto("/octagon-calculator/");
  await expect(page.getByTestId("area")).toHaveText("120.7107 in²");
  await expect(page.getByTestId("perim")).toHaveText("40 in");
  await page.goto("/octagon-calculator/?g=area&v=200&u=ft");
  await expect(page.getByTestId("side")).toHaveText("6.4359 ft");
  await page.goto("/octagon-calculator/?g=flats&v=36");
  await expect(page.getByTestId("side")).toHaveText("14.9117 in");
  await page.goto("/octagon-calculator/?cost=2");
  await expect(page.getByTestId("cost")).toHaveText("$241.42");
});

test("Matrix: [[1,2],[3,4]]×[[5,6],[7,8]] = [[19,22],[43,50]]; size error; transpose; power; fractions", async ({ page }) => {
  await page.goto("/matrix-calculator/");
  await expect(page.getByTestId("out")).toContainText("19");
  await expect(page.getByTestId("out")).toContainText("50");
  await expect(page.getByTestId("steps")).toContainText("1·5 + 2·7 = 19");
  await page.goto("/matrix-calculator/?b=1,2,3");
  await expect(page.getByTestId("result")).toContainText("number of columns of A must equal");
  await page.goto("/matrix-calculator/?op=power&n=3");
  await expect(page.getByTestId("out")).toContainText("118");
  await page.goto("/matrix-calculator/?op=transpose&a=1,2,3;4,5,6");
  await expect(page.getByTestId("size")).toHaveText("3 × 2 matrix");
  await page.goto("/matrix-calculator/?op=scalar&k=1/2");
  await expect(page.getByTestId("out")).toContainText("3/2");
});

test("Roth IRA: single $90k = $7,500; $160k = $4,000; MFJ 52 $250k = $1,720; over limit; 35-yr growth $1,109,351", async ({ page }) => {
  await page.goto("/roth-ira-calculator/");
  await expect(page.getByTestId("limit")).toHaveText("$7,500");
  await expect(page.getByTestId("balance")).toHaveText("$1,109,351");
  await expect(page.getByTestId("taxable")).toHaveText("$786,306");
  await page.goto("/roth-ira-calculator/?magi=160000&comp=200000");
  await expect(page.getByTestId("limit")).toHaveText("$4,000");
  await expect(page.getByTestId("elig")).toHaveText("Reduced (phase-out)");
  await page.goto("/roth-ira-calculator/?st=mfj&magi=250000&comp=300000&age=52");
  await expect(page.getByTestId("limit")).toHaveText("$1,720");
  await page.goto("/roth-ira-calculator/?magi=170000&comp=200000&c=7500");
  await expect(page.getByTestId("elig")).toHaveText("Not eligible to contribute");
  await expect(page.getByTestId("over")).toBeVisible();
});
