const assert = require("node:assert/strict"),
  { chromium } = require("playwright-core"),
  fs = require("node:fs/promises");
const [url, file] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch({
    executablePath: process.env.PACK_CHROME_BIN,
    args: JSON.parse(process.env.PACK_CHROME_ARGS || "[]"),
  });
  try {
    const p = await b.newPage({ viewport: { width: 940, height: 780 } }),
      errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("response", (r) => {
      if (r.status() >= 400) errors.push(r.status() + " " + r.url());
    });
    await p.goto(new URL("review/production12/", url).href);
    const rows = await p.evaluate(async () => {
      const change = (id, v) => {
          const s = document.getElementById(id);
          s.value = v;
          s.dispatchEvent(new Event("change"));
        },
        rows = [];
      for (const q of ["m", "f", "h"]) {
        change("profile", q);
        for (const o of [...document.querySelectorAll("#edition option")]) {
          change("edition", o.value);
          for (const k of document.querySelectorAll("#place option")) {
            change("place", k.value);
            const im = document.querySelector("#plate");
            await im.decode();
            if (
              im.naturalWidth !== 704 ||
              im.naturalHeight !== 396 ||
              im.src !== document.querySelector("#full").href
            )
              throw Error(im.src);
            rows.push([q, o.value, k.value]);
          }
        }
      }
      return rows;
    });
    assert.equal(rows.length, 49);
    const movies = await p.evaluate(async () => {
      const v = document.querySelector("video"),
        s = document.querySelector("#film"),
        rows = [];
      for (const o of s.options) {
        const load = new Promise((ok, no) => {
          v.onloadedmetadata = ok;
          v.onerror = no;
        });
        s.value = o.value;
        s.dispatchEvent(new Event("change"));
        v.load();
        await load;
        const seek = new Promise((ok, no) => {
          v.onseeked = ok;
          v.onerror = no;
        });
        v.currentTime = v.duration * 0.5;
        await seek;
        rows.push({
          name: o.value,
          seconds: v.duration,
          size: [v.videoWidth, v.videoHeight],
          seek: v.currentTime,
        });
      }
      return rows;
    });
    assert.equal(movies.length, 5);
    assert(movies.every((m) => m.seek > 0));
    const status = (
      await p.request.get(
        new URL("review/production12/medias/virage.mp4", url).href,
        { headers: { Range: "bytes=0-1023" } },
      )
    ).status();
    assert.equal(status, 206);
    assert.deepEqual(errors, []);
    await fs.writeFile(
      file,
      JSON.stringify(
        { picturesDecoded: rows.length, movies, status, errors },
        null,
        2,
      ) + "\n",
    );
    console.log(rows.length, movies.length, status);
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
