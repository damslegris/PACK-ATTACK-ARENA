import * as T from "three";
import { skyDiffuse } from "./SkyIrradiance";

// PNG is an opaque, lossless container for sqrt(linear HDR / 6). Decode once;
// RGB9_E5 is a filterable, 32-bit WebGL2 core format, including on Metal/ANGLE.
// Never fetch pixels from the game framebuffer. All data belongs to this origin.
function pixels(t: T.Texture) {
  const image = t.image as HTMLImageElement;
  const c = document.createElement("canvas");
  c.width = image.width;
  c.height = image.height;
  const ctx = c.getContext("2d", { willReadFrequently: true })!;
  ctx.drawImage(image, 0, 0);
  const data = ctx.getImageData(0, 0, c.width, c.height).data;
  c.width = c.height = 1;
  return data;
}
function rgb9e5(t: T.Texture) {
  const rgba = pixels(t),
    packed = new Uint32Array(rgba.length / 4),
    lut = new Float32Array(256),
    scale = new Float32Array(256),
    exp = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    lut[i] = 6 * (i / 255) ** 2;
    let e =
      Math.max(-16, Math.floor(Math.log2(Math.max(lut[i], 2 ** -16)))) + 16;
    let k = 2 ** (24 - e);
    if (Math.round(lut[i] * k) === 512) {
      e++;
      k *= 0.5;
    }
    scale[i] = k;
    exp[i] = e << 27;
  }
  for (let i = 0, j = 0; i < rgba.length; i += 4, j++) {
    const r = rgba[i],
      g = rgba[i + 1],
      b = rgba[i + 2],
      m = Math.max(r, g, b),
      k = scale[m];
    packed[j] =
      exp[m] |
      Math.round(lut[r] * k) |
      (Math.round(lut[g] * k) << 9) |
      (Math.round(lut[b] * k) << 18);
  }
  return packed;
}
export function dayProbes(cube: T.Texture, oct: T.Texture) {
  const w = cube.image.width,
    h = cube.image.height,
    n = oct.image.width,
    l = oct.image.height / n;
  const full = new T.DataTexture(
    rgb9e5(cube),
    w,
    h,
    T.RGBFormat,
    T.UnsignedInt5999Type,
  );
  full.mapping = T.CubeUVReflectionMapping;
  const fast = new T.Data3DTexture(rgb9e5(oct), n, n, l);
  fast.format = T.RGBFormat;
  fast.type = T.UnsignedInt5999Type;
  for (const tex of [full, fast]) {
    tex.minFilter = tex.magFilter = T.LinearFilter;
    tex.generateMipmaps = false;
    tex.flipY = false;
    tex.needsUpdate = true;
    tex.unpackAlignment = 1;
  }
  return { full, fast };
}
// Convert the tiled x,z planes to the SAME lattice (no decimation). One native
// trilinear lookup instead of two 2D lookups and manual layer blending.
export function exposureVolume(atlas: T.Texture, layers: boolean) {
  const rgba = pixels(atlas),
    nx = 288,
    nz = 240,
    ny = 32,
    bytes = new Uint8Array(nx * nz * ny * 4);
  for (let y = 0; y < ny; y++)
    for (let z = 0; z < nz; z++) {
      const src = 4 * ((Math.floor(y / 8) * nz + z) * nx * 8 + (y % 8) * nx);
      bytes.set(rgba.subarray(src, src + 4 * nx), 4 * (y * nz + z) * nx);
    }
  const volume = layers
    ? new T.DataArrayTexture(bytes, nx, nz, ny)
    : new T.Data3DTexture(bytes, nx, nz, ny);
  volume.format = T.RGBAFormat;
  volume.type = T.UnsignedByteType;
  volume.generateMipmaps = false;
  volume.minFilter = volume.magFilter = T.LinearFilter;
  volume.needsUpdate = true;
  return volume;
}
export const probeGLSL = `uniform highp sampler3D dayBands;
vec3 daySpec(vec3 d,float rough){d/=dot(abs(d),vec3(1.));vec2 uv=d.z>=0.?d.xy:(1.-abs(d.yx))*mix(vec2(-1.),vec2(1.),step(vec2(0.),d.xy));return texture(dayBands,vec3((uv*.5+.5)*(95./96.)+.5/96.,(rough*15.+.5)/16.)).rgb;}
${skyDiffuse}
`;
