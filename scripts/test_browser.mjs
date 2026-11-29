import assert from 'node:assert/strict';

export default async ({call,evaluate,shot,sleep,errors,mkdir,writeFile,outputDir: dir,loadToReadyMs}) => {
  await mkdir(dir, {recursive:true});
  const report = { browser: await call('Browser.getVersion'), loadToReadyMs, interaction: {}, races: [], performance: [] };
  const expression = source => evaluate(`(() => { const {manager:m,engine:e}=__PACK_ATTACK__; ${source} })()`);
  const click = async selector => {
    const {x,y} = await evaluate(`(() => {
      const r=document.querySelector(${JSON.stringify(selector)}).getBoundingClientRect();
      return {x:r.x+r.width/2,y:r.y+r.height/2};
    })()`);
    await call('Input.dispatchMouseEvent',{type:'mousePressed',x,y,button:'left',clickCount:1});
    await call('Input.dispatchMouseEvent',{type:'mouseReleased',x,y,button:'left',clickCount:1});
  };
  const waitFor = async (condition, timeout = 18000) => {
    const started = Date.now();
    while (!(await evaluate(condition))) {
      assert(Date.now()-started<timeout, `Timeout waiting for ${condition}`);
      await sleep(75);
    }
  };
  const key = async (code,k,down,virtual) => call('Input.dispatchKeyEvent', {
    type:down?'keyDown':'keyUp',code,key:k,windowsVirtualKeyCode:virtual
  });
  const press = async (...args) => { const [code,k,virtual] = args; await key(code,k,true,virtual); await key(code,k,false,virtual); };
  assert.equal(await expression('return m.phase'), 'TITLE');
  await click('#btn-play');
  assert.equal(await expression('return m.phase'), 'GARAGE');
  if (process.env.PACK_PASS10) {
    for (let faction = 0; faction < 6; faction++) {
      await click(`[data-fac="${faction}"]`);
      for (let skin = 0; skin < 4; skin++) {
        await click(`[data-skin="${skin}"]`);
        assert.deepEqual(await expression('return [m.selectedFactionIdx,m.selectedSkinIdx,!!m.garageGroup]'),
          [faction, skin, true]);
      }
    }
    await click('[data-fac="0"]');
    const accessoryCount = await evaluate("document.querySelectorAll('[data-acc]').length");
    for (let accessory = 0; accessory < accessoryCount; accessory++) {
      await click(`[data-acc="${accessory}"]`);
      assert.equal(await expression('return m.selectedAccessoryIdx'), accessory);
    }
    report.garageCoverage = { factionSkinCombinations: 24, accessories: accessoryCount };
  }
  await click('[data-fac="0"]');
  for (let skin = 0; skin < 4; skin++) {
    await click(`[data-skin="${skin}"]`);
    assert(await expression(`
      const wanted=m.assets.skinTextures.get('01_${skin}');
      let matched=false;
      m.garageGroup.traverse(({material}) => {
        for (const part of Array.isArray(material) ? material : [material]) {
          if (part?.name.startsWith('Mat_Body_Wrap') && part.map===wanted && part.isMeshPhysicalMaterial) matched=true;
        }
      });
      return matched;
    `));
  }
  await click('[data-acc="2"]');
  assert(await expression("return !!m.garageGroup.getObjectByName('acc_cap')"));
  await click('[data-fac="3"]');
  await click('[data-skin="2"]');
  await click('[data-acc="2"]');
  assert.deepEqual(await expression('return [m.selectedFactionIdx,m.selectedSkinIdx,m.selectedAccessoryIdx]'), [3,2,2]);
  assert.equal(await evaluate("document.querySelectorAll('[data-fac]').length"),6);
  assert.equal(await evaluate("document.querySelectorAll('[data-skin]').length"),4);
  await click('#btn-start-race');
  assert.equal(await expression('return m.phase'), 'COUNTDOWN');
  await expression(`
    const step = m.physics.step.bind(m.physics);
    window.paPhysicsEvents = [];
    m.physics.step = (...args) => {
      const events = step(...args);
      for (const event of events) paPhysicsEvents.push(event);
      return events;
    };
    return true;
  `);
  assert.deepEqual(await expression('return m.racers.reduce((a,r)=>(a[r.faction.index]++,a),Array(6).fill(0))'),[2,2,2,2,2,2]);
  await waitFor("__PACK_ATTACK__.manager.phase==='RACING'");
  const startZ = await expression('return m.getPlayerState().z');
  await key('ArrowUp','ArrowUp',true,38);
  await sleep(520);
  await key('ArrowUp','ArrowUp',false,38);
  assert(await expression('return m.getPlayerState().z')<startZ-0.55,'Forward input did not move racer');
  for (const [code,k,virtual] of [['KeyW','w',87], ['KeyZ','z',90]]) {
    await key(code,k,true,virtual);
    assert.equal(await expression('return m.controller.sampleInput(0,0).moveZ'),-1);
    await key(code,k,false,virtual);
  }
  await press('Space',' ',32);
  await waitFor("paPhysicsEvents.some(x=>x.kind==='JUMP'&&x.racerIndex===__PACK_ATTACK__.manager.getPlayerState().index)");
  await press('ShiftLeft','Shift',16);
  await waitFor("paPhysicsEvents.some(x=>x.kind==='DASH'&&x.racerIndex===__PACK_ATTACK__.manager.getPlayerState().index)");
  await press('Escape','Escape',27);
  assert.equal(await expression('return m.phase'),'PAUSED');
  await click('#btn-pause-resume');
  assert.equal(await expression('return m.phase'),'RACING');
  await press('KeyR','r',82);
  assert.equal(await expression('return m.phase'),'COUNTDOWN');
  const audio = await expression('return {state:m.audio.ctx?.state,decoded:m.audio.buffers.size,music:m.audio.currentMusicKey,sourcePlaying:!!m.audio.currentMusicSource}');
  assert.equal(audio.state,'running');
  assert.equal(audio.decoded,20);
  assert.equal(audio.music,'music_race');
  assert(audio.sourcePlaying);
  report.interaction = {title:true, sixFactions:true, fourSkinsPerFaction:true, canSkinsAndCap:true, selectedCosmetic:true,countdown:true,roster:12, arrowsMove:true,wasdAndZqsdForward:true,jump:true,dash:true,escape:true,restart:true,audio};

  for (const [seed,faction] of [[2026,0],[2028,2],[2031,5]]) {
    const result = await expression(`
      m.selectedFactionIdx=${faction};
      m.selectedSkinIdx=0;
      m.selectedAccessoryIdx=0;
      m.startRace(${seed});
      m.autoPilotPlayer=true;
      m.audio.muted=true;
      m.audio.syncGains();
      paPhysicsEvents.length=0;
      const render=e.render;
      const playSfx=m.audio.playSfx;
      try {
        e.render=()=>{};
        m.audio.playSfx=()=>{};
        for(let i=0; i<4300 && m.phase!=='RESULTS'; i++) m.updateFrame(0.05);
      } finally {
        e.render=render;
        m.audio.playSfx=playSfx;
        m.autoPilotPlayer=false;
      }
      const player=m.getPlayerState();
      const events={};
      const playerEvents={};
      for(const event of paPhysicsEvents){
        events[event.kind]=(events[event.kind]||0)+1;
        if(event.racerIndex===player.index) playerEvents[event.kind]=(playerEvents[event.kind]||0)+1;
      }
      m.updateFrame(1/60);
      return {
        phase:m.phase,seed:${seed},faction:${faction+1},finished:player.finished,
        time:player.finishTime,rank:player.liveRank,triScore:player.triScore,events,playerEvents,
        resultsRows:document.querySelectorAll('.results-table tbody tr').length,
        ranks:m.racers.map(r=>r.liveRank)
      };
    `);
    assert.equal(result.phase,'RESULTS');
    assert(result.finished);
    assert.equal(result.resultsRows,12);
    assert.equal(new Set(result.ranks).size, 12);
    assert.equal(result.playerEvents.CHECKPOINT,7);
    assert(result.playerEvents.OPTIMAL_SORT || result.playerEvents.OPTIQUE_SORT);
    assert(result.events.OBSTACLE_HIT);
    report.races.push(result);
    if (seed===2026) await shot(dir+'/11-results.png');
    await click('#btn-res-replay');
    assert.equal(await expression('return m.phase'),'COUNTDOWN');
  }
  report.interaction.replay = true;
  report.renderer = await expression(`
    const gl=e.renderer.getContext();
    const ext=gl.getExtension('WEBGL_debug_renderer_info');
    return {vendor:gl.getParameter(ext?.UNMASKED_VENDOR_WEBGL||gl.VENDOR),
      renderer:gl.getParameter(ext?.UNMASKED_RENDERER_WEBGL||gl.RENDERER),
      viewport:[gl.drawingBufferWidth,gl.drawingBufferHeight],
      devicePixelRatio:window.devicePixelRatio};
  `);
  const performanceSpots = process.env.PACK_PASS10
    ? [10, -166, -324, -464, -643, -1010].map(z => ['HIGH', z])
    : [['HIGH',10],['HIGH',-464],['HIGH',-1010],['MEDIUM',-464]];
  for(const [quality,z] of performanceSpots) {
    const sample = await expression(`
      m.selectedFactionIdx=0;
      m.startRace(2026);
      e.setQuality('${quality}');
      const render=e.render;
      if (${z}<0) {
        e.render=()=>{};
        while(m.getPlayerState().z>${z} && m.raceTime<150) m.fastForwardSimulation(m.raceTime+0.24);
        e.render=render;
      } else {
        m.fastForwardSimulation(0.02);
      }
      const startZ=m.getPlayerState().z;
      m.autoPilotPlayer=true;
      m.cpuStepMs.length=0;
      m.frameTimesMs.length=0;
      const intervals=[];
      const drawCalls=[];
      const triangles=[];
      return new Promise(resolve=>{
        let last;
        const tick=now=>{
          if(last!==undefined) {
            intervals.push(now-last);
            drawCalls.push(e.renderer.info.render.calls);
            triangles.push(e.renderer.info.render.triangles);
          }
          last=now;
          if(intervals.length<130) return requestAnimationFrame(tick);
          const values=intervals.slice(10);
          const n=values.length;
          const average=xs=>xs.reduce((a,b)=>a+b,0)/xs.length;
          const sort=values.slice().sort((a,b)=>a-b);
          m.autoPilotPlayer=false;
          resolve({
            quality:'${quality}',targetZ:${z},startZ,endZ:m.getPlayerState().z,n,
            fps:1000/average(values),p50Ms:sort[Math.ceil(n*.5)-1],p95Ms:sort[Math.ceil(n*.95)-1],
            maxMs:sort.at(-1),spikesOver33ms:values.filter(x=>x>33.34).length,
            averageDrawCalls:average(drawCalls.slice(10)),averageTriangles:average(triangles.slice(10)),
            averageCpuUpdateMs:average(m.cpuStepMs.slice(10)),
            averageCpuUpdateAndSubmissionMs:average(m.frameTimesMs.slice(10))
          });
        };
        requestAnimationFrame(tick);
      });
    `);
    report.performance.push(sample);
  }
  if (process.env.PACK_FULL_RACE) {
    if (process.env.PACK_RECORD_RACE) {
      report.recording = await evaluate(`(() => {
        const canvas = document.querySelector('#game-canvas');
        const stream = canvas.captureStream(24);
        const mimeType = ['video/webm;codecs=vp9', 'video/webm;codecs=vp8'].find(x => MediaRecorder.isTypeSupported(x));
        const recorder = new MediaRecorder(stream, { mimeType, videoBitsPerSecond: 6_000_000 });
        const chunks = [];
        const stopped = new Promise(resolve => recorder.addEventListener('stop', () => {
          stream.getTracks().forEach(track => track.stop());
          resolve(new Blob(chunks, { type: recorder.mimeType }));
        }, { once: true }));
        recorder.ondataavailable = event => { if (event.data.size) chunks.push(event.data); };
        recorder.start(1000);
        window.packRaceRecording = { recorder, stopped };
        return { mimeType, width: canvas.width, height: canvas.height, requestedFps: 24, source: 'Canvas; excludes DOM HUD' };
      })()`);
    }
    report.fullRenderedRace = await expression(`
      e.setQuality('HIGH');
      m.selectedFactionIdx=0;
      m.selectedSkinIdx=0;
      m.selectedAccessoryIdx=0;
      m.audio.muted=false;
      m.audio.syncGains();
      m.startRace(2026);
      m.autoPilotPlayer=true;
      paPhysicsEvents.length=0;
      return new Promise((resolve,reject)=>{
        const started=performance.now();
        const intervals=[];
        let last;
        let peakDrawCalls=0;
        let peakTriangles=0;
        const tick=now=>{
          if(m.phase==='RACING') {
            if(last!==undefined) intervals.push(now-last);
            last=now;
            peakDrawCalls=Math.max(peakDrawCalls,e.renderer.info.render.calls);
            peakTriangles=Math.max(peakTriangles,e.renderer.info.render.triangles);
          }
          if(m.phase==='RESULTS'){
            m.autoPilotPlayer=false;
            const sorted=intervals.slice().sort((a,b)=>a-b);
            const player=m.getPlayerState();
            resolve({
              frames:intervals.length,
              meanFps:1000*intervals.length/intervals.reduce((a,b)=>a+b,0),
              p95Ms:sorted[Math.ceil(sorted.length*.95)-1],
              p99Ms:sorted[Math.ceil(sorted.length*.99)-1],
              maxMs:sorted.at(-1),
              spikesOver33ms:intervals.filter(x=>x>33.34).length,
              wallSeconds:(now-started)/1000,
              officialSeconds:player.finishTime,position:player.liveRank,triScore:player.triScore,
              checkpointCount:paPhysicsEvents.filter(x=>x.kind==='CHECKPOINT'&&x.racerIndex===player.index).length,
              peakDrawCalls,peakTriangles
            });
            return;
          }
          if(now-started>200000) return reject(Error('Full real-time race did not finish'));
          requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
    `);
    assert.equal(report.fullRenderedRace.checkpointCount,7);
    await shot(dir+'/11-results.png');
    if (process.env.PACK_RECORD_RACE) {
      const size = await evaluate(`(async () => {
        const {recorder,stopped}=window.packRaceRecording;
        recorder.stop();
        window.packRaceBlob=await stopped;
        return window.packRaceBlob.size;
      })()`);
      const chunks = [];
      for (let offset = 0; offset < size; offset += 750_000) {
        const data = await evaluate(`new Promise((resolve,reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result.split(',')[1]);
          reader.onerror = reject;
          reader.readAsDataURL(window.packRaceBlob.slice(${offset},${offset + 750_000}));
        })`);
        chunks.push(Buffer.from(data, 'base64'));
      }
      assert(size > 100_000);
      await writeFile(dir+'/course-integrale.webm', Buffer.concat(chunks, size));
      report.recording.bytes = size;
    }
  }

  report.errors = [...errors];
  await writeFile(dir+'/browser-qa.json',JSON.stringify(report,null,2)+'\n');
  assert.deepEqual(errors,[]);
  console.log(JSON.stringify(report,null,2));
};
