window.ONB = { version: "1", texts: { title: "T", review_empty: "Not answered", unknown: "Not known yet" }, groups: [
 { id: "a", number: 1, title: "Company", who: "Founder", questions: [
  { id: "name", number: "1.1", label: "Name", type: "text", required: true, use: "x" },
  { id: "host", number: "1.2", label: "Hosting", type: "one", use: "x", options: [{ value: "cloud", label: "Cloud" }, { value: "dc", label: "Own" }] }] },
 { id: "b", number: 2, title: "Data centre", who: "IT", questions: [
  { id: "kit", number: "2.1", label: "Kit", type: "many", use: "x", show: { any: [{ q: "host", has: ["dc"] }] }, options: [{ value: "fw", label: "Firewall" }, { value: "sw", label: "Switch" }] },
  { id: "fwn", number: "2.2", label: "How many", type: "number", min: 1, use: "x", show: { all: [{ q: "kit", has: ["fw"] }] } },
  { id: "makers", number: "2.3", label: "Makers", type: "many", use: "x", show: { any: [{ q: "host", has: ["dc"] }] }, options: [{ value: "x", label: "Other", other: true }] }] },
 { id: "c", number: 3, title: "News", who: "Anyone", questions: [
  { id: "news", number: "3.1", label: "News", type: "consent", use: "x" },
  { id: "note", number: "3.2", label: "Note", type: "longtext", use: "x" }] }] };
