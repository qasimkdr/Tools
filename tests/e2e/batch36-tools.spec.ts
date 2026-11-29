import { test, expect } from "@playwright/test";

// Hand-verified values (docs/research/<slug>.md).
test("Pool shock: 15,000 gal 1→10 ppm = 1.73 lb cal-hypo, 1.08 gal liquid; breakpoint; dichlor CYA; CDC", async ({ page }) => {
  await page.goto("/pool-shock-calculator/");
  await expect(page.getByTestId("dose")).toHaveText("1.73 lb");
  await page.goto("/pool-shock-calculator/?p=liq125");
  await expect(page.getByTestId("dose")).toHaveText("1.08 gal");
  await page.goto("/pool-shock-calculator/?vm=rect&goal=breakpoint&fc=2&tc=3");
  await expect(page.getByTestId("dose")).toHaveText("2.21 lb");
  await page.goto("/pool-shock-calculator/?p=dichlor");
  await expect(page.getByTestId("cya")).toHaveText("+8.2 ppm");
  await page.goto("/pool-shock-calculator/?goal=cdc&fc=0");
  await expect(page.getByTestId("dose")).toHaveText("3.85 lb");
  await expect(page.getByTestId("cdcnote")).toContainText("28 hours");
  await page.goto("/pool-shock-calculator/?goal=breakpoint&fc=2&tc=2");
  await expect(page.getByTestId("result")).toContainText("No combined chlorine");
});

test("Subwoofer: 32×15×15 in, 0.75 in, 4 in port @34 Hz = 6.5 in, net 3.07 ft³; slot; wedge; T/S; Qtc; port speed", async ({ page }) => {
  await page.goto("/subwoofer-case-calculator/");
  await expect(page.getByTestId("gross")).toHaveText("3.22 ft³");
  await expect(page.getByTestId("portlen")).toHaveText("6.5 in");
  await expect(page.getByTestId("net")).toHaveText("3.07 ft³");
  await page.goto("/subwoofer-case-calculator/?pk=slot");
  await expect(page.getByTestId("portlen")).toHaveText("17.7 in");
  await page.goto("/subwoofer-case-calculator/?shp=wedge&d2=10&type=sealed&disp=0");
  await expect(page.getByTestId("gross")).toHaveText("2.62 ft³");
  await page.goto("/subwoofer-case-calculator/?sd=500&xm=12");
  await expect(page.getByTestId("vel")).toContainText("15.8 m/s");
  await page.goto("/subwoofer-case-calculator/?m=ts");
  await expect(page.getByTestId("vb")).toContainText("54.1 L");
  await expect(page.getByTestId("fbv")).toHaveText("28.7 Hz");
  await page.goto("/subwoofer-case-calculator/?m=ts&myb=40");
  await expect(page.getByTestId("myqtc")).toContainText("Qtc 0.6");
});

test("Acres per hour: 15 ft, 5 mph, 80% = 7.27 ac/h, 40 ac in 5 h 30 min; metric 2.88 ha/h; speed needed 6.9 mph", async ({ page }) => {
  await page.goto("/acres-per-hour-calculator/");
  await expect(page.getByTestId("rate")).toHaveText("7.27 ac/h");
  await expect(page.getByTestId("time")).toHaveText("5 h 30 min");
  await page.goto("/acres-per-hour-calculator/?cost=60");
  await expect(page.getByTestId("cost")).toContainText("$330");
  await page.goto("/acres-per-hour-calculator/?u=metric&w=4.5&sp=8");
  await expect(page.getByTestId("rate")).toHaveText("2.88 ha/h");
  await page.goto("/acres-per-hour-calculator/?m=speed&goal=10");
  await expect(page.getByTestId("rate")).toHaveText("6.9 mph");
});

test("K/D: 40/20 = 2.00, KDA 2.50, 10 kills to 2.5, 4 matches at 15/5; battle royale 2.67; zero deaths", async ({ page }) => {
  await page.goto("/kd-calculator/");
  await expect(page.getByTestId("kd")).toHaveText("2.00");
  await expect(page.getByTestId("kda")).toHaveText("2.50");
  await expect(page.getByTestId("need")).toContainText("10 without dying");
  await page.goto("/kd-calculator/?pk=15&pd=5");
  await expect(page.getByTestId("matches")).toContainText("4 at 15/5");
  await expect(page.getByTestId("projection")).toBeVisible();
  await page.goto("/kd-calculator/?k=120&d=45&m=50&w=5");
  await expect(page.getByTestId("brkd")).toHaveText("2.67");
  await page.goto("/kd-calculator/?d=0");
  await expect(page.getByTestId("kd")).toHaveText("40.00 (no deaths)");
});

test("Cow gestation: May 1 2026 + 283 = Feb 8 2027; Brahman Feb 18; reverse May 22; season Feb 8 – Apr 12", async ({ page }) => {
  await page.goto("/cow-gestation-calculator/?date=2026-05-01");
  await expect(page.getByTestId("due")).toHaveText("Monday, February 8, 2027");
  await page.goto("/cow-gestation-calculator/?date=2026-05-01&breed=brahman");
  await expect(page.getByTestId("due")).toHaveText("Thursday, February 18, 2027");
  await page.goto("/cow-gestation-calculator/?mode=reverse&due=2027-03-01");
  await expect(page.getByTestId("due")).toHaveText("Friday, May 22, 2026");
  await page.goto("/cow-gestation-calculator/?mode=season&bin=2026-05-01&bout=2026-07-03");
  await expect(page.getByTestId("season")).toHaveText("Feb 8, 2027 – Apr 12, 2027");
});
