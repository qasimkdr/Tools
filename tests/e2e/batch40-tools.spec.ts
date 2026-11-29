import { test, expect } from "@playwright/test";

const q = (o: Record<string, string>) => "?" + Object.entries(o).map(([k, v]) => `${k}=${encodeURIComponent(v)}`).join("&");

// Hand-verified values (docs/research/<slug>.md).
test("Euler: y'=x+y, y(0)=1, h=0.1 → y(1) ≈ 3.187485; Heun 3.428162; RK4 3.436559; exact error", async ({ page }) => {
  await page.goto("/eulers-method-calculator/");
  await expect(page.getByTestId("y")).toHaveText("3.187485");
  await expect(page.getByTestId("y-heun")).toHaveText("3.428162");
  await expect(page.getByTestId("y-rk4")).toHaveText("3.436559");
  await expect(page.getByTestId("steps")).toContainText("y1 = y0 + h·f(x0, y0) = 1 + 0.1·1 = 1.1");
  await page.goto("/eulers-method-calculator/" + q({ ex: "2e^x - x - 1" }));
  await expect(page.getByTestId("exact")).toHaveText("3.436564");
  await expect(page.getByTestId("error")).toContainText("0.249079");
  await page.goto("/eulers-method-calculator/" + q({ f: "x +" }));
  await expect(page.getByTestId("result")).toContainText("ends too early");
});

test("Prop slip: 24 in, 6000 RPM, 2:1, 60 mph = 12% (theo 68.18); speed at slip; pitch needed", async ({ page }) => {
  await page.goto("/prop-slip-calculator/");
  await expect(page.getByTestId("out")).toHaveText("12%");
  await expect(page.getByTestId("theo")).toHaveText("68.18 mph");
  await page.goto("/prop-slip-calculator/?m=speed&pitch=21&rpm=5500&gear=1.86&slip=10");
  await expect(page.getByTestId("out")).toHaveText("52.9 mph");
  await page.goto("/prop-slip-calculator/?m=pitch&spd=45&rpm=5800&gear=2&slip=12");
  await expect(page.getByTestId("out")).toHaveText("18.6 in");
});

test("RC filter: 1 kΩ, 1 µF = 159.2 Hz, τ 1 ms; C for 1 kHz with 10 kΩ = 15.92 nF; 10×fc −20 dB; 2 stages", async ({ page }) => {
  await page.goto("/rc-filter-calculator/");
  await expect(page.getByTestId("out")).toHaveText("159.2 Hz");
  await expect(page.getByTestId("tau")).toHaveText("1 ms");
  await page.goto("/rc-filter-calculator/?m=c&r=10&f=1");
  await expect(page.getByTestId("out")).toHaveText("15.92 nF");
  await page.goto("/rc-filter-calculator/?ft=1591.55");
  await expect(page.getByTestId("atf")).toContainText("-20.04 dB");
  await page.goto("/rc-filter-calculator/?n=2");
  await expect(page.getByTestId("feff")).toHaveText("102.4 Hz");
});

test("Probability: 0.5 & 0.4 independent → and 20%, or 70%; exclusive; repeated 1/6 × 4 = 51.7747%; single", async ({ page }) => {
  await page.goto("/probability-calculator/");
  await expect(page.getByTestId("union")).toHaveText("70%");
  await expect(page.getByTestId("both")).toHaveText("20%");
  await expect(page.getByTestId("neither")).toHaveText("30%");
  await page.goto("/probability-calculator/?a=0.3&b=0.2&rel=exclusive");
  await expect(page.getByTestId("union")).toHaveText("50%");
  await page.goto("/probability-calculator/?m=repeat");
  await expect(page.getByTestId("atleast")).toHaveText("51.7747%");
  await page.goto("/probability-calculator/" + q({ a: "25%", b: "1/2", rel: "joint", x: "0.4" }));
  await expect(page.getByTestId("result")).toContainText("aren't consistent");
  await page.goto("/probability-calculator/?m=single&fav=13&tot=52");
  await expect(page.getByTestId("single")).toHaveText("25%");
});

test("Pension: 30 yrs × 2% × $75k = $45,000; COLA 2% 25 yrs total $1,441,363; PV $811,951; lump $700k → 6.55%", async ({ page }) => {
  await page.goto("/pension-calculator/");
  await expect(page.getByTestId("annual")).toHaveText("$45,000");
  await expect(page.getByTestId("monthly")).toHaveText("$3,750");
  await expect(page.getByTestId("total")).toHaveText("$1,441,363");
  await expect(page.getByTestId("pv")).toHaveText("$811,951");
  await page.goto("/pension-calculator/?lump=700000");
  await expect(page.getByTestId("irr")).toHaveText("6.55%");
  await page.goto("/pension-calculator/?red=10");
  await expect(page.getByTestId("annual")).toHaveText("$40,500");
});
