// Smoke the *local* GitHub Desktop launch procedure and comparison book from
// a clean checkout. No npm or playwright installation in the served directory.
// Run from a QA installation: node smoke.cjs /path/to/clean/checkout [port]
const path = require('node:path');
const assert = require('node:assert/strict');
const {spawn} = require('node:child_process');
const {once} = require('node:events');
const {createInterface} = require('node:readline');
const {chromium} = require('playwright-core');
const [dir,port='8101'] = process.argv.slice(2);

(async () => {
  assert(dir, 'Supply the checkout that a user would open in GitHub Desktop');
  const server = spawn('python3', ['scripts/serve.py', port], {cwd: path.resolve(dir),stdio:['ignore','pipe','ignore']});
  const exit = once(server, 'exit');
  let browser;
  try {
    const line = await Promise.race([once(createInterface({input:server.stdout}),'line'),exit]);
    assert(String(line[0]).includes(`127.0.0.1:${port}`), 'Player server did not start');
    const origin=`http://127.0.0.1:${port}`;
    browser = await chromium.launch({executablePath:process.env.PACK_CHROME_BIN,args:JSON.parse(process.env.PACK_CHROME_ARGS||'[]')});
    const p=await browser.newPage({viewport:{width:1000,height:740}}),errors=[],external=[];
    p.on('pageerror', e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
    p.on('request',r=>{if(/^https?:/.test(r.url())&&new URL(r.url()).origin!==origin)external.push(r.url())});
    p.on('response',r=>{if(r.status()>=400)errors.push(`${r.status()} ${r.url()}`)});
    await p.goto(origin+'/review/production02/');await p.evaluate(()=>document.fonts.ready);
    assert.equal(await p.locator('select option').count(),12);
    for(let i=0;i<12;i++){
      await p.selectOption('#station',{index:i});await p.evaluate(async()=>{await Promise.all(['old','new'].map(id=>document.getElementById(id).decode()))});
      assert.equal(await p.locator('#full-run').isVisible(),i>=8);
    }
    await p.focus('#split');await p.keyboard.press('Home');await p.keyboard.press('ArrowRight');assert.equal(await p.locator('#percent').textContent(),'1%');
    await p.locator('#gallery').scrollIntoViewIfNeeded();await p.evaluate(async()=>{await Promise.all([...document.querySelectorAll('.gallery img')].map(i=>{i.loading='eager';return i.decode()}))});
    assert.equal(await p.locator('.gallery img').count(),9);
    const film=await p.evaluate(async()=>{const v=document.querySelector('video');if(!v.canPlayType('video/mp4'))return {supported:false};return new Promise((res,rej)=>{const id=setTimeout(()=>rej(Error('Video metadata timeout')),20000);v.onloadedmetadata=()=>{clearTimeout(id);res({supported:true,width:v.videoWidth,height:v.videoHeight,seconds:v.duration})};v.onerror=()=>{clearTimeout(id);rej(Error('Movie could not be opened'))};v.preload='metadata';v.load()});});
    if(film.supported)assert.deepEqual(film,{supported:true,width:848,height:480,seconds:8});
    await p.setViewportSize({width:390,height:844});assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    await p.setViewportSize({width:848,height:480});await p.addInitScript(()=>{requestAnimationFrame=()=>0});
    await p.goto(origin+'/');await p.waitForFunction(()=>window.__PACK_ATTACK__?.ready,null,{polling:150,timeout:150000});
    const result=await p.evaluate(()=>{const {manager:m,engine:e}=__PACK_ATTACK__;const initial=m.phase;document.querySelector('#btn-play').click();const garage=m.phase;document.querySelector('#btn-start-race').click();const grid=m.phase;
      m.autoPilotPlayer=true;const draw=e.render;try{e.render=()=>{};for(let i=0;i<9000&&m.phase!=='RESULTS';i++)m.updateFrame(1/60)}finally{e.render=draw;m.autoPilotPlayer=false}e.render();const finish=m.phase,rows=document.querySelectorAll('.results-table tbody tr').length;document.querySelector('#btn-res-replay').click();return {initial,garage,grid,finish,rows,replay:m.phase,racers:m.racers.length};});
    assert.deepEqual(result,{initial:'TITLE',garage:'GARAGE',grid:'COUNTDOWN',finish:'RESULTS',rows:12,replay:'COUNTDOWN',racers:12});
    assert.deepEqual(errors,[]);assert.deepEqual(external,[]);
    console.log(JSON.stringify({browser:browser.version(),pairs:12,details:9,film,flow:result,errors,external}));
  } finally { if(browser)await browser.close();server.kill('SIGTERM');await exit; }
})().catch(e=>{console.error(e);process.exitCode=1});
