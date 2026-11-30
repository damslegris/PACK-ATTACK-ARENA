// Arc-length coordinate frame for TRI OR DIE. Logical z remains the signed
// station along the course; logical x is measured across the racing surface.
const START_STATION = 42;
const END_STATION = 1420;
const headings: ReadonlyArray<readonly [number, number]> = [
  [42, 0], [102, -52], [157, 5], [230, 5], [304, -86], [403, -86],
  [490, -176], [591, -176], [675, -85], [778, -85], [866, 0],
  [965, 0], [1023, 54], [1083, -29], [1157, 78], [1230, 92], [1420, 92],
];

function headingAt(s: number): number {
  for (let i = 1; i < headings.length; i++) {
    const [end, angle] = headings[i];
    if (s > end) continue;
    const [start, previous] = headings[i - 1];
    const u = Math.max(0, (s - start) / (end - start));
    const eased = u * u * (3 - 2 * u);
    return (previous + (angle - previous) * eased) * Math.PI / 180;
  }
  return headings[headings.length - 1][1] * Math.PI / 180;
}

const centerX = new Float64Array(END_STATION - START_STATION + 1);
const centerZ = new Float64Array(centerX.length);
centerZ[0] = -START_STATION;
for (let i = 1; i < centerX.length; i++) {
  const yaw = headingAt(START_STATION + i - 0.5);
  centerX[i] = centerX[i - 1] - Math.sin(yaw);
  centerZ[i] = centerZ[i - 1] - Math.cos(yaw);
}

export interface CourseFrame {
  x: number;
  z: number;
  yaw: number;
}

export function courseFrame(z: number): CourseFrame {
  const s = -z;
  if (s <= START_STATION) return { x: 0, z, yaw: 0 };
  const index = Math.min(centerX.length - 2, Math.floor(s) - START_STATION);
  const t = s - START_STATION - index;
  return {
    x: centerX[index] + (centerX[index + 1] - centerX[index]) * t,
    z: centerZ[index] + (centerZ[index + 1] - centerZ[index]) * t,
    yaw: headingAt(s),
  };
}

export function courseYaw(z: number): number {
  return -z <= START_STATION ? 0 : headingAt(-z);
}

export function coursePoint<T extends { set(x: number, y: number, z: number): unknown }>(
  target: T, x: number, y: number, z: number
): T {
  const frame = courseFrame(z);
  target.set(frame.x + Math.cos(frame.yaw) * x, y, frame.z - Math.sin(frame.yaw) * x);
  return target;
}

// One real metre on the inside lane passes through more stations than one metre
// on the outside lane. Base running, dash and conveyor speeds remain in m/s.
// The planner evaluates many candidate x on the exact same cross section.
// Cache only the derivative, never quantise a station or a racer's trajectory.
let previousSection=NaN, slopeOfHeading=0;
export function courseStationScale(x: number, z: number): number {
  if(z!==previousSection){slopeOfHeading=(courseYaw(z - 0.35) - courseYaw(z + 0.35)) / 0.70;previousSection=z;}
  const yawPerMetre=slopeOfHeading;
  return Math.max(0.55, 1 + x * yawPerMetre);
}

// Free-camera coordinates are Euclidean world coordinates. Project onto the
// nearest centreline segment (not world Z). Straight extensions need no lookup.
export function nearestCoursePoint(wx:number,wz:number) {
  let best=Infinity, station=0;
  const project=(ax:number,az:number,bx:number,bz:number,sa:number,sb:number)=>{
    const dx=bx-ax,dz=bz-az;
    const u=Math.max(0,Math.min(1,((wx-ax)*dx+(wz-az)*dz)/(dx*dx+dz*dz)));
    const error=(wx-ax-u*dx)**2+(wz-az-u*dz)**2;
    if(error<best){best=error;station=sa+u*(sb-sa);}
  };
  project(0,19,0,-42,-19,42);
  for(let a=0;a<centerX.length-1;a+=4){const b=Math.min(a+4,centerX.length-1);
    project(centerX[a],centerZ[a],centerX[b],centerZ[b],START_STATION+a,START_STATION+b);}
  const f=courseFrame(-station);
  return {z:-station,x:(wx-f.x)*Math.cos(f.yaw)-(wz-f.z)*Math.sin(f.yaw)};
}
