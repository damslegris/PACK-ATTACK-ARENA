// Road book delivered to the *normal* keyboard input, never to RacerState or
// BotBrain. Both the dry lap and the film use Chromium's trusted key events.
// Each entry gives a downstream end station and an aim across the bed.
const notes = [
  [34, 5.72],
  [53, 2.9],
  [78, 0.18],
  [91, 1.26],
  [100, 1.1],
  [119, 3.2],
  [146, -2.65],
  [165, -4.9],
  [181, -3.31],
  [198, -3.09],
  [214, -3.55],
  [234, -3.19],
  [253, -4.85],
  [286, -5.7],
  [300, 3.6],
  [322, 3.28],
  [339, 5.15],
  [360, 3.15],
  [382, 5.24],
  [397, 4.23],
  [427, 4.45],
  [445, 2.16],
  [465, 3.64],
  [487, -2.6],
  [511, -1.52],
  [558.7, -8.37],
  [570, -6.7],
  [584, -5.75],
  [594, -3.93],
  [615, 4.2],
  [631, -2.7],
  [649, 6.96],
  [662.5, 3.26],
  [672, -1.35],
  [692, 2.11],
  [715, 1.68],
  [743, -1.72],
  [755, -2.07],
  [766, 1.71],
  [781, -4.49],
  [822, 0.08],
  [852, 4.61],
  [887, 5.55],
  [912, 4.18],
  [930, 1.7],
  [963, -0.18],
  [997, 3.42],
  [1029, 3.47],
  [1047, 1.9],
  [1074, -2.63],
  [1093, 0.85],
  [1117, -0.35],
  [1138, 1.05],
  [1161, "scissor"],
  [1177, -4.32],
  [1186, -0.5],
  [1223, -0.57],
  [1248, -1.35],
  [1264, 2.28],
  [1284, -5.8],
  [1306, 0.02],
  [1313, 0],
  [1337, 4.89],
];
const lips = [
  93.3, 173.7, 182.6, 194.2, 226.1, 325.4, 351.1, 387.5, 458.8, 568.25, 577.35,
  717.5, 815.1, 893.7, 1110, 1185.65, 1227.3, 1241.7, 1303.25, 1321.8,
];
module.exports = function roadBook(page, { solo = false } = {}) {
  let before = -12,
    down = new Set(),
    lastDash = -10,
    lastJump = -10,
    still = 0;
  const changes = [];
  return {
    changes,
    async drive(r) {
      const s = -r.z;
      let target = notes.find((v) => s < v[0])?.[1] ?? 0;
      if (target === "scissor") target = 2.1 - (5.25 * (s - 1139)) / 21;
      const want = new Set();
      if (
        (r.phase === "RACING" || (solo && r.phase === "INSPECTION")) &&
        !r.finished
      ) {
        want.add("ArrowUp");
        const error = target - r.x - 0.115 * r.vx;
        if (error > 0.53) want.add("ArrowRight");
        if (error < -0.53) want.add("ArrowLeft");
        still = s - before < 0.18 ? still + 0.1 : 0;
        if (
          (lips.some((m) => before < m && s >= m) || still > 0.64) &&
          r.t - lastJump > 0.62
        ) {
          want.add("Space");
          lastJump = r.t;
        }
        if (
          !solo &&
          !want.has("Space") &&
          r.ground &&
          Math.abs(error) < 1.25 &&
          r.t - lastDash > 1.72 &&
          !lips.some((m) => m > s && m < s + 7)
        ) {
          want.add("ShiftLeft");
          lastDash = r.t;
        }
      }
      for (const k of down)
        if (!want.has(k)) {
          await page.keyboard.up(k);
          changes.push([r.t, "up", k]);
        }
      for (const k of want)
        if (!down.has(k)) {
          await page.keyboard.down(k);
          changes.push([r.t, "down", k]);
        }
      before = s;
      down = want;
    },
  };
};
