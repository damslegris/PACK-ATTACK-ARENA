const assert = require('node:assert/strict');
const sharp = require('sharp');
// Read pixels from both JPEGs (not their names or metadata). SSIM on 8x8
// luma blocks in the playfield y=96..735; RGB MAE across the entire image.
async function compare(a, b) {
  const decode = async (v) => {
    const { data, info } = await sharp(v)
      .removeAlpha()
      .toColourspace('srgb')
      .raw()
      .toBuffer({ resolveWithObject: true });
    assert.deepEqual([info.width, info.height, info.channels], [1440, 810, 3]);
    return data;
  };
  const [u, v] = await Promise.all([decode(a), decode(b)]);
  let mae = 0,
    ss = 0,
    count = 0;
  for (let i = 0; i < u.length; i++) mae += Math.abs(u[i] - v[i]);
  for (let y = 96; y < 736; y += 8)
    for (let x = 0; x < 1440; x += 8) {
      let A = 0,
        B = 0,
        aa = 0,
        bb = 0,
        ab = 0;
      for (let j = 0; j < 8; j++)
        for (let k = 0; k < 8; k++) {
          const n = ((y + j) * 1440 + x + k) * 3;
          const s = (54 * u[n] + 183 * u[n + 1] + 19 * u[n + 2]) / 256,
            t = (54 * v[n] + 183 * v[n + 1] + 19 * v[n + 2]) / 256;
          A += s;
          B += t;
          aa += s * s;
          bb += t * t;
          ab += s * t;
        }
      A /= 64;
      B /= 64;
      ss +=
        ((2 * A * B + 6.5025) * (2 * (ab / 64 - A * B) + 58.5225)) /
        ((A * A + B * B + 6.5025) * (aa / 64 - A * A + bb / 64 - B * B + 58.5225));
      count++;
    }
  return { playfieldSSIM: +(ss / count).toFixed(6), fullMeanAbsRGB: +(mae / u.length).toFixed(4) };
}

module.exports = { compare };
if (require.main === module)
  compare(...process.argv.slice(2))
    .then(console.log)
    .catch((e) => {
      console.error(e);
      process.exitCode = 1;
    });
