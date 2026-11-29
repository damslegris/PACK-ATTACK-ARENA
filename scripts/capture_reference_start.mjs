import { join } from 'node:path';

export default async function capture({evaluate,errors,mkdir,outputDir,shot,writeFile}) {
  await mkdir(outputDir, {recursive: true});
  const pose = `{
    camera: engine.camera.position.toArray(), orientation: engine.camera.quaternion.toArray(),
    fov: engine.camera.fov, racers: manager.racers.length, raceTime: manager.raceTime,
    player: {x: manager.getPlayerState().x, z: manager.getPlayerState().z}
  }`;

  const presentation = await evaluate(`(() => {
    const {engine,manager} = __PACK_ATTACK__;
    manager.startRace(2026);
    manager.updateFrame(1/60);
    manager.phase='PAUSED';
    document.querySelector('.hud-root').style.visibility='hidden';
    return ${pose};
  })()`);
  await shot(join(outputDir, 'presentation.png'));

  const gameplay = {};
  for (const [name,time] of [['launch',.17],['arch',1.20],['ascent',2.45]]) {
    gameplay[name] = await evaluate(`(() => {
      const {engine,manager} = __PACK_ATTACK__;
      document.querySelector('.hud-root').style.removeProperty('visibility');
      manager.fastForwardSimulation(${time});
      manager.phase='PAUSED';
      return ${pose};
    })()`);
    await shot(join(outputDir, name + '.png'));
  }
  await writeFile(join(outputDir,'cameras.json'), JSON.stringify({presentation,gameplay},null,2) + '\n');
  if (errors.length) throw Error(errors.join('\n'));
}
