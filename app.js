/* The page. Every text is set as text, never as HTML. It holds no address to send anything to. */
(function () {
  "use strict";
  var L = window.OnbLogic, DEF = window.ONB, W = DEF.texts, KEY = "onegrc-onboarding-draft";
  var main = document.getElementById("main"), nav = document.getElementById("parts"), savedLine = document.getElementById("saved");
  var state = { people: [], answers: {} }, me = -1, tried = {}, message = null, canKeep = true, timer = 0, stale = false;

  function say(key, map) {
    return String(W[key]).replace(/\{(\w+)\}/g, function (m, k) { return map && k in map ? map[k] : m; });
  }
  function el(tag, set, kids) {
    var n = document.createElement(tag);
    Object.keys(set || {}).forEach(function (k) {
      var v = set[k];
      if (v === undefined || v === null || v === false) return;
      if (k === "text") n.textContent = v;
      else if (k.slice(0, 2) === "on") n.addEventListener(k.slice(2), v);
      else if (k === "checked" || k === "value" || k === "disabled") n[k] = v;
      else n.setAttribute(k, v === true ? "" : v);
    });
    (kids || []).forEach(function (k) { if (k) n.appendChild(k); });
    return n;
  }
  function p(text, cls) { return el("p", { text: text, class: cls }); }
  function now() { return new Date().toISOString().slice(0, 19) + "Z"; }
  function show(kids, title) {
    main.replaceChildren.apply(main, kids.filter(Boolean));
    document.title = title === say("title") ? title : title + " | OneGRC";
  }
  function h1(text) { return el("h1", { text: text, tabindex: "-1" }); }
  /* On a narrow screen the list of parts stands above the part: go past it. */
  function top() {
    var h = main.querySelector("h1");
    window.scrollTo(0, 0);
    if (!h) return;
    h.focus({ preventScroll: true });
    if (nav.firstChild && nav.getBoundingClientRect().bottom <= h.getBoundingClientRect().top) h.scrollIntoView();
  }

  /* The draft */
  function readDraft() {
    try { var t = localStorage.getItem(KEY); if (!t) return null; var r = L.open(DEF, t); return r.error ? null : r; }
    catch (e) { canKeep = false; return null; }
  }
  function keep() {
    if (stale) return;
    try { localStorage.setItem(KEY, L.save(DEF, state, now())); savedLine.textContent = say("kept"); }
    catch (e) { canKeep = false; savedLine.textContent = say("no_storage"); }
  }
  function keepSoon() { clearTimeout(timer); timer = setTimeout(keep, 300); }
  window.addEventListener("pagehide", function () { if (timer) { clearTimeout(timer); if (state.people.length) keep(); } });
  window.addEventListener("storage", function (e) {
    if (e.key !== KEY && e.key !== null) return;
    if (me >= 0) { stale = true; savedLine.textContent = say("other_tab"); }
  });

  function company() {
    var q = L.questions(DEF).filter(function (x) { return x.company; })[0], a = q && state.answers[q.id];
    return (a && a.v) || "";
  }
  function fileName(ending) {
    var c = company().normalize("NFKD").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40);
    return "onegrc-onboarding-" + (c ? c + "-" : "") + now().slice(0, 10) + "." + ending;
  }
  function download(name, text, type) {
    var url = URL.createObjectURL(new Blob([text], { type: type }));
    var a = el("a", { href: url, download: name });
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 10000);
  }
  function saveFile() {
    var name = fileName("json");
    download(name, L.save(DEF, state, now()), "application/json");
    message = { text: say("saved", { file: name }) };
    render();
    var n = main.querySelector(".note"); if (n) { n.setAttribute("tabindex", "-1"); n.focus(); }
  }

  function opener() {
    var input = el("input", { type: "file", accept: ".json,application/json", hidden: true, onchange: function () {
      var f = input.files[0]; if (!f) return;
      function no(key) { message = { bad: true, text: say(key) }; render(); top(); }
      if (f.size > L.MAX_FILE) return no("open_big");
      f.text().then(function (t) {
        var r = L.open(DEF, t);
        if (r.error) return no(r.error === "big" ? "open_big" : "open_bad");
        if (readDraft() && !window.confirm(say("open_replace"))) return;
        take(r);
        var last = Object.keys(state.answers).map(function (k) { return state.answers[k]; }).sort(function (a, b) { return a.at < b.at ? 1 : -1; })[0];
        var list = r.left.slice(0, 20).join(", ");
        message = { bad: r.left.length > 0, text: r.left.length ? say(r.otherVersion ? "open_version" : "open_left", { list: list })
          : last ? say("open_done", { when: new Date(last.at).toLocaleString(), name: state.people[last.by].name }) : "" };
        keep(); go("who");
      }).catch(function () { no("open_bad"); });
    } });
    return el("div", {}, [input, el("button", { type: "button", text: say("open"), onclick: function () { input.click(); } })]);
  }
  function take(r) { state = r.state; me = -1; tried = {}; stale = false; }
  function clearAll() {
    if (!window.confirm(say("clear_ask"))) return;
    clearTimeout(timer); timer = 0;
    try { localStorage.removeItem(KEY); } catch (e) { canKeep = false; }
    state = { people: [], answers: {} }; me = -1; tried = {}; savedLine.textContent = "";
    message = { text: say("clear_done") }; go("start");
  }
  function clearButton() { return el("button", { type: "button", text: say("clear"), onclick: clearAll }); }
  function note() {
    if (!message || !message.text) return null;
    var n = el("div", { class: message.bad ? "note bad" : "note", role: message.bad ? "alert" : "status" }, [p(message.text)]);
    message = null;
    return n;
  }

  /* Start */
  function start() {
    var draft = readDraft(), privacy = [], all = L.questions(DEF), must = all.filter(function (q) { return q.required; });
    var count = say("start_count", { all: all.length, least: must.filter(function (q) { return !q.show; }).length, most: must.length });
    W.privacy.forEach(function (x) { privacy.push(p(x)); });
    show([h1(say("title")), note(), p(say("lead"), "lead"), el("ul", {}, [count].concat(W.start).map(function (t) { return el("li", { text: t }); })),
      el("div", { class: "note" }, [p(say("local")), p(say("shared_computer"))]),
      el("div", { class: "row" }, [
        el("button", { type: "button", class: "main", text: say(draft ? "go_on" : "start_button"), onclick: function () {
          if (draft) take(draft); else { state = { people: [], answers: {} }; me = -1; }
          go("who");
        } }), opener(), draft && clearButton()]),
      p(say("open_help"), "help after"),
      el("h2", { text: say("privacy_title") })].concat(privacy), say("title"));
  }

  /* Who is answering */
  function who() {
    var fields = [["name", "who_name", "name"], ["role", "who_role", "organization-title"], ["email", "who_email", "email"]];
    var form = el("form", { novalidate: true, onsubmit: function (e) {
      e.preventDefault();
      var got = {}, first = null;
      fields.forEach(function (f) {
        var i = document.getElementById("who-" + f[0]), v = L.clean(i.value).trim(), x = L.refused(v);
        var bad = x === "pan" ? "err_pan" : x ? "err_secret" : !v ? "err_fill" : f[0] === "email" && !L.EMAIL.test(v) ? "err_email" : "";
        got[f[0]] = v;
        document.getElementById("who-" + f[0] + "-fault").textContent = bad ? say(bad) : "";
        i.setAttribute("aria-invalid", bad ? "true" : "false");
        if (bad && !first) first = i;
      });
      if (first) return first.focus();
      var at = state.people.findIndex(function (q) { return q.name === got.name && q.role === got.role && q.email === got.email; });
      if (at < 0) {
        if (state.people.length >= L.MAX_PEOPLE) state.people.length = L.MAX_PEOPLE - 1;
        at = state.people.push(got) - 1;
      }
      me = at; keep(); go("part/" + L.visible(DEF, state.answers)[0].group.id);
    } }, fields.map(function (f) {
      var id = "who-" + f[0];
      return el("div", { class: "field" }, [el("label", { for: id, text: say(f[1]) }),
        el("input", { type: "text", inputmode: f[0] === "email" ? "email" : undefined, id: id, autocomplete: f[2], maxlength: "200", "aria-describedby": id + "-fault" }),
        el("p", { class: "fault", id: id + "-fault" })]);
    }).concat([el("button", { type: "submit", class: "main", text: say("who_go") })]));
    show([h1(say("who_title")), note(), p(say("who_help")), form], say("who_title"));
  }

  /* One part */
  function set(q, change) {
    var a = change === null ? null : Object.assign({}, change, { by: me, at: now() });
    if (a) state.answers[q.id] = a; else delete state.answers[q.id];
    keepSoon();
  }
  function faultText(q, a) { var f = L.fault(q, a); return f ? W["err_" + f].replace("{min}", q.min) : ""; }
  /* A text field that keeps no key, no password and no PAN of a person. put() gets the text or "". */
  function field(c, set1, value, put, mark, done) {
    var n = el(c.type === "longtext" ? "textarea" : "input");
    var all = Object.assign({ type: c.type === "longtext" ? undefined : c.type === "date" ? "date" : "text", inputmode: c.type === "number" ? "numeric" : c.type === "email" ? "email" : undefined,
      class: c.type === "number" ? "short" : undefined, maxlength: c.type === "date" ? undefined : L.LIMIT[c.type] || L.LIMIT.text }, set1);
    Object.keys(all).forEach(function (k) { if (all[k] !== undefined) n.setAttribute(k, all[k]); });
    n.value = value || "";
    n.addEventListener("input", function () {
      var v = L.clean(n.value, c.type === "longtext"), x = L.refused(v);
      put(x || !v.trim() ? "" : c.type === "number" || c.type === "email" ? v.trim() : v);
      if (x) { n.dataset.refused = "1"; mark(W["err_" + x]); } else { delete n.dataset.refused; done(false); }
    });
    n.addEventListener("change", function () { if (!n.dataset.refused) done(true); });
    return n;
  }
  function question(q) {
    var a = state.answers[q.id], id = "q-" + q.id, faultId = id + "-fault";
    var fault = el("p", { class: "fault", id: faultId }), by = el("p", { class: "by" });
    var about = [q.help && id + "-help", q.use && id + "-why", faultId].filter(Boolean).join(" ");
    var body = [], single = null;
    function mark(text) { fault.textContent = text; if (single) single.setAttribute("aria-invalid", text ? "true" : "false"); }
    function sign() {
      var x = state.answers[q.id];
      by.textContent = x ? say("answered_by", state.people[x.by]) : "";
      count();
    }
    function check(left) {
      if (left && L.answered(q, state.answers[q.id])) tried[q.id] = true;
      mark(tried[q.id] ? faultText(q, state.answers[q.id]) : "");
      sign();
    }
    if (q.options) {
      var type = q.type === "one" ? "radio" : "checkbox", boxes = [], which = null;
      var undo = q.type === "one" ? el("button", { type: "button", class: "small", text: say("clear_choice"), onclick: function () {
        boxes.forEach(function (i) { i.checked = false; }); boxes[0].focus(); chose();
      } }) : null;
      var chose = function () {
        var on = boxes.filter(function (i) { return i.checked; }).map(function (i) { return i.value; });
        var x = { v: q.type === "one" ? on[0] : on };
        if (which) {
          which.hidden = on.indexOf(which.dataset.of) < 0;
          var t = L.clean(which.value);
          if (!which.hidden && t.trim() && !L.refused(t)) x.o = t;
          if (which.hidden) mark("");
        }
        set(q, on.length ? x : null);
        if (undo) undo.hidden = !on.length;
        check(); redraw();
      };
      q.options.forEach(function (o) {
        var box = el("input", { type: type, name: id, value: o.value, id: id + "-" + o.value, checked: L.chosen(a).indexOf(o.value) >= 0, onchange: chose });
        boxes.push(box);
        body.push(el("label", { class: "pick" }, [box, el("span", { text: o.label })]));
        if (o.other) {
          which = field({ type: "text" }, { id: id + "-which", "data-of": o.value, class: "which", "aria-label": q.label + ": " + say("other_label"), placeholder: say("other_label"), "aria-describedby": faultId },
            a && a.o, function (v) {
              var x = Object.assign({}, state.answers[q.id]); if (v) x.o = v; else delete x.o; set(q, x);
            }, function (t) { mark(t); sign(); }, check);
          which.hidden = !box.checked;
          body.push(which);
        }
      });
      if (undo) { undo.hidden = !a; body.push(undo); }
    } else if (q.type === "consent") {
      var c = el("input", { type: "checkbox", id: id, checked: !!a, "aria-describedby": about, onchange: function () { set(q, c.checked ? { v: true } : null); sign(); } });
      body.push(el("label", { class: "pick" }, [c, el("span", { text: q.label })]));
    } else {
      single = field(q, { id: id, "aria-describedby": about, "aria-required": q.required ? "true" : undefined }, a && a.v, function (v) { set(q, v ? { v: v } : null); }, function (t) { mark(t); sign(); }, check);
      body.push(single);
      if (q.type === "number") {
        var u = el("input", { type: "checkbox", id: id + "-unknown", checked: !!(a && a.u), onchange: function () {
          single.disabled = u.checked; if (u.checked) single.value = "";
          set(q, u.checked ? { u: true } : null); check(true);
        } });
        single.disabled = u.checked;
        body.push(el("label", { class: "pick" }, [u, el("span", { text: say("unknown") })]));
      }
    }
    mark(tried[q.id] ? faultText(q, a) : "");
    by.textContent = a ? say("answered_by", state.people[a.by]) : "";
    var title = [el("span", { class: "n", text: q.number }), el("span", {}, [document.createTextNode(q.label), q.required ? el("span", { class: "need", text: " (" + say("required") + ")" }) : null])];
    var inside = el("div", { class: "body" }, [q.help && el("p", { class: "help", id: id + "-help", text: q.help }), q.use && el("p", { class: "why", id: id + "-why", text: say("why", { use: q.use }) })].concat(body, [fault, by]));
    if (q.options) return el("fieldset", { class: "q", "data-q": q.id, "aria-describedby": about }, [el("legend", { class: "title" }, title), inside]);
    if (q.type === "consent") return el("div", { class: "q", "data-q": q.id }, [el("div", { class: "title" }, [title[0]]), inside]);
    return el("div", { class: "q", "data-q": q.id }, [el("label", { class: "title", for: id }, title), inside]);
  }

  function parts() { return L.visible(DEF, state.answers); }
  function current() { return decodeURIComponent(location.hash.replace(/^#\/?/, "")) || "start"; }
  /* The list of parts is changed in place, never made anew: a field that is left by a click on this list must not take the link away under the mouse. */
  function count() {
    var here = current();
    if (me < 0 || here === "start" || here === "who") return nav.replaceChildren();
    var ol = nav.firstChild;
    if (!ol) { ol = el("ol"); nav.setAttribute("aria-label", say("parts")); nav.appendChild(ol); }
    var want = parts().map(function (x) {
      return { to: "part/" + x.group.id, n: x.group.number, title: x.group.title, all: x.questions.length,
        done: x.questions.filter(function (q) { return L.answered(q, state.answers[q.id]); }).length };
    }).concat([{ to: "finish", n: "", title: say("review_title") }]);
    var names = want.map(function (w) { return w.to; });
    Array.prototype.slice.call(ol.children).forEach(function (li) { if (names.indexOf(li.dataset.to) < 0) li.remove(); });
    want.forEach(function (w, i) {
      var li = ol.children[i];
      if (!li || li.dataset.to !== w.to) {
        li = el("li", { "data-to": w.to }, [el("a", { href: "#/" + w.to }, [el("span", { class: "n", text: w.n }), el("span", { text: w.title }), w.all ? el("span", { role: "img" }) : null])]);
        ol.insertBefore(li, ol.children[i] || null);
      }
      var a = li.firstChild, c = a.children[2];
      if (here === w.to) a.setAttribute("aria-current", "step"); else a.removeAttribute("aria-current");
      if (c) { c.className = w.done === w.all ? "count full" : "count"; c.textContent = say("part_count", w); c.setAttribute("aria-label", say("part_count_said", w)); }
    });
  }
  /* After a choice: questions come and go below it; the ones that stay are not touched, so the focus stays too. */
  function redraw() {
    count();
    var part = parts().filter(function (x) { return "part/" + x.group.id === current(); })[0], box = document.getElementById("questions");
    if (!part || !box) return;
    var want = part.questions.map(function (q) { return q.id; }), have = {};
    Array.prototype.slice.call(box.children).forEach(function (n) {
      var qid = n.getAttribute("data-q");
      if (want.indexOf(qid) < 0) n.remove(); else have[qid] = n;
    });
    part.questions.forEach(function (q, i) {
      if (!have[q.id]) box.insertBefore(question(q), box.children[i] || null);
    });
  }
  function person() {
    return el("div", { class: "person" }, [p(say("who_now", state.people[me])),
      el("button", { type: "button", text: say("who_change"), onclick: function () { me = -1; go("who"); } })]);
  }
  function part(id) {
    var list = parts(), at = list.findIndex(function (x) { return x.group.id === id; });
    if (at < 0) return go("part/" + list[0].group.id);
    var g = list[at].group;
    function step(by) { return function () {
      var l = parts(), i = l.findIndex(function (x) { return x.group.id === id; }) + by;
      go(i < 0 ? "who" : i >= l.length ? "finish" : "part/" + l[i].group.id);
    }; }
    show([h1(g.title), note(), g.intro && p(g.intro), g.who && p(say("suggested", { who: g.who }), "muted"), person(),
      el("div", { id: "questions" }, list[at].questions.map(question)),
      el("div", { class: "row" }, [at > 0 && el("button", { type: "button", text: say("back"), onclick: step(-1) }),
        el("button", { type: "button", class: "main", text: say(at === list.length - 1 ? "review_title" : "next"), onclick: step(1) }),
        el("button", { type: "button", text: say("save"), onclick: saveFile })]), p(say("save_help"), "help after")], g.title);
  }

  /* The end: a look over every answer, then the files */
  function toQuestion(g, q, text) { return el("a", { href: "#/part/" + g.id, text: text, "aria-label": text === say("review_change") ? text + ": " + q.number + " " + q.label : undefined, onclick: function () { jump = q.id; } }); }
  function finish() {
    var open = [], bad = [], look = [];
    parts().forEach(function (x) {
      var list = el("dl");
      x.questions.forEach(function (q) {
        var a = state.answers[q.id], f = L.fault(q, a);
        if (f) { tried[q.id] = true; var link = toQuestion(x.group, q, q.number + " " + q.label); if (f === "required") open.push(el("li", {}, [link])); else bad.push(el("li", {}, [link, el("span", { text: ": " + faultText(q, a) })])); }
        list.appendChild(el("div", {}, [el("dt", { text: q.number + " " + q.label }), el("dd", { text: L.answerText(q, a, DEF) || say("review_empty") }), el("dd", { class: "change" }, [toQuestion(x.group, q, say("review_change"))])]));
      });
      look.push(el("h3", { text: x.group.number + ". " + x.group.title }), list);
    });
    var c = fileName("csv"), t = fileName("txt"), i = state.people[me];
    var mail = { company: company(), name: i.name, email: i.email, role: i.role };
    var text = say("mail_body", mail), subject = say("mail_subject", mail), off = bad.length > 0;
    var area = el("textarea", { class: "mail", id: "mail", readonly: true }), told = el("p", { role: "status", class: "by" });
    area.value = text;
    show([h1(say("review_title")), note(),
      off && el("div", { class: "note bad" }, [p(say("err_wrong")), el("ul", {}, bad)]),
      open.length > 0 && el("div", { class: "note" }, [p(say("review_open")), el("ul", {}, open), off ? null : p(say("finish_missing"))])]
      .concat(look, [el("h2", { text: say("finish_title") }), el("ol", {}, W.finish_steps.map(function (x) { return el("li", { text: x }); })),
        el("div", { class: "row" }, [
          el("button", { type: "button", class: "main", disabled: off, text: say("download_csv"), onclick: function () { download(c, L.csv(DEF, state, now()), "text/csv;charset=utf-8"); } }),
          el("button", { type: "button", class: "main", disabled: off, text: say("download_text"), onclick: function () {
            download(t, L.plain(DEF, state, now(), say("text_intro", { when: now(), name: i.name })), "text/plain;charset=utf-8"); } }),
          el("button", { type: "button", text: say("save"), onclick: saveFile })]),
        p(say("finish_note"), "after"), el("label", { for: "mail", class: "maillabel", text: say("mail_text") }), area,
        el("div", { class: "row" }, [
          el("a", { class: "button", href: "mailto:" + say("mail_to") + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(text.replace(/\n/g, "\r\n")), text: say("open_mail") }),
          el("button", { type: "button", text: say("copy"), onclick: function () {
            (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject()).then(function () { told.textContent = say("copied"); }, function () { area.select(); told.textContent = say("copy_failed"); });
          } }), clearButton()]), told]), say("review_title"));
  }

  var jump = "";
  function go(to) { if (current() === to) { render(); top(); } else location.hash = "#/" + to; }
  function render() {
    var to = current();
    if (to !== "start" && to !== "who" && me < 0) to = state.people.length || readDraft() ? "who" : "start";
    if (to === "who" && !state.people.length) { var d = readDraft(); if (d) state = d.state; }
    count();
    if (to === "who") who();
    else if (to === "finish") finish();
    else if (to.slice(0, 5) === "part/") part(to.slice(5));
    else start();
  }
  window.addEventListener("hashchange", function () {
    render();
    var j = jump && main.querySelector('[data-q="' + jump + '"]');
    jump = "";
    if (j) { j.scrollIntoView(); var i = j.querySelector("input:not([hidden]), textarea"); if (i) i.focus(); } else top();
  });
  document.getElementById("skip").textContent = say("skip_link");
  document.getElementById("skip").addEventListener("click", function (e) { e.preventDefault(); main.focus(); });
  render();
})();
