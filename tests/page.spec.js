const { test, expect } = require("@playwright/test");
const fs = require("fs"), path = require("path"), vm = require("vm");
const URL0 = "http://localhost:8123/index.html";
const box = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(__dirname, "../questions.js"), "utf8"), box);
const DEF = box.window.ONB, L = require("../logic.js"), T = DEF.texts, Q = Object.fromEntries(L.questions(DEF).map(q => [q.id, q]));
const HOSTILE = `=HYPERLINK("x")"><img src=x onerror="window.hit=1"><script>window.hit=1</script>'; DROP`;

/* Nothing may leave the page, and no text may run: held in every test. */
test.beforeEach(async ({ page }) => {
  page.bad = [];
  page.on("request", r => { if (!/^(http:\/\/localhost:8123\/|blob:http:\/\/localhost:8123\/)/.test(r.url()) || r.method() !== "GET") page.bad.push(r.url()); });
  page.on("console", m => { if (m.type() === "error") page.bad.push(m.text()); });
  page.on("pageerror", e => page.bad.push(String(e)));
});
test.afterEach(async ({ page, context }) => {
  expect(page.bad).toEqual([]);
  expect(await page.evaluate(() => window.hit)).toBeUndefined();
  expect(await context.cookies()).toEqual([]);
});

async function begin(page, who = ["Asha Rao", "Founder", "asha@example.com"]) {
  await page.goto(URL0);
  await page.getByRole("button", { name: T.start_button, exact: true }).click();
  await iAm(page, who);
}
async function iAm(page, [n, r, e]) {
  await page.getByLabel(T.who_name).fill(n); await page.getByLabel(T.who_role).fill(r); await page.getByLabel(T.who_email).fill(e);
  await page.getByRole("button", { name: T.who_go }).click();
  await expect(page.locator(".q").first()).toBeVisible();
}
const at = (page, id) => page.locator(`[data-q="${id}"]`);
const pick = (page, id, ...v) => Promise.all([]).then(async () => { for (const x of v) await page.locator(`#q-${id}-${x}`).check(); });
const go = async (page, group) => { await page.locator(`nav a[href="#/part/${group}"]`).click(); await expect(page.locator("h1")).toHaveText(DEF.groups.find(g => g.id === group).title); };
const next = async page => { await page.locator(".row .main").click(); };
async function get(page, name) {
  const [d] = await Promise.all([page.waitForEvent("download"), page.getByRole("button", { name, exact: true }).click()]);
  return { name: d.suggestedFilename(), text: fs.readFileSync(await d.path(), "utf8") };
}
function readCsv(t) {
  const out = []; let row = [], c = "", q = false; t = t.replace(/^\uFEFF/, "");
  for (let i = 0; i < t.length; i++) {
    if (q) { if (t[i] === '"') { if (t[i + 1] === '"') { c += '"'; i++; } else q = false; } else c += t[i]; }
    else if (t[i] === '"') q = true; else if (t[i] === ",") { row.push(c); c = ""; }
    else if (t[i] === "\r") { row.push(c); out.push(row); row = []; c = ""; i++; } else c += t[i];
  }
  return out;
}
const group = id => DEF.groups.find(g => g.questions.some(q => q.id === id)).id;
const answersFor = {
  cloud: { industry: "software", countries: ["us"], deployment: "hosted", hosting: "cloud" },
  bank: { industry: "bank", countries: ["in"], deployment: "installed", hosting: "own" },
  both: { industry: "health", countries: ["eu"], deployment: "hosted", hosting: "both" },
};
/* What a branch asks, worked out here from the rules by hand of the test, not by the page. */
const see = async page => { const l = []; for (const a of await page.locator("nav a[href*=part]").all()) { await a.click(); await expect(a).toHaveAttribute("aria-current", "step"); l.push(...await page.locator(".q").evaluateAll(n => n.map(x => x.dataset.q))); } return l; };

for (const [name, set] of Object.entries(answersFor)) test(`branch ${name}: from the first to the last part, each question asked is in the CSV once`, async ({ page }) => {
  await begin(page);
  for (const [id, v] of Object.entries(set)) { await go(page, group(id)); await pick(page, id, ...[].concat(v)); }
  const seen = await see(page);
  const has = id => seen.includes(id);
  expect([has("server_os"), has("smtp"), has("sites"), has("aws_accounts"), has("clouds"), has("frameworks_in"), has("frameworks_fin"), has("frameworks_eu"), has("gstin")]).toEqual({
    cloud: [false, false, false, false, true, false, false, false, false],
    bank: [true, true, true, false, false, true, true, false, true],
    both: [false, false, true, false, true, false, false, true, false] }[name]);
  await go(page, DEF.groups[0].id);
  for (let i = 0; i < 12 && !page.url().endsWith("finish"); i++) { const u = page.url(); await next(page); await expect(page).not.toHaveURL(u); }
  await expect(page.locator("h1")).toHaveText(T.review_title);
  const rows = readCsv((await get(page, T.download_csv)).text);
  expect(rows.slice(2).map(r => r[1])).toEqual(seen);
  expect(rows.every(r => r.length === 9)).toBe(true);
  expect(rows.find(r => r[1] === "news_marketing")[4]).toBe("no");
  expect(rows.find(r => r[1] === "industry").slice(5, 8)).toEqual(["Asha Rao", "Founder", "asha@example.com"]);
});

test("every question can be answered, and every answer arrives", async ({ page }) => {
  await begin(page);
  const want = {};
  for (const g of DEF.groups) {
    if (!await page.locator(`nav a[href="#/part/${g.id}"]`).count()) continue;
    await go(page, g.id);
    /* Every option of a "many" is ticked, so all branches behind it open; a "one" takes the choice that opens the most. */
    const one = { industry: "bank", deployment: "installed", hosting: "both", residency: "yes", regions: "some", reporting: "yes", audit_cycle: "own", onegrc_name: "own" };
    for (const q of g.questions) {
      if (!await at(page, q.id).count()) { want[q.id] = null; continue; }
      if (q.type === "one") { const v = one[q.id] || q.options[0].value; await pick(page, q.id, v); want[q.id] = v; }
      else if (q.type === "many") { await pick(page, q.id, ...q.options.map(o => o.value)); want[q.id] = q.options.map(o => o.value).join("; "); if (q.options.some(o => o.other)) await page.locator(`#q-${q.id}-which`).fill("Another one"); }
      else if (q.type === "consent") { await expect(page.locator(`#q-${q.id}`)).not.toBeChecked(); await page.locator(`#q-${q.id}`).check(); want[q.id] = "yes"; }
      else { const v = { number: "7", email: "it@example.com", date: "2027-02-01" }[q.type] || "Text " + q.number; await page.locator(`#q-${q.id}`).fill(v); want[q.id] = v; }
      await expect(at(page, q.id).locator(".fault")).toHaveText("");
    }
  }
  await page.locator('nav a[href="#/finish"]').click();
  await expect(page.locator(".note")).toHaveCount(0);
  const rows = readCsv((await get(page, T.download_csv)).text), plain = (await get(page, T.download_text)).text;
  for (const [id, v] of Object.entries(want)) {
    const r = rows.find(x => x[1] === id);
    if (v === null) expect(r, id).toBeUndefined(); else { expect(r[4], id).toBe(v); expect(r[5], id).toBe("Asha Rao"); expect(plain).toContain(Q[id].label); }
  }
  expect(Object.entries(want).filter(([, v]) => v === null).map(([id]) => id)).toEqual([]);
});

test("a hostile text in every field stays a text, in the page, both files and a file opened again", async ({ page }) => {
  await begin(page, [HOSTILE, HOSTILE, "a@example.com"]);
  await pick(page, "industry", "bank"); await pick(page, "countries", ...Q.countries.options.map(o => o.value));
  const other = `=1+1<b>`; await page.locator("#q-countries-which").fill(other);
  await go(page, group("deployment")); await pick(page, "deployment", "installed"); await pick(page, "hosting", "both"); await pick(page, "residency", "yes");
  const filled = [];
  for (const g of DEF.groups) {
    if (!await page.locator(`nav a[href="#/part/${g.id}"]`).count()) continue;
    await go(page, g.id);
    for (const q of g.questions) if (["text", "longtext"].includes(q.type) && await at(page, q.id).count()) { await page.locator(`#q-${q.id}`).fill(HOSTILE); filled.push(q.id); }
  }
  expect(filled.length).toBeGreaterThan(12);
  await page.locator('nav a[href="#/finish"]').click();
  await expect(page.locator("dd img, dd script, dd b")).toHaveCount(0);
  await expect(page.locator("dl")).toContainText([/onerror/]);
  const csv = readCsv((await get(page, T.download_csv)).text);
  for (const r of csv) for (const c of r) expect(c).not.toMatch(/^\s*[=+\-@]/);
  for (const id of filled) expect(csv.find(r => r[1] === id)[3]).toBe("'" + HOSTILE);
  const f = await get(page, T.save);
  expect(f.name).toMatch(/^onegrc-onboarding-[a-z0-9-]+\.json$/);
  page.on("dialog", d => d.accept());
  await page.goto(URL0);
  await page.locator("input[type=file]").setInputFiles({ name: "x.json", mimeType: "application/json", buffer: Buffer.from(f.text) });
  await expect(page.locator("h1")).toHaveText(T.who_title);
  await iAm(page, ["Ravi", "IT", "r@example.com"]);
  await expect(page.locator("#q-legal_name")).toHaveValue(HOSTILE);
});

test("the founder saves, the IT lead opens the file on another machine and goes on; each answer keeps its name", async ({ page, browser }) => {
  await begin(page);
  await page.locator("#q-legal_name").fill("Müller & Söhne");
  await page.locator("#q-brand").fill("Before");
  await go(page, group("laptops_windows")); await page.locator("#q-laptops_windows-unknown").check();
  const f = await get(page, T.save);
  expect(f.name).toMatch(/^onegrc-onboarding-mu-ller-so-hne-|^onegrc-onboarding-muller-sohne-/);
  const other = await (await browser.newContext({ acceptDownloads: true })).newPage();
  await other.goto(URL0);
  await other.locator("input[type=file]").setInputFiles({ name: f.name, mimeType: "application/json", buffer: Buffer.from(f.text) });
  await expect(other.locator(".note")).toContainText("Asha Rao");
  await iAm(other, ["Ravi Iyer", "IT lead", "ravi@example.com"]);
  await expect(other.locator("#q-legal_name")).toHaveValue("Müller & Söhne");
  await other.locator("#q-brand").fill("After");
  await expect(at(other, "brand").locator(".by")).toContainText("Ravi Iyer");
  await go(other, group("laptops_windows"));
  await expect(other.locator("#q-laptops_windows-unknown")).toBeChecked(); await expect(other.locator("#q-laptops_windows")).toBeDisabled();
  await other.locator("#q-servers_linux").fill("0");
  await other.locator('nav a[href="#/finish"]').click();
  const rows = Object.fromEntries(readCsv((await get(other, T.download_csv)).text).map(r => [r[1], r]));
  expect(rows.legal_name[5]).toBe("Asha Rao"); expect(rows.brand[3]).toBe("After"); expect(rows.brand[5]).toBe("Ravi Iyer");
  expect(rows.laptops_windows.slice(3, 6)).toEqual([T.unknown, "unknown", "Asha Rao"]);
  expect(rows.servers_linux[4]).toBe("0"); expect(rows.laptops_mac[4]).toBe("");
  await other.context().close();
});

test("the draft comes back after the tab was closed, and goes when it is deleted", async ({ page }) => {
  await begin(page);
  await page.locator("#q-legal_name").fill("Kept Ltd");
  await page.goto("about:blank"); await page.goto(URL0);
  await page.getByRole("button", { name: T.go_on }).click();
  await iAm(page, ["Asha Rao", "Founder", "asha@example.com"]);
  await expect(page.locator("#q-legal_name")).toHaveValue("Kept Ltd");
  page.on("dialog", d => d.accept());
  await page.goto(URL0); await page.getByRole("button", { name: T.clear }).click();
  await expect(page.getByRole("button", { name: T.start_button, exact: true })).toBeVisible();
  expect(await page.evaluate(() => localStorage.length)).toBe(0);
});

test("one click on the list of parts is enough, straight from a field", async ({ page }) => {
  await begin(page); await page.locator("#q-legal_name").pressSequentially("Click Ltd");
  const b = await page.locator('nav a[href="#/part/computers"]').boundingBox();
  await page.mouse.move(b.x + 40, b.y + 10); await page.mouse.down(); await page.waitForTimeout(80); await page.mouse.up();
  await expect(page.locator("h1")).toHaveText(DEF.groups.find(g => g.id === "computers").title);
});

test("a choice question has its line and no gap, like the others", async ({ page }) => {
  await begin(page);
  const gap = id => at(page, id).evaluate(n => { const q = n.getBoundingClientRect(), t = n.querySelector(".title").getBoundingClientRect(), b = n.querySelector(".body").getBoundingClientRect(); return [Math.round(t.top - q.top), Math.round(b.top - t.bottom)]; });
  expect(await gap("industry")).toEqual(await gap("incorporated"));
});

test("a wrong file changes nothing", async ({ page }) => {
  await begin(page); await page.locator("#q-legal_name").fill("Stays Ltd"); await page.waitForTimeout(500);
  await page.goto(URL0);
  await page.locator("input[type=file]").setInputFiles({ name: "x.json", mimeType: "application/json", buffer: Buffer.from('{"a":1}') });
  await expect(page.locator(".note.bad")).toHaveText(T.open_bad);
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem("onegrc-onboarding-draft")).answers.legal_name.v)).toBe("Stays Ltd");
});

test("a key and a person's PAN are not kept, and the page says so", async ({ page }) => {
  await begin(page); await pick(page, "countries", "in");
  await page.locator("#q-brand").fill("password: hunter2"); await expect(at(page, "brand").locator(".fault")).toHaveText(T.err_secret);
  await page.locator("#q-gstin").fill("27ABCPK1234F1Z5"); await expect(at(page, "gstin").locator(".fault")).toHaveText(T.err_pan);
  await page.waitForTimeout(500);
  const kept = await page.evaluate(() => localStorage.getItem("onegrc-onboarding-draft"));
  expect(kept).not.toContain("hunter2"); expect(kept).not.toContain("ABCPK1234F");
  await page.locator("#q-gstin").fill("27AAACB1234F1Z5"); await expect(at(page, "gstin").locator(".fault")).toHaveText("");
});

test("a wrong number holds back the files, an open question does not", async ({ page }) => {
  await begin(page);
  await page.locator('nav a[href="#/finish"]').click();
  await expect(page.locator(".note")).toContainText(Q.legal_name.label); await expect(page.getByRole("button", { name: T.download_csv })).toBeEnabled();
  await go(page, group("laptops_mac")); await page.locator("#q-laptops_mac").fill("about 20"); await page.locator("#q-laptops_mac").blur();
  await expect(at(page, "laptops_mac").locator(".fault")).toHaveText(T.err_number);
  await page.locator('nav a[href="#/finish"]').click();
  await expect(page.getByRole("button", { name: T.download_csv })).toBeDisabled(); await expect(page.locator(".note.bad a")).toHaveText([`${Q.laptops_mac.number} ${Q.laptops_mac.label}`]);
  await expect(page.locator(".note.bad li")).toContainText(T.err_number);
  await expect(page.getByText(T.finish_missing)).toHaveCount(0);
  await page.getByRole("link", { name: `${T.review_change}: ${Q.laptops_mac.number}` }).click();
  await expect(page.locator("#q-laptops_mac")).toBeFocused();
});

test("an open question that we need is one click away", async ({ page }) => {
  await begin(page); await page.locator('nav a[href="#/finish"]').click();
  await page.locator(".note").getByRole("link", { name: Q.headcount.label }).click();
  await expect(page.locator("#q-headcount")).toBeFocused();
});

test("the keyboard alone, from the start to a file", async ({ page }) => {
  await page.goto(URL0);
  const tabTo = async (what, max = 150) => { for (let i = 0; i < max; i++) { if (await page.evaluate(s => !!document.activeElement && document.activeElement.matches(s), what)) return; await page.keyboard.press("Tab"); } throw new Error("no way by Tab to " + what); };
  await page.keyboard.press("Tab"); await expect(page.locator("#skip")).toBeFocused();
  await tabTo("button.main"); await page.keyboard.press("Enter");
  await expect(page.locator("h1")).toBeFocused();
  await tabTo("#who-name"); await page.keyboard.type("Asha"); await page.keyboard.press("Tab"); await page.keyboard.type("Founder"); await page.keyboard.press("Tab"); await page.keyboard.type("a@example.com"); await page.keyboard.press("Enter");
  await expect(page.locator("h1")).toHaveText(DEF.groups[0].title); await expect(page.locator("h1")).toBeFocused();
  await tabTo("#q-legal_name"); await page.keyboard.type("Keys Ltd");
  await tabTo("#q-industry-bank"); await page.keyboard.press("ArrowDown"); await expect(page.locator("#q-industry-nbfc")).toBeChecked(); await expect(page.locator("#q-industry-nbfc")).toBeFocused();
  await tabTo("#q-countries-in"); await page.keyboard.press("Space"); await expect(page.locator("#q-countries-in")).toBeFocused(); await expect(at(page, "gstin")).toBeVisible();
  await tabTo(".row .main"); await page.keyboard.press("Enter"); await expect(page.locator("h1")).toHaveText(DEF.groups[1].title);
  await page.evaluate(() => document.querySelector("nav a[href='#/finish']").focus()); await page.keyboard.press("Enter"); await expect(page.locator("h1")).toHaveText(T.review_title);
  await tabTo(".row .main", 300); const d = page.waitForEvent("download"); await page.keyboard.press("Enter"); expect((await d).suggestedFilename()).toMatch(/^onegrc-onboarding-keys-ltd-.*csv$/);
});

test("a file saved with version 1 opens whole, and the page says nothing wrong", async ({ page }) => {
  const by = { by: 0, at: "2026-12-29T16:00:00Z" }, old = { legal_name: { v: "Old Ltd", ...by }, laptops_windows: { u: true, ...by }, frameworks: { v: ["soc2"], ...by }, next_audit_date: { v: "2027-02-01", ...by }, reporting: { v: "yes", ...by }, reporting_which: { v: "CERT-In, 6 hours", ...by }, frequency: { v: "daily", ...by }, other: { v: "Hello", ...by }, news_releases: { v: true, ...by } };
  await page.goto(URL0);
  await page.locator("input[type=file]").setInputFiles({ name: "x.json", mimeType: "application/json", buffer: Buffer.from(JSON.stringify({ format: "onegrc-onboarding", version: "1", saved: by.at, people: [{ name: "Asha Rao", role: "Founder", email: "asha@example.com" }], answers: old })) });
  await expect(page.locator(".note")).toContainText("Asha Rao"); await expect(page.locator(".note.bad")).toHaveCount(0);
  await iAm(page, ["Asha Rao", "Founder", "asha@example.com"]); await page.locator('nav a[href="#/finish"]').click();
  await expect(page.locator(".note.bad")).toHaveCount(0); await expect(page.locator(".note")).toContainText(Q.fiscal_year.label);
  const rows = Object.fromEntries(readCsv((await get(page, T.download_csv)).text).map(r => [r[1], r[4]]));
  expect(rows).toMatchObject({ form: DEF.version, legal_name: "Old Ltd", laptops_windows: "unknown", frameworks: "soc2", next_audit_date: "2027-02-01", reporting_which: "CERT-In, 6 hours", frequency: "daily", other: "Hello", news_releases: "yes", fiscal_year: "" });
});

test("a file saved with version 2 opens whole, with the numbers of today", async ({ page }) => {
  const by = { by: 0, at: "2026-12-30T04:00:00Z" }, old = { legal_name: { v: "Two Ltd", ...by }, deployment: { v: "installed", ...by }, hosting: { v: "own", ...by }, snmp: { v: "some", ...by }, virtualisation: { v: ["kvm"], ...by }, tools: { v: ["edr"], ...by }, tools_names: { v: "Defender", ...by }, webapps: { v: "4", ...by }, publicips: { v: "9", ...by }, fiscal_year: { v: "apr", ...by } };
  await page.goto(URL0);
  await page.locator("input[type=file]").setInputFiles({ name: "x.json", mimeType: "application/json", buffer: Buffer.from(JSON.stringify({ format: "onegrc-onboarding", version: "2", saved: by.at, people: [{ name: "Asha Rao", role: "Founder", email: "asha@example.com" }], answers: old })) });
  await expect(page.locator(".note")).toContainText("Asha Rao"); await expect(page.locator(".note.bad")).toHaveCount(0);
  await iAm(page, ["Asha Rao", "Founder", "asha@example.com"]); await page.locator('nav a[href="#/finish"]').click();
  await expect(page.locator(".note.bad")).toHaveCount(0);
  const rows = Object.fromEntries(readCsv((await get(page, T.download_csv)).text).map(r => [r[1], r]));
  for (const [id, a] of Object.entries(old)) { expect(rows[id][4], id).toBe([].concat(a.v).join("; ")); expect(rows[id][0], id).toBe(Q[id].number); }
  expect(rows.netmodels[4]).toBe(""); expect(rows.front[4]).toBe("");
});

test("the certificate and the DNS record are asked for an own name or an own server alone", async ({ page }) => {
  await begin(page); await go(page, "deployment");
  const seen = async (...n) => { for (const [i, id] of ["onegrc_name_wish", "onegrc_cert", "dns_contact"].entries()) await expect(at(page, id), id).toHaveCount(n[i]); };
  await seen(0, 0, 0);
  await pick(page, "deployment", "hosted"); await pick(page, "onegrc_name", "onegrc"); await seen(1, 0, 0);
  await pick(page, "onegrc_name", "own"); await seen(1, 1, 1);
  await pick(page, "onegrc_name", "unsure"); await seen(0, 0, 0);
  await pick(page, "deployment", "installed"); await seen(0, 1, 1);
});

test("the start page says how many questions must be answered, and the form asks as many", async ({ page }) => {
  await page.goto(URL0); const said = (await page.locator("main ul li").first().textContent()).match(/\d+/g).map(Number);
  await begin(page); const need = () => page.locator(".need").count();
  const required = async () => { let n = 0; for (const a of await page.locator("nav a[href*=part]").all()) { await a.click(); await expect(a).toHaveAttribute("aria-current", "step"); n += await need(); } return n; };
  const least = await required(); await go(page, "deployment"); await pick(page, "hosting", "both"); const most = await required();
  expect(said).toEqual([L.questions(DEF).length, least, most]);
});

test("the period of an audit is asked only when it is not the financial year", async ({ page }) => {
  await begin(page); await go(page, "frameworks"); await expect(at(page, "audit_from")).toHaveCount(0);
  await pick(page, "audit_cycle", "own"); await expect(at(page, "audit_from")).toBeVisible(); await expect(at(page, "audit_to")).toBeVisible();
  await pick(page, "audit_cycle", "yes"); await expect(at(page, "audit_from")).toHaveCount(0); await expect(at(page, "audit_to")).toHaveCount(0);
});

test("on a wide screen the page has the same space left and right", async ({ page }) => {
  await page.setViewportSize({ width: 1920, height: 1000 });
  const sides = (from, to) => page.evaluate(([a, b]) => [document.querySelector(a).getBoundingClientRect().left, document.documentElement.clientWidth - document.querySelector(b).getBoundingClientRect().right], [from, to]);
  const same = async (from, to) => { const [l, r] = await sides(from, to); expect(l).toBeGreaterThan(300); expect(Math.abs(l - r)).toBeLessThanOrEqual(1); return l; };
  await page.goto(URL0); await same("main", "main"); if (process.env.PICS) await page.screenshot({ path: process.env.PICS + "/7-wide-start.png" });
  await begin(page); const l = await same("nav", "main"); expect(Math.abs((await sides("header img", "main"))[0] - l)).toBeLessThanOrEqual(1);
  if (process.env.PICS) await page.screenshot({ path: process.env.PICS + "/7-wide-part.png" });
});

for (const theme of ["light", "dark"]) for (const width of [1280, 320]) test(`${theme}, ${width} px: readable, nothing wider than the page`, async ({ page }) => {
  await page.emulateMedia({ colorScheme: theme }); await page.setViewportSize({ width, height: 800 });
  const shot = n => process.env.PICS ? page.screenshot({ path: `${process.env.PICS}/${n}-${theme}-${width}.png`, fullPage: true }) : null;
  const hold = async n => {
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), n).toBeLessThanOrEqual(0);
    /* Contrast of every text against the ground behind it: 4.5, by the formula of WCAG. */
    const low = await page.evaluate(() => {
      const rgb = s => s.match(/[\d.]+/g).map(Number), lum = c => { const [r, g, b] = c.map(v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * r + .7152 * g + .0722 * b; };
      const ground = e => { for (; e; e = e.parentElement) { const c = rgb(getComputedStyle(e).backgroundColor); if (c.length < 4 || c[3] > 0) return c.slice(0, 3); } return [255, 255, 255]; };
      return [...document.querySelectorAll("body *")].filter(e => e.checkVisibility() && !e.closest(":disabled") && [...e.childNodes].some(n => n.nodeType === 3 && n.data.trim())).map(e => {
        const a = lum(rgb(getComputedStyle(e).color).slice(0, 3)), b = lum(ground(e)); return [e.textContent.slice(0, 30), (Math.max(a, b) + .05) / (Math.min(a, b) + .05)]; }).filter(x => x[1] < 4.5);
    });
    expect(low, n).toEqual([]);
    const nameless = await page.evaluate(() => [...document.querySelectorAll("input:not([type=file]), textarea, button, a")].filter(e => e.checkVisibility() && !(e.labels && e.labels.length) && !e.getAttribute("aria-label") && !e.textContent.trim()).map(e => e.outerHTML.slice(0, 80)));
    expect(nameless, n).toEqual([]);
    const ids = await page.evaluate(() => { const i = [...document.querySelectorAll("[id]")].map(e => e.id); return i.filter((x, k) => i.indexOf(x) !== k); });
    expect(ids, n).toEqual([]);
  };
  await page.goto(URL0); await hold("start"); await shot("1-start");
  await page.getByRole("button", { name: T.start_button, exact: true }).click(); await page.getByRole("button", { name: T.who_go }).click();
  await expect(page.locator("#who-name")).toBeFocused(); await expect(page.locator("#who-name-fault")).toHaveText(T.err_fill); await hold("who"); await shot("2-who");
  await iAm(page, ["Asha Rao", "Founder", "asha@example.com"]);
  await page.locator("#q-legal_name").fill("Example Payments Private Limited"); await pick(page, "industry", "other"); await pick(page, "countries", "in", "eu"); await page.locator("#q-brand").fill("token: x");
  await hold("part"); await shot("3-company");
  await go(page, group("deployment")); await pick(page, "deployment", "installed"); await pick(page, "hosting", "both");
  for (const g of DEF.groups) { await go(page, g.id); await hold(g.id); await shot(`part-${String(g.number).padStart(2, "0")}-${g.id}`); }
  await go(page, group("clouds")); await pick(page, "clouds", "aws", "gcp"); await hold("clouds"); await shot("4-infrastructure");
  await next(page);
  await expect(page.locator("h1")).toBeFocused(); await expect(page.locator("h1")).toBeInViewport();
  await page.locator('nav a[href="#/finish"]').click(); await expect(page.locator("h1")).toHaveText(T.review_title); await expect(page.locator("dl")).toHaveCount(DEF.groups.length); await hold("finish"); await shot("5-finish");
});
