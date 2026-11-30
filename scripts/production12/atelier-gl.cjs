const [url, out] = process.argv.slice(2);
require("../production07/atelier.cjs")(
  url,
  out,
  { width: 480, height: 270 },
  async ({ p, run, save }) => {
    p.on("console", (m) => console.log(m.type(), m.text().slice(0, 6000)));
    const rows = [];
    await run("m.startRace(2026)");
    for (const q of ["MEDIUM", "PERFORMANCE", "HIGH", "MEDIUM"]) {
      const r = await run(
        `(()=>{const gl=e.renderer.getContext();e.chooseQuality(arg);m.updateFrame(1/60);const before=gl.getError();draw();return {q:arg,before,after:gl.getError(),aa:e.aaLabel}})()`,
        q,
      );
      rows.push(r);
      console.log(r);
    }
    await save("gl", rows);
    if (rows.some((r) => r.before || r.after)) throw Error("GL");
  },
).catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
