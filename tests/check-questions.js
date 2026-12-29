/* node tests/check-questions.js: holds the questions and the words of the page against the form's own rules. */
const fs = require("fs"), path = require("path"), at = f => path.join(__dirname, "..", f);
global.window = {}; require(at("questions.js"));
const def = global.window.ONB, bad = [], ids = new Map(), numbers = new Set();
const PLAIN = ["text", "longtext", "email", "number", "date", "one", "many"], TYPES = [...PLAIN, "consent"];
const need = (ok, say) => { if (!ok) bad.push(say); };
const conds = c => !c ? [] : c.q ? [c] : [...(c.all || []), ...(c.any || [])].flatMap(conds);
const options = (q, where) => {
  need(["one", "many"].includes(q.type) === Array.isArray(q.options), `${where}: options go with one and many`);
  const vals = (q.options || []).map(o => o.value);
  need(new Set(vals).size === vals.length, `${where}: an option twice`);
  for (const o of q.options || []) need(o.value && o.label && !/;/.test(o.label + o.value), `${where}: option ${o.value}`);
};
for (const g of def.groups) for (const q of g.questions) {
  const w = `${q.number} ${q.id}`;
  need(/^[a-z][a-z0-9_-]*$/.test(q.id) && !ids.has(q.id), `${w}: id is wrong or used twice`);
  need(new RegExp(`^${g.number}\\.\\d+$`).test(q.number) && !numbers.has(q.number), `${w}: number is wrong or used twice`);
  need(TYPES.includes(q.type) && q.label && (q.use || q.type === "consent"), `${w}: type, label, use`);
  need(!(q.type === "consent" && q.required), `${w}: a consent is never required`);
  options(q, w);
  need((q.options || []).filter(o => o.other).length < 2, `${w}: one open option at most`);
  /* A branch looks only at questions that stand before it: so there is no circle. */
  for (const c of conds(q.show)) {
    const t = ids.get(c.q);
    need(t && t.options, `${w}: show names ${c.q}, which has no options or stands later`);
    for (const v of c.has) need(t && t.options && t.options.some(o => o.value === v), `${w}: ${c.q} has no ${v}`);
  }
  ids.set(q.id, q); numbers.add(q.number);
}
/* Every word that the page asks for is there. */
const code = fs.readFileSync(at("app.js"), "utf8");
for (const f of ["required", "fill", "email", "number", "min", "date", "other", "secret", "pan"]) need(def.texts["err_" + f], `texts: err_${f} is missing`);
for (const m of code.matchAll(/\bsay\("(\w+)"/g)) need(m[1] in def.texts, `texts: ${m[1]} is missing`);
if (bad.length) { console.error(bad.join("\n")); process.exit(1); }
console.log(`in order: ${def.groups.length} groups, ${ids.size} questions`);
