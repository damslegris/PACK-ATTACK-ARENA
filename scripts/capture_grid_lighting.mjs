import assert from 'node:assert/strict';
import { join } from 'node:path';

export default async function capture({evaluate,errors,mkdir,outputDir,shot}) {
  await mkdir(outputDir,{recursive:true});
  const setup = await evaluate(`(() => {
    const {engine,manager} = __PACK_ATTACK__;
    manager.startRace(2026);
    manager.updateFrame(1/60);
    manager.phase='PAUSED';
    document.querySelector('.hud-root').style.visibility='hidden';
    return ['s1_start','s1_ascent'].map(name => {
      const mat=engine.scene.getObjectByName(name).material;
      return {map:!!mat.lightMap,intensity:mat.lightMapIntensity};
    });
  })()`);
  assert(setup.every(deck => deck.map && deck.intensity > 0));
  await shot(join(outputDir,'bounce-active.png'));
  await evaluate(`(() => {
    const {engine} = __PACK_ATTACK__;
    for (const name of ['s1_start','s1_ascent']) {
      engine.scene.getObjectByName(name).material.lightMapIntensity=0;
    }
    engine.render();
    return true;
  })()`);
  await shot(join(outputDir,'bounce-inactive.png'));
  if(errors.length) throw new Error(errors.join('\n'));
}
