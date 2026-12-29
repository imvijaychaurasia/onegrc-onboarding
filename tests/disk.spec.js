const { test, expect } = require("@playwright/test"); const path = require("path");
/* A person who gets the folder as a ZIP opens index.html with a double click. */
test("the page works from the disk, too", async ({ page }) => {
  const bad = []; page.on("console", m => { if (m.type() === "error") bad.push(m.text()); }); page.on("pageerror", e => bad.push(String(e)));
  await page.goto("file://" + path.join(__dirname, "../index.html"));
  await page.locator("button.main").click();
  for (const [f, v] of [["name", "Asha"], ["role", "Founder"], ["email", "a@example.com"]]) await page.locator("#who-" + f).fill(v);
  await page.locator("button.main").click(); await page.locator("#q-legal_name").fill("Disk Ltd");
  await page.locator('nav a[href="#/finish"]').click();
  const d = page.waitForEvent("download"); await page.locator(".row .main").first().click(); expect((await d).suggestedFilename()).toContain("disk-ltd");
  expect(await page.evaluate(() => document.fonts.ready.then(() => document.fonts.check("16px 'Inter Variable'")))).toBe(true);
  expect(bad).toEqual([]);
});
