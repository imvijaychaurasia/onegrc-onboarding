module.exports = { testDir: "tests", testMatch: "*.spec.js", fullyParallel: true, workers: 3, timeout: 60000, reporter: "line",
  webServer: { command: "node tests/server.js", url: "http://localhost:8123/index.html" }, use: { browserName: "chromium", acceptDownloads: true, locale: "en-GB" } };
