import assert from 'node:assert/strict';

export default async ({ call, evaluate, shot, mkdir, writeFile, outputDir, errors }) => {
  await mkdir(outputDir, { recursive: true });
  const capture = (name) => shot(`${outputDir}/${name}.png`);
  const state = (body) => evaluate(`(() => { const { manager:m, engine:e } = __PACK_ATTACK__; ${body} })()`);

  // Keep the real renderer and simulation, stepping the fixed-seed race to each camera cue.
  const results = [];
  for (const [name, faction, fromZ, toZ] of [
    ['usine-cartons', 0, -447, -451],
    ['approche-bac-jaune', 0, -515, -520],
    ['approche-reemploi', 2, -515, -520],
    ['super-boost', 0, -548, -553],
    ['descente', 0, -969, -985],
    ['raccourci', 0, -1164, -1171],
  ]) {
    const row = await state(`
      m.selectedFactionIdx = ${faction};
      m.startRace(2026);
      const player = m.getPlayerState();
      const render = e.render;
      try {
        e.render = () => {};
        while (player.z > ${fromZ} && m.raceTime < 180) m.fastForwardSimulation(m.raceTime + 0.18);
        m.autoPilotPlayer = true;
        for (let i = 0; i < 240 && player.z > ${toZ}; i++) m.updateFrame(1 / 60);
      } finally {
        e.render = render;
      }
      m.phase = 'PAUSED';
      m.autoPilotPlayer = false;
      return {
        z: player.z, speedKmh: Math.hypot(player.vx, player.vz) * 3.6, fov: e.camera.fov,
        dash: player.dashTimer, boost: player.boostTimer, downhill: player.onDownhill,
        route: document.querySelector('#hud-route:not(.hidden)')?.textContent ?? '',
        trail: m.particles.boostTrail.visible,
      };
    `);
    assert(row.z <= toZ);
    if (name.includes('bac-jaune')) assert.match(row.route, /← BAC JAUNE/);
    if (name.includes('reemploi')) assert.match(row.route, /RÉEMPLOI →/);
    if (name === 'super-boost') assert(row.boost > 0.5 && row.trail && row.speedKmh > 75);
    if (name === 'descente') assert(row.downhill && row.fov > 58);
    if (name === 'raccourci') assert.match(row.route, /RACCOURCI CENTRAL/);
    await capture(name);
    results.push({ name, ...row });
  }
  assert.deepEqual(errors, []);
  await writeFile(`${outputDir}/captures.json`, JSON.stringify(results, null, 2) + '\n');
};
