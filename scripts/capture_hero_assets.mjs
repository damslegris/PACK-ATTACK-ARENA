import { join } from 'node:path';

const closeups = [
  ['canette', [.46,1.55,13.25], [0,.63,10.6], 33],
  ['portique', [5.4,5.2,14.3], [0,5.35,-6.65], 34],
  ['bras-ouest', [-8.6,8.65,6.4], [-10.35,7.62,-3.75], 29],
  ['bras-est', [8.8,8.65,6.4], [10.35,7.82,-3.18], 29],
];

export default async function capture({evaluate,errors,mkdir,outputDir,shot,writeFile}) {
  await mkdir(outputDir,{recursive:true});
  if (process.env.PACK_DOF === 'off') await evaluate('__PACK_ATTACK__.engine.depthOfFieldEnabled=false');
  const pose = `{
    position: engine.camera.position.toArray(),
    quaternion: engine.camera.quaternion.toArray(),
    fov: engine.camera.fov,
    anchors: manager.racers.map(({x,y,z})=>[x,y,z]),
    time: manager.raceTime,
    quality: engine.quality,
    exposure: engine.renderer.toneMappingExposure,
    directional: engine.sunLight.position.toArray(),
  }`;
  const record={};
  record.presentation=await evaluate(`(() => {
    const {engine,manager}=__PACK_ATTACK__;
    manager.startRace(2026);
    manager.updateFrame(1/60);
    manager.phase='PAUSED';
    document.querySelector('.hud-root').style.visibility='hidden';
    return ${pose};
  })()`);
  await shot(join(outputDir,'presentation.png'));
  for (const [name,pos,target,fov] of closeups) {
    record[name]=await evaluate(`(() => {
      const {engine,manager}=__PACK_ATTACK__;
      engine.camera.position.set(...${JSON.stringify(pos)});
      engine.camera.lookAt(...${JSON.stringify(target)});
      engine.camera.fov=${fov};
      engine.camera.updateProjectionMatrix();
      engine.render();
      return ${pose};
    })()`);
    await shot(join(outputDir,name+'.png'));
  }
  record.jeu=await evaluate(`(() => {
    const {engine,manager}=__PACK_ATTACK__;
    document.querySelector('.hud-root').style.removeProperty('visibility');
    manager.fastForwardSimulation(.17);
    manager.phase='PAUSED';
    return ${pose};
  })()`);
  await shot(join(outputDir,'jeu.png'));
  await writeFile(join(outputDir,'positions.json'),JSON.stringify(record,null,2)+'\n');
  if(errors.length) throw new Error(errors.join('\n'));
}
