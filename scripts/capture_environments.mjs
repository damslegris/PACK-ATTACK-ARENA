import { join } from 'node:path';

const checkpoints = [
  [-79, 'chicanes'],
  [-183, 'conveyor-viaduct'],
  [-385, 'transfer-platforms'],
  [-419, 'factory-arrival'],
  [-468, 'sorting'],
  [-526, 'sorting-gates'],
  [-878, 'ascent'],
  [-929, 'summit'],
  [-1016, 'descent'],
  [-1050, 'descent-sprint'],
  [-1094, 'descent-exchange'],
  [-1300, 'finish'],
];

export default async function capture({ evaluate, errors, mkdir, outputDir, shot, writeFile }) {
  await mkdir(outputDir, { recursive: true });
  const record = {};
  const grid = await evaluate(`(() => {
    const {manager,engine}=__PACK_ATTACK__;
    manager.startRace(2026);
    for(let i=0;i<23;i++) manager.updateFrame(1/30);
    manager.phase='PAUSED';
    return { position:engine.camera.position.toArray(), racers:manager.racers.length };
  })()`);
  await shot(join(outputDir, 'grid.png'));
  record.grid = grid;
  await evaluate(`(() => {
    const {manager,engine}=__PACK_ATTACK__;
    const player=manager.getPlayerState();
    manager.ui.updateHUD(manager.racers,player,0,null);
    manager.arcadeCam.snapBehindRacer(player);
    manager.arcadeCam.updateGameplay(engine.camera,player,0,0,0,false,0.1);
    engine.render();
    return true;
  })()`);
  await shot(join(outputDir, 'grid-chase.png'));

  for (const [z, name] of checkpoints) {
    record[name] = await evaluate(`(() => {
      const {manager,engine}=__PACK_ATTACK__;
      const render=engine.render;
      try {
        engine.render=()=>{};
        while(manager.getPlayerState().z>${z} && manager.raceTime<210 && !manager.getPlayerState().finished) {
          manager.fastForwardSimulation(manager.raceTime+0.22);
        }
      } finally {
        engine.render=render;
      }
      manager.phase='PAUSED';
      engine.render();
      const p=manager.getPlayerState();
      if(p.z>${z}) throw Error('Racer did not reach capture point');
      return {z:p.z,x:p.x,y:p.y,time:manager.raceTime,
        camera:engine.camera.position.toArray(),speed:Math.hypot(p.vx,p.vz)};
    })()`);
    await shot(join(outputDir, name + '.png'));
  }

  await writeFile(join(outputDir,'capture-positions.json'), JSON.stringify(record,null,2) + '\n');
  if (errors.length) throw Error(errors.join('\n'));
}
