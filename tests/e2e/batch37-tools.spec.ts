import { test, expect } from "@playwright/test";

const q = (o: Record<string, string>) => "?" + Object.entries(o).map(([k, v]) => `${k}=${encodeURIComponent(v)}`).join("&");

// Hand-verified values (docs/research/<slug>.md).
test("Exponent: 2^10 = 1,024; 2^100 exact; 8^(2/3) = 4; (−8)^(1/3) = −2; solve; simplify x^3·x^-5/x^2 = 1/x^4", async ({ page }) => {
  await page.goto("/exponent-calculator/");
  await expect(page.getByTestId("out")).toHaveText("1,024");
  await page.goto("/exponent-calculator/?n=100");
  await expect(page.getByTestId("exact")).toHaveText("1267650600228229401496703205376");
  await page.goto("/exponent-calculator/" + q({ b: "8", n: "2/3" }));
  await expect(page.getByTestId("out")).toHaveText("4");
  await page.goto("/exponent-calculator/" + q({ b: "-8", n: "1/3" }));
  await expect(page.getByTestId("out")).toHaveText("-2");
  await page.goto("/exponent-calculator/" + q({ b: "-4", n: "1/2" }));
  await expect(page.getByTestId("result")).toContainText("isn't a real number");
  await page.goto("/exponent-calculator/?m=exp");
  await expect(page.getByTestId("out")).toHaveText("10");
  await page.goto("/exponent-calculator/?m=base&n=4&r=81");
  await expect(page.getByTestId("out")).toHaveText("3");
  await page.goto("/exponent-calculator/?m=rules");
  await expect(page.getByTestId("out")).toHaveText("1 / x^4");
  await page.goto("/exponent-calculator/" + q({ m: "rules", ex: "(a^2)^-3 * a" }));
  await expect(page.getByTestId("out")).toHaveText("1 / a^5");
});

test("Plate rolling: ID 1000, t 10 = 3,173 mm; OD 48 in, 1/2 in = 149.226 in; 180°; weight; reverse", async ({ page }) => {
  await page.goto("/plate-rolling-calculator/");
  await expect(page.getByTestId("out")).toHaveText("3,173 mm");
  await expect(page.getByTestId("mass")).toContainText("373.6 kg");
  await page.goto("/plate-rolling-calculator/?u=in&d=48&ref=od&t=0.5&w=");
  await expect(page.getByTestId("out")).toHaveText("149.226 in");
  await page.goto("/plate-rolling-calculator/?ang=180");
  await expect(page.getByTestId("out")).toHaveText("1,586.5 mm");
  await page.goto("/plate-rolling-calculator/?m=dia&len=3000");
  await expect(page.getByTestId("out")).toHaveText("954.9 mm");
  await expect(page.getByTestId("id")).toHaveText("944.9 mm");
  await page.goto("/plate-rolling-calculator/?stock=2000");
  await expect(page.getByTestId("plates")).toContainText("2 (2 seams)");
});

test("Rim offset: 8 ET35 → 9 ET20 = +27.7 poke, −2.3 inner; spacer; ET0 → 4.5 in; 5.5 in → +25.4", async ({ page }) => {
  await page.goto("/rim-offset-calculator/");
  await expect(page.getByTestId("poke")).toHaveText("+27.7 mm");
  await expect(page.getByTestId("inner")).toHaveText("-2.3 mm");
  await page.goto("/rim-offset-calculator/?nw=8&net=35&sp=15");
  await expect(page.getByTestId("poke")).toHaveText("+15 mm");
  await page.goto("/rim-offset-calculator/?m=convert");
  await expect(page.getByTestId("conv")).toHaveText("4.5 in");
  await page.goto("/rim-offset-calculator/?m=convert&dir=bs2et&bs=5.5");
  await expect(page.getByTestId("conv")).toHaveText("25.4 mm");
});

test("VAT: add 20% to £100 = £120; remove from £100 = £83.33; rate from 80/96 = 20%; invoice £156; Germany", async ({ page }) => {
  await page.goto("/vat-calculator/");
  await expect(page.getByTestId("out")).toHaveText("£120.00");
  await page.goto("/vat-calculator/?m=remove");
  await expect(page.getByTestId("out")).toHaveText("£83.33");
  await expect(page.getByTestId("vat")).toHaveText("£16.67");
  await page.goto("/vat-calculator/?m=rate&net=80&gross=96");
  await expect(page.getByTestId("out")).toHaveText("20%");
  await page.goto("/vat-calculator/?m=items");
  await expect(page.getByTestId("out")).toHaveText("£156.00");
  await page.goto("/vat-calculator/" + q({ c: "de", rate: "19", cur: "€", amt: "250" }));
  await expect(page.getByTestId("out")).toHaveText("€297.50");
});

test("Speed: 300 km in 5 h = 60 km/h; distance 65 mph × 3:30 = 227.5 mi; time 240 km @ 80 = 3:00:00 + ETA; average 80 km/h", async ({ page }) => {
  await page.goto("/speed-calculator/");
  await expect(page.getByTestId("out")).toHaveText("60 km/h");
  await expect(page.getByTestId("mph")).toHaveText("37.28");
  await expect(page.getByTestId("pacekm")).toHaveText("1:00");
  await page.goto("/speed-calculator/?m=distance&v=65&su=mph&t=3:30:00&du=mi");
  await expect(page.getByTestId("out")).toHaveText("227.5 miles");
  await page.goto("/speed-calculator/?m=time&d=240&v=80&start=09:15");
  await expect(page.getByTestId("out")).toHaveText("3:00:00");
  await expect(page.getByTestId("eta")).toHaveText("12:15");
  await page.goto("/speed-calculator/?m=avg");
  await expect(page.getByTestId("out")).toHaveText("80 km/h");
});
