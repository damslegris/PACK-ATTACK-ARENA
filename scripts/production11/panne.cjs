const { chromium } = require("playwright-core"),
  assert = require("node:assert/strict"),
  fs = require("node:fs/promises");
const [url, file] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch({
    executablePath: process.env.PACK_CHROME_BIN,
    args: [
      ...JSON.parse(process.env.PACK_CHROME_ARGS || "[]"),
      "--disable-webgl",
    ],
  });
  try {
    const p = await b.newPage();
    await p.goto(url);
    await p.waitForFunction(
      () =>
        document.querySelector("#boot-lbl")?.textContent.includes("WebGL 2"),
      null,
      { polling: 100, timeout: 25000 },
    );
    const report = await p.evaluate(() => ({
      notice: document.querySelector("#boot-lbl").textContent,
      disabled: document.querySelector("#btn-play").disabled,
      webgl2: !!document.createElement("canvas").getContext("webgl2"),
      ready: !!window.__PACK_ATTACK__?.ready,
    }));
    assert(report.disabled && !report.webgl2 && !report.ready);
    await fs.writeFile(file, JSON.stringify(report, null, 2) + "\n");
    console.log(report.notice);
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
