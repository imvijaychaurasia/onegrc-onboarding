# OneGRC onboarding questionnaire

One static page. It asks a company what OneGRC will look after, and gives two files to download: a CSV and a text to read.
The company sends both to support@onegrc.in. The page itself sends nothing, loads nothing from elsewhere and sets no cookie.
A draft stays in the browser of the person who fills it in.

**Never put a filled-in questionnaire into this repository.** What is committed cannot be erased.

| File | What it is |
|---|---|
| `content.json` | The questions, their order and their branches |
| `words.json` | The other words of the page |
| `questions.js` | Made from the two by `node make.js`. Do not edit it |
| `logic.js` | Branches, checks, the CSV, the saved file |
| `app.js`, `app.css`, `index.html` | The page |

## Change a question

1. Change `content.json`. An `id` never changes once the page is out: files that people saved depend on it.
   When questions come, go or change their number, raise `version`.
2. `node make.js && node tests/check-questions.js && node --test tests/logic.test.js`
3. `npx playwright test` (version 1.64.1) runs the page in a browser: every branch, save and open again, hostile text,
   the keyboard alone, light and dark, 1280 and 320 pixels.

## Fonts

Inter and JetBrains Mono, under the SIL Open Font License. The licences are in `assets/`.
