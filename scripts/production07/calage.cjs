const [url, out, wide] = process.argv.slice(2);
require("./atelier.cjs")(
  url,
  out,
  { width: 720, height: 405 },
  async ({ p, click, dt, press, run, save }) => {
    const js = await require("esbuild").build({
      entryPoints: [__dirname + "/enveloppes.ts"],
      bundle: true,
      format: "iife",
      globalName: "Gabarit",
      write: false,
    });
    await p.addScriptTag({ content: js.outputFiles[0].text });
    await click("btn-options");
    await click("btn-inspect");
    await press("KeyG");
    await dt(0.02);
    const rows = await run("Gabarit.gouges(w,arg)", !!wide);
    await save("gabarits", rows);
    if (!wide)
      require("node:assert/strict")(
        rows.length === 6 &&
          rows.every((r) => r.volumes === 9 && !r.parts.length),
        JSON.stringify(rows),
      );
    console.log(rows.length, "stations/mains contrôlées");
  },
);
