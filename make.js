/* node make.js [CONTENT.json]: takes the questions in, adds the few words of words.json and writes questions.js. */
const fs = require("fs"), path = require("path"), at = f => path.join(__dirname, f);
if (process.argv[2]) fs.copyFileSync(process.argv[2], at("content.json"));
const c = JSON.parse(fs.readFileSync(at("content.json"))), words = JSON.parse(fs.readFileSync(at("words.json")));
/* The questions' own file has the last word. */
c.version = String(c.version);
for (const k of Object.keys(c.texts || {})) if (!(k in words)) { console.error(`texts: the page has no place for ${k}`); process.exitCode = 1; delete c.texts[k]; }
c.texts = { ...words, ...c.texts };
fs.writeFileSync(at("questions.js"), "/* Made by make.js from content.json and words.json. Change those. */\nwindow.ONB = " +
  JSON.stringify(c, null, 1).replace(/</g, "\\u003C") + ";\n");
