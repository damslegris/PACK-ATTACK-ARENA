const { chromium } = require("playwright-core"),
  assert = require("node:assert/strict"),
  fs = require("node:fs/promises");
const [url, file] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch({
    executablePath: process.env.PACK_CHROME_BIN,
    args: JSON.parse(process.env.PACK_CHROME_ARGS || "[]"),
  });
  try {
    const p = await b.newPage({ viewport: { width: 640, height: 360 } });
    await p.addInitScript(() => {
      const observer = new MutationObserver(() => {
        if (
          document.querySelector(".boot-status") &&
          document.querySelector(".poster-chips i")
        ) {
          const s = getComputedStyle(document.querySelector(".poster-chips i"));
          window.bootPoster = [s.visibility, s.animationPlayState];
          observer.disconnect();
        }
      });
      observer.observe(document, { subtree: true, childList: true });
    });
    await p.goto(url);
    await p.waitForFunction(() => window.__PACK_ATTACK__?.ready, null, {
      polling: 100,
      timeout: 180000,
    });
    const wait = (fn) =>
      p.waitForFunction(fn, null, { polling: 150, timeout: 60000 });
    await p.keyboard.press("F8");
    await p.locator("#btn-options").click({ force: true });
    await p.locator("#btn-inspect").click({ force: true });
    await wait(
      () =>
        __PACK_ATTACK__.manager.phase === "INSPECTION" &&
        !document.querySelector("#frame-meter").hidden,
    );
    await p.keyboard.press("KeyH");
    await wait(
      () =>
        __PACK_ATTACK__.manager.desk.hidden &&
        document.querySelector("#frame-meter").hidden &&
        document.querySelector(".inspection-desk").hidden,
    );
    const result = await p.evaluate(() => {
      const m = __PACK_ATTACK__.manager;
      const allowed = ["Digit3", "Digit4", "Digit5"].map((code) =>
        window.dispatchEvent(
          new KeyboardEvent("keydown", {
            code,
            metaKey: true,
            shiftKey: true,
            cancelable: true,
            bubbles: true,
          }),
        ),
      );
      return {
        build: __PACK_ATTACK__.build,
        allowed,
        bootPoster: window.bootPoster,
        sector: m.getPlayerState().z,
        crew: m.racers.length,
        brains: m.botBrains.filter(Boolean).length,
        hidden: m.desk.hidden,
        meterHidden: document.querySelector("#frame-meter").hidden,
      };
    });
    assert.deepEqual(result.bootPoster, ["hidden", "paused"]);
    assert(
      result.allowed.every(Boolean) && result.crew === 1 && !result.brains,
    );
    await p.keyboard.press("KeyH");
    await wait(() => !document.querySelector("#frame-meter").hidden);
    await p.keyboard.press("F8");
    await p.keyboard.press("Escape");
    await wait(() => __PACK_ATTACK__.manager.phase === "TITLE");
    await fs.writeFile(file, JSON.stringify(result, null, 2) + "\n");
    console.log(
      "H interrompt la régie ; Cmd+Maj+3/4/5 non interceptés au niveau DOM, pas un test macOS physique.",
    );
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
