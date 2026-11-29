import assert from 'node:assert/strict';
import { join } from 'node:path';

const views = [
  ['grille', `
    manager.startRace(2026);
    manager.updateFrame(1/60);
    document.querySelector('.hud-root').style.visibility='hidden';
  `],
  ['descente', `
    document.querySelector('.hud-root').style.removeProperty('visibility');
    const render=engine.render;
    try {
      engine.render=()=>{};
      while(manager.getPlayerState().z>-1015 && manager.raceTime<170) {
        manager.fastForwardSimulation(manager.raceTime+.32);
      }
    } finally {
      engine.render=render;
    }
    if(manager.getPlayerState().z>-1015) throw Error('Descent not reached');
  `],
  ['garage', `
    manager.enterGarage();
    manager.garageDragging=true;
    manager.garageOrbitYaw=.28;
    manager.raceTime=0;
    manager.updateFrame(1/60);
  `],
];

export default async function capture({evaluate,errors,mkdir,outputDir,shot,writeFile}) {
  await mkdir(outputDir,{recursive:true});
  const data={};
  for(const [name, prepare] of views) {
    data[name]=await evaluate(`(() => {
      const {engine,manager}=__PACK_ATTACK__;
      ${prepare}
      manager.phase='PAUSED';
      const changeFocus=enabled=>{
        engine.depthOfFieldEnabled=enabled;
        engine.render();
      };
      window.setFocusComparison=changeFocus;
      changeFocus(false);
      return {
        position:engine.camera.position.toArray(), fov:engine.camera.fov, time:manager.raceTime,
        speed:Math.hypot(manager.getPlayerState()?.vx||0,manager.getPlayerState()?.vz||0)
      };
    })()`);
    await shot(join(outputDir,name+'-sans.png'));
    await evaluate('setFocusComparison(true)');
    await shot(join(outputDir,name+'-avec.png'));
    data[name].cost=await evaluate(`(() => {
      const {engine}=__PACK_ATTACK__;
      const gl=engine.renderer.getContext();
      const frames=8;
      const samples=[];
      function batch(enabled) {
        engine.depthOfFieldEnabled=enabled;
        gl.finish();
        const begin=performance.now();
        for(let i=0;i<frames;i++) engine.render();
        gl.finish();
        return (performance.now()-begin)/frames;
      }
      batch(false);
      batch(true);
      for(let i=0;i<8;i++) {
        let off,on;
        if(i%2===0) { off=batch(false); on=batch(true); }
        else { on=batch(true); off=batch(false); }
        samples.push({off,on,delta:on-off});
      }
      engine.depthOfFieldEnabled=true;
      const median=key=>{
        const values=samples.map(sample=>sample[key]).sort((a,b)=>a-b);
        return (values[3]+values[4])/2;
      };
      return {
        method:'Median milliseconds per frame from alternating blocks, CPU plus WebGL completion (gl.finish)',
        framesPerBlock:frames, samples, offMs:median('off'), onMs:median('on'), deltaMs:median('delta'),
      };
    })()`);
  }
  assert(data.descente.speed>15);
  await writeFile(join(outputDir,'cout.json'),JSON.stringify(data,null,2)+'\n');
  if(errors.length) throw Error(errors.join('\n'));
}
