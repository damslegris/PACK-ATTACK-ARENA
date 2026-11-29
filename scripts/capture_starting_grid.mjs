import { join } from 'node:path';

export default async function capture({ evaluate, errors, mkdir, outputDir, shot, writeFile }) {
  await mkdir(outputDir, { recursive: true });
  const cameras = {};
  const pose = `{ position: engine.camera.position.toArray(), quaternion: engine.camera.quaternion.toArray(),
    fov: engine.camera.fov, racers: manager.racers.length, time: manager.raceTime,
    racerZ: manager.getPlayerState().z }`;

  cameras.countdown = await evaluate(`(() => {
    const {manager,engine}=__PACK_ATTACK__;
    manager.startRace(2026);
    for(let i=0;i<23;i++) manager.updateFrame(1/30);
    manager.phase='PAUSED';
    return ${pose};
  })()`);
  await shot(join(outputDir, 'countdown.png'));

  cameras.chase = await evaluate(`(() => {
    const {manager,engine}=__PACK_ATTACK__;
    const player = manager.getPlayerState();
    manager.ui.updateHUD(manager.racers,player,0,null);
    manager.arcadeCam.snapBehindRacer(player);
    manager.arcadeCam.updateGameplay(engine.camera,player,0,0,0,false,0.1);
    engine.render();
    return ${pose};
  })()`);
  await shot(join(outputDir, 'chase.png'));

  for (const [name, targetZ] of [['launch', 3.4], ['approach', -5]]) {
    cameras[name] = await evaluate(`(() => {
      const {manager,engine}=__PACK_ATTACK__;
      const render = engine.render;
      try {
        engine.render=()=>{};
        while(manager.getPlayerState().z>${targetZ} && manager.raceTime<15) {
          manager.fastForwardSimulation(manager.raceTime+0.12);
        }
      } finally {
        engine.render=render;
      }
      if(manager.getPlayerState().z>${targetZ}) throw Error('Racer did not reach capture point');
      manager.phase='PAUSED';
      engine.render();
      return ${pose};
    })()`);
    await shot(join(outputDir, name + '.png'));
  }

  await writeFile(join(outputDir,'cameras.json'), JSON.stringify(cameras,null,2) + '\n');
  if (errors.length) throw Error(errors.join('\n'));
}
