import { writeFile, mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
const [strategy, outputDir] = process.argv.slice(2);
if (!strategy || !outputDir) throw Error('Usage: node scripts/browser_driver.mjs <script.mjs> <output-dir>');
const browserUrl = process.env.PACK_CHROME_DEBUG || 'http://127.0.0.1:9227';
const gameUrl = process.env.PACK_GAME_URL || 'http://127.0.0.1:8080/';
const pages = (await (await fetch(new URL('/json/list', browserUrl))).json()).filter(t => t.type === 'page');
if (pages.length !== 1) throw Error('Use a dedicated Chrome session with exactly one tab');
const [target] = pages;
const socket = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((resolve, reject) => { socket.onopen = resolve; socket.onerror = reject; });
let id = 0;
const requests = new Map();
const errors = [];
let collectErrors = false;
socket.onmessage = ({data}) => {
  const msg = JSON.parse(data);
  if (msg.id) {
    const {resolve, reject} = requests.get(msg.id);
    requests.delete(msg.id);
    if (msg.error) reject(Error(JSON.stringify(msg.error)));
    else resolve(msg.result);
  }
  if (msg.method === 'Runtime.executionContextsCleared') collectErrors = true;
  if (collectErrors && msg.method === 'Runtime.exceptionThrown') errors.push(msg.params.exceptionDetails.exception?.description || msg.params.exceptionDetails.text);
  if (collectErrors && msg.method === 'Runtime.consoleAPICalled' && msg.params.type === 'error') errors.push(msg.params.args.map(a => a.value ?? a.description).join(' '));
};
function call(method, params = {}) {
  const seq = ++id;
  return new Promise((resolve, reject) => {
    requests.set(seq, {resolve, reject});
    socket.send(JSON.stringify({id:seq, method,params}));
  });
}
async function evaluate(expression) {
  const result = await call('Runtime.evaluate', {expression, returnByValue:true, awaitPromise:true, userGesture:true});
  if (result.exceptionDetails) throw Error(result.exceptionDetails.exception?.description);
  return result.result.value;
}
async function shot(path) {
  const {data} = await call('Page.captureScreenshot',{format:'png',fromSurface:true,captureBeyondViewport:false});
  await writeFile(path, Buffer.from(data,'base64'));
}
await call('Runtime.enable');
await call('Page.enable');
await call('Emulation.setDeviceMetricsOverride',{width:1920,height:1080,deviceScaleFactor:1,mobile:false});
try {
  await call('Network.enable');
  await call('Network.setCacheDisabled',{cacheDisabled:true});
  await evaluate('window.__PACK_PREVIOUS_DOCUMENT__ = true');
  collectErrors = false;
  const start = performance.now();
  await call('Page.navigate',{url:gameUrl});
  for (let attempt = 0; ; attempt++) {
    if (await evaluate('!window.__PACK_PREVIOUS_DOCUMENT__ && !!window.__PACK_ATTACK__?.ready')) break;
    if (attempt > 100) throw Error('Game did not boot');
    await sleep(350);
  }
  await evaluate('document.fonts.ready.then(() => true)');
  const loadToReadyMs = Math.round(performance.now() - start);
  const run = (await import(pathToFileURL(resolve(strategy)))).default;
  await run({call,evaluate,shot,sleep,errors,mkdir,writeFile,outputDir,loadToReadyMs});
} finally {
  console.log('Browser errors:',errors);
  socket.close();
}
