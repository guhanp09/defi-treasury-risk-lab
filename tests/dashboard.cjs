const assert = require("node:assert/strict");
const { pathToFileURL } = require("node:url");
const { resolve } = require("node:path");
const { chromium } = require("playwright");

async function check() {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_EXECUTABLE });
  try {
    const page = await browser.newPage({ viewport: { width: 1370, height: 960 } });
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    const demo = process.env.DEMO_URL || pathToFileURL(resolve("docs/index.html")).href;
    await page.goto(demo);
    assert.equal(await page.locator("#m-eligible").textContent(), "85");
    assert.match(await page.locator("#quote-rows").innerText(), /USDC · \$0\.99/);
    await page.locator("#position-rows button").first().click();
    assert.match(await page.locator("#position-detail").textContent(), /Weighted collateral/);
    await page.getByRole("button", { name: "Oracle quality incident", exact: true }).click();
    assert.equal(await page.locator("#m-unpriced").textContent(), "237");
    assert.equal(await page.locator("#m-eligible").textContent(), "Unknown");
    await page.getByRole("button", { name: "Market replay", exact: true }).click();
    await page.locator("#window-picker").selectOption("1");
    assert.equal(await page.locator("#history-rows tr").count(), 14);
    await page.getByRole("button", { name: "Stress frontier", exact: true }).click();
    assert.match(await page.locator("#frontier-breach").textContent(), /18%/);
    await page.setViewportSize({ width: 390, height: 844 });
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 390);
    await page.goto(new URL("?scenario=oracle", demo).href);
    assert.equal(await page.locator("#m-unpriced").textContent(), "237");
    await page.goto(new URL("?view=history", demo).href);
    assert.ok(await page.locator("#history").isVisible());
    assert.equal(await page.locator("#history-rows tr").count(), 14);
    await page.goto(new URL("?view=execution&case=thin", demo).href);
    assert.equal(await page.locator("#execution-eligible").innerText(), "85");
    assert.equal(await page.locator("#execution-fills").innerText(), "2");
    assert.match(await page.locator("#execution-lot").innerText(), /Close-factor rule[\s\S]*Venue proceeds/);
    await page.locator("#execution-case").selectOption("deep");
    assert.equal(await page.locator("#execution-fills").innerText(), "17");
    await page.locator("#execution-case").selectOption("grace");
    assert.equal(await page.locator("#execution-fills").innerText(), "0");
    assert.match(await page.locator("#execution-detail").innerText(), /grace period blocked/);
    assert.match(await page.locator("#execution-witness").innerText(), /12 local swap quotes matched/);
    assert.equal(await page.locator("#execution-grid td").count(), 18);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 390);
    assert.deepEqual(errors, []);
    console.log("Treasury workspace interaction and phone-width checks passed.");
  } finally {
    await browser.close();
  }
}

check().catch(error => { process.stderr.write(String(error) + "\n"); process.exitCode = 1; });
