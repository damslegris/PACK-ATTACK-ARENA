// Offline only: conservative surface voxelisation in metres. Use fixed plant
// geometry, not screen depth or a hero camera. Deliberately omit thin rails,
// racing stock and hero mechanisms that will have moved by the next frame.
const fs = require("node:fs"),
  path = require("node:path");
const [url, out] = process.argv.slice(2);
require("../production07/atelier.cjs")(
  url,
  out,
  { width: 640, height: 360 },
  async ({ run, p, save }) => {
    const t = await p.evaluate(() => {
      const w = __PACK_ATTACK__.manager.world,
        root = w.root,
        ny = 32,
        nx = 288,
        nz = 240,
        origin = [-54, -12, -438],
        pitch = 2,
        V = new Uint8Array(nx * ny * nz);
      let triangles = 0,
        samples = 0;
      const ignore = new Set();
      for (const a of [
        "animatedSweepers",
        "animatedPushers",
        "animatedPlatforms",
        "animatedRollers",
        "animatedFans",
        "animatedRobots",
      ])
        for (const row of w[a])
          for (const obj of Object.values(row))
            if (obj?.isObject3D) obj.traverse((v) => ignore.add(v));
      root.updateWorldMatrix(true, true);
      root.traverse((o) => {
        if (!o.isMesh || !o.castShadow || ignore.has(o) || o.userData.horizon)
          return;
        const g = o.geometry,
          p = g.attributes.position,
          e = o.matrixWorld.elements,
          ids = g.index?.array,
          a = new Float32Array(p.count * 3);
        for (let i = 0; i < p.count; i++) {
          const x = p.getX(i),
            y = p.getY(i),
            z = p.getZ(i);
          for (let k = 0; k < 3; k++)
            a[3 * i + k] =
              (e[k] * x + e[4 + k] * y + e[8 + k] * z + e[12 + k] - origin[k]) /
              pitch;
        }
        for (let i = 0; i < (ids?.length ?? p.count); i += 3) {
          const v = (ids ? ids[i] : i) * 3,
            b = (ids ? ids[i + 1] : i + 1) * 3,
            c = (ids ? ids[i + 2] : i + 2) * 3;
          const n = [0, 1, 2].map((k) => {
            const j = (k + 1) % 3,
              h = (k + 2) % 3;
            return (
              (a[b + j] - a[v + j]) * (a[c + h] - a[v + h]) -
              (a[b + h] - a[v + h]) * (a[c + j] - a[v + j])
            );
          });
          const k =
            Math.abs(n[0]) > Math.abs(n[1])
              ? Math.abs(n[0]) > Math.abs(n[2])
                ? 0
                : 2
              : Math.abs(n[1]) > Math.abs(n[2])
                ? 1
                : 2;
          if (Math.abs(n[k]) < 0.08) continue;
          triangles++;
          const j = (k + 1) % 3,
            h = (k + 2) % 3,
            xyz = [0, 0, 0],
            bounds = [nx, ny, nz];
          const u0 = Math.max(
              0,
              Math.floor(Math.min(a[v + j], a[b + j], a[c + j])),
            ),
            u1 = Math.min(
              bounds[j] - 1,
              Math.floor(Math.max(a[v + j], a[b + j], a[c + j])),
            ),
            z0 = Math.max(
              0,
              Math.floor(Math.min(a[v + h], a[b + h], a[c + h])),
            ),
            z1 = Math.min(
              bounds[h] - 1,
              Math.floor(Math.max(a[v + h], a[b + h], a[c + h])),
            );
          for (let y = z0; y <= z1; y++)
            for (let x = u0; x <= u1; x++) {
              const dx = x + 0.5 - a[v + j],
                dy = y + 0.5 - a[v + h],
                s =
                  (dx * (a[c + h] - a[v + h]) - dy * (a[c + j] - a[v + j])) /
                  n[k],
                t =
                  ((a[b + j] - a[v + j]) * dy - (a[b + h] - a[v + h]) * dx) /
                  n[k];
              if (s < 0 || t < 0 || s + t > 1) continue;
              xyz[j] = x;
              xyz[h] = y;
              xyz[k] = Math.floor(
                a[v + k] +
                  s * (a[b + k] - a[v + k]) +
                  t * (a[c + k] - a[v + k]),
              );
              if (xyz[k] < 0 || xyz[k] >= bounds[k]) continue;
              V[(xyz[1] * nz + xyz[2]) * nx + xyz[0]] = 1;
              samples++;
            }
        }
      });
      let code = "";
      for (let i = 0; i < V.length; i += 8192)
        code += String.fromCharCode(...V.subarray(i, i + 8192));
      return {
        data: btoa(code),
        triangles,
        samples,
        nx,
        ny,
        nz,
        pitch,
        origin,
      };
    });
    fs.writeFileSync(
      path.join(out, "surfaces.bin"),
      Buffer.from(t.data, "base64"),
    );
    delete t.data;
    await save("volume", t);
  },
).catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
