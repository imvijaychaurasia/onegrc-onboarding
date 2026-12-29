/* Rules of the form, without the page: branches, checks, the CSV and the saved file. */
(function (root, make) {
  if (typeof module === "object" && module.exports) module.exports = make();
  else root.OnbLogic = make();
})(this, function () {
  "use strict";
  var FORMAT = "onegrc-onboarding";
  var LIMIT = { text: 200, email: 200, number: 9, date: 10, longtext: 2000, other: 200 };
  var MAX_FILE = 1024 * 1024;
  var MAX_PEOPLE = 50;
  var own = function (o, k) { return Object.prototype.hasOwnProperty.call(o, k); };
  var isObj = function (x) { return x !== null && typeof x === "object" && !Array.isArray(x); };

  function questions(def) {
    var out = [];
    def.groups.forEach(function (g) { g.questions.forEach(function (q) { out.push(q); }); });
    return out;
  }

  /* Control characters and signs that turn the direction of a text. Joiners stay: Hindi names need them. */
  function clean(s, lines) {
    s = String(s).replace(/\r\n?/g, "\n");
    s = s.replace(/[\u0000-\u0009\u000B-\u001F\u007F-\u009F\u200B\u200E\u200F\u2028\u2029\u202A-\u202E\u2066-\u2069\uFEFF]/g, "");
    return lines ? s : s.replace(/\n/g, " ");
  }

  var SECRETS = [
    /-----BEGIN [A-Z0-9 ]*PRIVATE KEY/i,
    /\b(AKIA|ASIA)[0-9A-Z]{16}\b/,
    /\b(ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{20,}/,
    /\bgithub_pat_[A-Za-z0-9_]{20,}/,
    /\bglpat-[A-Za-z0-9_-]{16,}/,
    /\bxox[abeoprs]-[A-Za-z0-9-]{10,}/,
    /\bAIza[0-9A-Za-z_-]{30,}/,
    /\beyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\./,
    /\b(password|passwd|pwd|passcode|secret|api[ _-]?key|token)\s*[:=]\s*\S+/i
  ];
  /* The fourth letter of a PAN is P when it belongs to a person. A GSTIN holds the PAN of its owner. */
  var PERSON_PAN = /(^|[^A-Z0-9])(\d{2})?[A-Z]{3}P[A-Z]\d{4}[A-Z](?![A-Z])/i;

  function refused(s) {
    if (SECRETS.some(function (r) { return r.test(s); })) return "secret";
    if (PERSON_PAN.test(s)) return "pan";
    return "";
  }

  function chosen(a) { return !a || a.v === undefined || a.v === "" ? [] : Array.isArray(a.v) ? a.v : [a.v]; }

  function holds(c, answers, byId) {
    if (!c) return true;
    if (c.all) return c.all.every(function (x) { return holds(x, answers, byId); });
    if (c.any) return c.any.some(function (x) { return holds(x, answers, byId); });
    var q = byId[c.q];
    /* An answer behind a closed branch opens nothing. */
    if (!q || !holds(q.show, answers, byId)) return false;
    return chosen(answers[c.q]).some(function (v) { return c.has.indexOf(v) >= 0; });
  }
  function index(def) {
    var byId = Object.create(null);
    questions(def).forEach(function (q) { byId[q.id] = q; });
    return byId;
  }
  function visible(def, answers) {
    var byId = index(def);
    return def.groups.map(function (g) {
      return { group: g, questions: g.questions.filter(function (q) { return holds(q.show, answers, byId); }) };
    }).filter(function (x) { return x.questions.length; });
  }

  function answered(q, a) { return !!a && (a.u === true || (q.type === "consent" ? a.v === true : chosen(a).length > 0)); }

  function realDate(s) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
    var d = new Date(s + "T00:00:00Z");
    return !isNaN(d) && d.toISOString().slice(0, 10) === s;
  }
  var EMAIL = /^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[^\s@<>()",;:.]{2,}$/;

  /* "" when the answer is in order, else the name of the fault. */
  function fault(q, a) {
    if (!answered(q, a)) return q.required ? "required" : "";
    if (a.u || a.v === true) return "";
    if (q.options) return q.options.some(function (o) { return o.other && chosen(a).indexOf(o.value) >= 0; }) && !a.o ? "other" : "";
    if (q.type === "number") return !/^\d{1,9}$/.test(a.v) ? "number" : q.min && Number(a.v) < q.min ? "min" : "";
    if (q.type === "email") return EMAIL.test(a.v) ? "" : "email";
    if (q.type === "date") return realDate(a.v) ? "" : "date";
    return "";
  }

  /* The answer for a person, and the value for a machine. "Not known yet" is never a number. */
  function answerText(q, a, def) {
    if (q.type === "consent") return answered(q, a) ? "Yes" : "No";
    if (!answered(q, a)) return "";
    if (a.u) return def.texts.unknown;
    if (!q.options) return a.v;
    return q.options.filter(function (o) { return chosen(a).indexOf(o.value) >= 0; }).map(function (o) {
      return o.other && a.o ? o.label + ": " + a.o.replace(/;/g, ",") : o.label;
    }).join("; ");
  }
  function answerValue(q, a) {
    if (q.type === "consent") return answered(q, a) ? "yes" : "no";
    return !answered(q, a) ? "" : a.u ? "unknown" : chosen(a).join("; ");
  }

  function cell(s) {
    s = String(s).replace(/\s*\n\s*/g, " | ");
    /* A spreadsheet runs a text that begins with one of these signs. */
    if (/^\s*[=+\-@\uFF1D\uFF0B\uFF0D\uFF20]/.test(s)) s = "'" + s;
    return '"' + s.replace(/"/g, '""') + '"';
  }
  var HEAD = ["number", "id", "question", "answer", "value", "name", "role", "email", "when"];

  function rows(def, state, now) {
    var out = [["0", "form", "Version of this form", def.version, def.version, "", "", "", now]];
    visible(def, state.answers).forEach(function (part) {
      part.questions.forEach(function (q) {
        var a = state.answers[q.id], who = answered(q, a) && state.people[a.by];
        out.push([q.number, q.id, q.label, answerText(q, a, def), answerValue(q, a)].concat(who ? [who.name, who.role, who.email, a.at] : ["", "", "", ""]));
      });
    });
    return out;
  }
  function csv(def, state, now) {
    return "\uFEFF" + [HEAD].concat(rows(def, state, now)).map(function (r) { return r.map(cell).join(","); }).join("\r\n") + "\r\n";
  }
  function plain(def, state, now, intro) {
    var out = [def.texts.title, intro, ""], none = def.texts.review_empty;
    visible(def, state.answers).forEach(function (part) {
      out.push(part.group.number + ". " + part.group.title, "");
      part.questions.forEach(function (q) {
        var a = state.answers[q.id], who = answered(q, a) && state.people[a.by];
        out.push(q.number + "  " + q.label);
        out.push("     " + (answerText(q, a, def) || none).replace(/\n/g, "\n     "));
        if (who) out.push("     (" + who.name + ", " + who.role + ", " + who.email + ", " + a.at + ")");
        out.push("");
      });
    });
    return out.join("\n").replace(/\n/g, "\r\n");
  }

  function save(def, state, now) {
    return JSON.stringify({ format: FORMAT, version: def.version, saved: now, people: state.people, answers: state.answers }, null, 1);
  }

  function takeValue(q, v) {
    if (q.options) {
      var list = Array.isArray(v) ? v : [v];
      list = q.options.map(function (o) { return o.value; }).filter(function (k) { return list.indexOf(k) >= 0; });
      if (!list.length || (q.type === "one" && list.length !== 1)) return null;
      return q.type === "one" ? list[0] : list;
    }
    if (typeof v !== "string") return null;
    v = clean(v, q.type === "longtext").slice(0, LIMIT[q.type]);
    return !v || refused(v) ? null : v;
  }
  function takeAnswer(q, a, people) {
    if (!isObj(a) || !Number.isInteger(a.by) || a.by < 0 || a.by >= people) return null;
    if (typeof a.at !== "string" || !/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\dZ$/.test(a.at)) return null;
    if (a.u === true) return q.type === "number" ? { u: true, by: a.by, at: a.at } : null;
    var v = q.type === "consent" ? (a.v === true ? true : null) : takeValue(q, a.v);
    if (v === null) return null;
    var out = { v: v }, open = q.options && q.options.some(function (o) { return o.other && chosen(out).indexOf(o.value) >= 0; });
    if (open && typeof a.o === "string") {
      var t = clean(a.o).slice(0, LIMIT.other);
      if (refused(t)) return null;
      if (t) out.o = t;
    }
    out.by = a.by; out.at = a.at;
    return out;
  }

  /* A saved file comes from outside: only what this form knows is taken, and what was left out is counted. */
  function open(def, text) {
    if (text.length > MAX_FILE) return { error: "big" };
    var d;
    try { d = JSON.parse(text); } catch (e) { return { error: "format" }; }
    if (!isObj(d) || d.format !== FORMAT || !Array.isArray(d.people) || !isObj(d.answers)) return { error: "format" };
    if (d.people.length > MAX_PEOPLE) return { error: "format" };
    var people = [];
    for (var i = 0; i < d.people.length; i++) {
      var p = d.people[i];
      if (!isObj(p) || typeof p.name !== "string" || typeof p.role !== "string" || typeof p.email !== "string") return { error: "format" };
      people.push({ name: clean(p.name).slice(0, 200), role: clean(p.role).slice(0, 200), email: clean(p.email).slice(0, 200) });
    }
    var byId = index(def), answers = {}, left = [];
    Object.keys(d.answers).forEach(function (id) {
      var a = byId[id] && own(d.answers, id) ? takeAnswer(byId[id], d.answers[id], people.length) : null;
      if (a) answers[id] = a; else left.push(byId[id] ? byId[id].number + " " + byId[id].label : clean(id).slice(0, 40));
    });
    return { state: { people: people, answers: answers }, left: left, otherVersion: d.version !== def.version };
  }

  return { LIMIT: LIMIT, MAX_FILE: MAX_FILE, MAX_PEOPLE: MAX_PEOPLE, EMAIL: EMAIL, questions: questions, clean: clean, refused: refused,
    chosen: chosen, holds: holds, index: index, visible: visible, answered: answered, fault: fault, answerText: answerText,
    rows: rows, csv: csv, plain: plain, save: save, open: open };
});
