const test = require("node:test"), assert = require("node:assert/strict");
global.window = {}; require("./sample.js");
const def = global.window.ONB, L = require("../logic.js");
const NOW = "2026-01-02T03:04:05Z", P = { name: "Asha", role: "IT lead", email: "a@example.com" };
const A = v => ({ v, by: 0, at: NOW }), Q = L.index(def);
const st = answers => ({ people: [P], answers });
const ids = s => L.visible(def, s).flatMap(p => p.questions.map(q => q.id));
const line = (s, number) => L.rows(def, s, NOW).find(r => r[0] === number);

test("a closed branch is not asked and not exported, and a part without questions goes", () => {
  assert.deepEqual(ids({ host: A("cloud") }), ["name", "host", "news", "note"]);
  assert.deepEqual(ids({ host: A("dc"), kit: A(["fw"]) }), ["name", "host", "kit", "fwn", "makers", "news", "note"]);
  const s = st({ host: A("cloud"), kit: A(["fw"]), fwn: A("7") });
  assert.ok(!L.csv(def, s, NOW).includes("How many")); assert.ok(!L.plain(def, s, NOW, "").includes("How many"));
});
test("an answer behind a closed branch opens nothing", () => {
  assert.ok(!ids({ host: A("cloud"), kit: A(["fw"]) }).includes("fwn"));
});
test("empty, not known and 0 are three things", () => {
  const open = { host: A("dc"), kit: A(["fw"]) };
  assert.deepEqual(line(st(open), "2.2").slice(3), ["", "", "", "", "", ""]);
  assert.deepEqual(line(st({ ...open, fwn: { u: true, by: 0, at: NOW } }), "2.2").slice(3, 6), ["Not known yet", "unknown", "Asha"]);
  assert.equal(line(st({ ...open, fwn: A("0") }), "2.2")[4], "0");
});
test("consent is No until it is given", () => {
  assert.deepEqual(line(st({}), "3.1").slice(3, 6), ["No", "no", ""]);
  assert.deepEqual(line(st({ news: A(true) }), "3.1").slice(3, 6), ["Yes", "yes", "Asha"]);
});
test("faults", () => {
  assert.equal(L.fault(Q.name, undefined), "required");
  for (const v of ["-1", "1.5", "1e3", "abc"]) assert.equal(L.fault(Q.fwn, A(v)), "number");
  assert.equal(L.fault(Q.fwn, A("0")), "min"); assert.equal(L.fault(Q.fwn, A("12")), "");
  assert.equal(L.fault({ type: "date" }, A("2026-02-31")), "date");
  assert.equal(L.fault({ type: "email" }, A("a@b")), "email");
  assert.equal(L.fault(Q.makers, A(["x"])), "other"); assert.equal(L.fault(Q.makers, { ...A(["x"]), o: "HP" }), "");
});
test("the text beside Other goes with it, and cannot part the answers", () => {
  const s = st({ host: A("dc"), makers: { ...A(["x"]), o: "HP; Dell" } });
  assert.deepEqual(line(s, "2.3").slice(3, 5), ["Other: HP, Dell", "x"]);
});
test("a spreadsheet runs nothing, and a question is one line", () => {
  for (const v of ["=1+1", "+1", "-1", "@SUM(A1)", "  =1", "\uFF1D1"]) assert.ok(L.csv(def, st({ name: A(v) }), NOW).includes(`"'${v}"`), v);
  const c = L.csv(def, st({ name: A('a"b,c'), note: A("one\ntwo") }), NOW);
  assert.ok(c.includes('"a""b,c"') && c.includes('"one | two"'));
  assert.equal(c.trim().split("\r\n").length, 1 + 1 + 4);
  assert.ok(L.csv(def, { people: [{ ...P, name: "=cmd()" }], answers: { name: A("x") } }, NOW).includes("\"'=cmd()"));
});
test("keys and a person's PAN are refused, a company's are not", () => {
  for (const s of ["-----BEGIN RSA PRIVATE KEY-----", "AKIA" + "A".repeat(16), "ghp_" + "a".repeat(36), "password: hunter2", "x api_key=abc"]) assert.equal(L.refused(s), "secret", s);
  for (const s of ["ABCPK1234F", "abcpk1234f", "27ABCPK1234F1Z5"]) assert.equal(L.refused(s), "pan", s);
  for (const s of ["AAACB1234F", "27AAACB1234F1Z5", "We use a password manager", "Okta tokens"]) assert.equal(L.refused(s), "", s);
});
test("a saved file comes back the same", () => {
  const s = st({ name: A("X"), host: A("dc"), kit: A(["fw", "sw"]), makers: { ...A(["x"]), o: "HP" }, fwn: { u: true, by: 0, at: NOW }, news: A(true), note: A("a\nb") });
  const r = L.open(def, L.save(def, s, NOW));
  assert.deepEqual(r.state, s); assert.deepEqual(r.left, []); assert.equal(r.otherVersion, false);
});
test("a hostile file brings in nothing that the form does not know", () => {
  assert.equal(L.open(def, "{").error, "format"); assert.equal(L.open(def, "[]").error, "format");
  assert.equal(L.open(def, "x".repeat(L.MAX_FILE + 1)).error, "big");
  const at = `"by":0,"at":"${NOW}"`;
  const raw = `{"format":"onegrc-onboarding","version":"9","people":[{"name":"A\u202E","role":"r","email":"e"}],"answers":{
   "__proto__":{"v":"x",${at}},"constructor":{"v":"x",${at}},"name":{"v":{"a":1},${at}},"host":{"v":"moon",${at}},
   "kit":{"v":["fw"],"by":4,"at":"${NOW}"},"news":{"v":"yes",${at}},"note":{"v":"password=abc",${at}},
   "makers":{"v":["x"],"o":"token: abc",${at}}}}`;
  const r = L.open(def, raw);
  assert.deepEqual(r.state.answers, {}); assert.equal(r.left.length, 8); assert.equal(r.otherVersion, true);
  assert.equal(r.state.people[0].name, "A"); assert.equal({}.v, undefined);
});
test("signs that turn a text go, Hindi joiners stay", () => { assert.equal(L.clean("a\u202Eb\u0000c\u200D"), "abc\u200D"); });
