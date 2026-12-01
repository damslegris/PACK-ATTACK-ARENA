// A classic script's lexical binding is shared with the unmodified game IIFE.
// Do not read, clear, or overwrite window.localStorage (file: storage is not
// portable and might expose preferences from another copy). Session only.
const localStorage = (() => {
  const entries = new Map([['pack-attack/graphics/12', '{"choice":"AUTO","target":60,"log":true}']]);
  return { getItem: key => entries.get(key) ?? null, setItem: (key,value) => entries.set(key,String(value)) };
})();
(async () => {
  const panel = document.querySelector('#disk'), title = document.querySelector('#disk-title'),
    text = document.querySelector('#disk-text'), button = document.querySelector('#disk-continue'),
    app = document.querySelector('#app-frame');
  const incomplete = 'Extrayez le ZIP en entier dans un dossier normal. Laissez le dossier Jeu à côté de index.html, puis rouvrez index.html.';
  function fail(message) {
    panel.hidden = false; app.inert = true; panel.setAttribute('role','alert');
    title.textContent = 'Impossible de lancer le jeu'; text.textContent = message; button.hidden = true;
  }
  function loadScript(path) {
    return new Promise((resolve,reject) => {
      const script = document.createElement('script');
      script.onload = resolve; script.onerror = () => reject(Error(incomplete));
      script.src = path; document.body.append(script);
    });
  }
  // Restore exactly the byte lanes transformed by scripts/pack_player.py.
  async function unpack(row) {
    const [,type,length,codec,ops,encoded] = row;
    const raw = typeof Uint8Array.fromBase64 === 'function' ? Uint8Array.fromBase64(encoded) : Uint8Array.from(atob(encoded), c => c.charCodeAt(0));
    const bytes = codec === 'raw' ? raw : new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
    if (bytes.length !== length) throw Error(incomplete);
    for (const [at,count,stride,mode] of ops) {
      const view = bytes.subarray(at,at+count*stride), tmp = new Uint8Array(view.length);
      let cursor=0;
      for (let a=0; a<stride; a++) {
        let prev=0;
        for (let j=a;j<view.length;j+=stride) { const b=view[cursor++]; tmp[j] = mode===1 ? b : (prev=(prev+b)&255); }
      }
      view.set(tmp);
    }
    return URL.createObjectURL(new Blob([bytes],{type}));
  }
  try {
    if (typeof DecompressionStream !== 'function') throw Error('Ce navigateur ne sait pas décompresser les ressources du jeu. Ouvrez index.html dans Chrome ou Edge récent sur un poste autorisé.');
    const probe = document.createElement('canvas'); probe.width = probe.height = 1;
    const fast = probe.getContext('webgl2',{ powerPreference:'high-performance',failIfMajorPerformanceCaveat:true });
    const gl = fast || probe.getContext('webgl2',{powerPreference:'high-performance'});
    if (!gl) throw Error('WebGL 2 est indisponible. Ce navigateur ou ce poste ne permet pas le rendu 3D nécessaire. Essayez un autre poste autorisé ; ne désactivez aucune protection.');
    const gpu = diskBenchmark.renderer(gl);
    const slow = !fast || /swiftshader|llvmpipe|softpipe|lavapipe|software|basic render|\bwarp\b/i.test(gpu.model || gpu.generic || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    if (slow) {
      title.textContent = 'Accélération 3D limitée';
      text.textContent = 'Le navigateur signale un rendu logiciel ou très lent. Un autre poste autorisé est conseillé. Vous pouvez néanmoins mesurer celui-ci.';
      button.hidden = false;
      await new Promise(resolve => button.addEventListener('click', resolve, { once:true })); button.hidden = true;
    }
    title.textContent = 'Ouverture du playtest'; text.textContent = 'Lecture des ressources locales…';
    await loadScript('Jeu/matieres.js');
    const rows = globalThis.PACK_TRACK_DATA; delete globalThis.PACK_TRACK_DATA;
    if (rows?.length !== 129) throw Error(incomplete);
    const urls = new Map();
    while (rows.length) { const row = rows.pop(); urls.set(row[0],await unpack(row)); }
    window.__PACK_DISK_ASSETS__ = urls;
    const css = document.createElement('style');
    css.textContent = ('GAME_STYLESHEET').replace(/\.\.\/(assets\/[^'")]+)/g, (_,p) => { if(!urls.has(p)) throw Error(incomplete); return urls.get(p); });
    document.head.append(css);
    let lost = false;
    document.querySelector('#game-canvas').addEventListener('webglcontextlost', () => {
      lost = true; fail('Le navigateur a perdu le contexte graphique. Fermez cet onglet et rouvrez index.html ; si cela se reproduit, essayez un autre poste autorisé.');
    });
    await loadScript('Jeu/pack-attack.bundle.js');
    let previous, deadline = performance.now()+120000;
    while (!window.__PACK_ATTACK__?.ready) {
      if (lost) return;
      const msg = document.querySelector('#boot-lbl')?.textContent;
      if (msg?.includes('JEU INDISPONIBLE')) throw Error('L’initialisation de la 3D ou des ressources locales a échoué. '+incomplete+' Si le problème persiste, essayez un autre navigateur ou poste autorisé.');
      if (msg && msg !== previous) { text.textContent = previous = msg; deadline=performance.now()+120000; }
      if (performance.now() > deadline) throw Error('Aucune progression du chargement depuis deux minutes. '+incomplete+' Si nécessaire, essayez un autre poste compatible WebGL 2.');
      await new Promise(resolve => setTimeout(resolve,80));
    }
    if (lost) return;
    diskBenchmark.attach(window.__PACK_ATTACK__.engine);
    panel.hidden = true; app.inert = false;
  } catch (err) { fail(err instanceof Error && err.message.length ? err.message : incomplete); }
})();
