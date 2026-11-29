import assert from 'node:assert/strict';

const scenes = [
  ['01-grille', 10], ['02-compression', -61], ['03-convoyeurs', -155],
  ['04-transfert', -194], ['05-portiques-hauts', -269], ['06-ponts-mobiles', -315],
  ['07-bras-cartons', -452], ['08-station-tri', -518], ['09-croisement', -707],
  ['10-ascension', -809], ['11-descente', -1000], ['12-raccourci-final', -1168],
];

export default async ({ evaluate, shot, mkdir, writeFile, outputDir, errors }) => {
  await mkdir(outputDir, { recursive: true });
  const run = (body) => evaluate(`(() => { const {manager:m,engine:e}=__PACK_ATTACK__; ${body} })()`);
  await run(`m.selectedFactionIdx=0; m.startRace(2026); m.updateFrame(1/60); m.phase='PAUSED'; return true`);
  const report = [];
  for (const [name, station] of scenes) {
    const snapshot = await run(`
      const p=m.getPlayerState();
      if (${station}<0) {
        const render=e.render;
        try {
          e.render=()=>{};
          while(p.z>${station}+3 && m.raceTime<190) m.fastForwardSimulation(m.raceTime+0.18);
          m.autoPilotPlayer=true;
          for(let i=0;i<180 && p.z>${station};i++) m.updateFrame(1/60);
        } finally { e.render=render; }
      }
      m.phase='PAUSED'; m.autoPilotPlayer=false;
      e.render();
      return {station:p.z,x:p.x,height:p.y,time:m.raceTime,rank:p.liveRank,
        speedKmh:Math.hypot(p.vx,p.vz)*3.6, camera:e.camera.position.toArray(),
        platformLocations:m.world.animatedPlatforms.map(p=>p.group.position.toArray()),
        cargoLocations:m.world.animatedPushers.filter(o=>o.spec.cargo).map(o=>[o.spec.id,...o.mesh.position.toArray()])};
    `);
    assert(station > 0 || snapshot.station <= station, `Did not reach ${name}`);
    await shot(`${outputDir}/${name}.png`);
    report.push({ name, ...snapshot });
  }
  assert.deepEqual(errors, []);
  await writeFile(`${outputDir}/capture-locations.json`, JSON.stringify(report, null, 2) + '\n');
};
