import { expect, test } from "@playwright/test";
for (const locale of ["ko", "en"]) {
  test("Lit pagination " + locale, async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 780 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/" + locale + "/do-we-really-know-pagination");
    const element = page.locator("sim-pagination");
    await element.scrollIntoViewIfNeeded();
    await expect(element.locator("output")).toContainText("1  2  3");
    await element.locator("button").last().click();
    await expect(element.locator("output")).toContainText("4  5  6");
    await element.locator("input").first().press("Home");
    await expect(element.locator("output")).toContainText("11  12");
    await element.locator("button").nth(1).click();
    await expect(element.locator("output")).toContainText("1  2  3");
    await expect(element.locator("section")).toHaveJSProperty(
      "scrollWidth",
      await element.locator("section").evaluate((n) => n.clientWidth),
    );
    await element.locator("button").first().click();
    await expect(element.locator("output")).toContainText("4  5  6");
  });
}

test("only fetch Lit for a visible simulation and pause it offscreen", async ({ page }) => {
  const chunks: string[] = [];
  page.on("request", (request) => {
    if (/\/assets\/element-[\w-]+\.js/u.test(request.url())) chunks.push(request.url());
  });
  await page.goto("/en/beyond-beautiful-code");
  await expect(page.locator("[data-copy-article]").first()).toBeVisible();
  expect(chunks).toHaveLength(0);
  await page.goto("/en/showcase");
  const queue = page.locator("sim-queue");
  await queue.scrollIntoViewIfNeeded();
  await expect(queue.locator("svg")).toBeVisible();
  expect(chunks).toHaveLength(1);
  await queue.getByRole("button", { name: "Play" }).click();
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await expect(queue.getByRole("button", { name: "Play" })).toBeVisible();
  await page.goto("/en/building-calculator-engine");
  const calculator = page.locator("sim-calculator");
  await calculator.scrollIntoViewIfNeeded();
  await calculator.getByRole("slider", { name: "Timeline" }).press("End");
  await expect(calculator.locator("output")).toContainText("2 + 12 = 14");
});
test.describe("non-script fallback", () => {
  test.use({ javaScriptEnabled: false });
  test("keeps explanatory text in the document", async ({ page }) => {
    await page.goto("/en/throughput-and-latency");
    await expect(page.locator("sim-queue")).toContainText("worker");
  });
});
