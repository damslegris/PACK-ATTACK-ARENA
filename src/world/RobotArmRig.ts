import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import type { RobotArmObstacleSpec } from '../config/courseData';
import { getRobotArmClawWorld } from '../physics/ArenaPhysics';

const JAW_CENTER_DROP = 0.92;

// These insets sit inside or directly on the original machine's envelope.
const housing = new THREE.MeshStandardMaterial({ color: 0x25363b, roughness: 0.55, metalness: 0.47 });
const machined = new THREE.MeshStandardMaterial({ color: 0xbebfbb, roughness: 0.28, metalness: 0.75 });
const fastener = new THREE.CylinderGeometry(0.12, 0.12, 0.052, 6).rotateZ(Math.PI / 2);
const hubCover = new THREE.CylinderGeometry(0.31, 0.31, 0.075, 20).rotateZ(Math.PI / 2);
const rib = new THREE.BoxGeometry(0.07, 2.05, 0.31);
const foundation = new THREE.CylinderGeometry(1.06, 1.15, 0.115, 12);
const rod = new THREE.CylinderGeometry(0.103, 0.103, 1.0, 14);
const cylinder = new THREE.CylinderGeometry(0.178, 0.178, 1.0, 16);
const cover = new RoundedBoxGeometry(0.116, 1.55, 0.43, 2, 0.035);
const port = new THREE.CylinderGeometry(0.164, 0.164, 0.08, 12).rotateZ(Math.PI / 2);
const anchor = new THREE.CylinderGeometry(0.075, 0.075, 0.055, 6);
const actuator = new THREE.CylinderGeometry(0.14, 0.14, 1.84, 12).rotateX(Math.PI / 2);
const transitCarton = new THREE.BoxGeometry(0.82, 0.65, 0.72);
const transitTape = new THREE.BoxGeometry(0.12, 0.016, 0.73);
const kraft = new THREE.MeshStandardMaterial({ color: 0xb47b43, roughness: 0.87 });
const tape = new THREE.MeshStandardMaterial({ color: 0xe0bf86, roughness: 0.73 });

function addMachinedDetail(
  parent: THREE.Object3D, geometry: THREE.BufferGeometry, material: THREE.Material,
  x: number, y: number, z: number
) {
  const part = new THREE.Mesh(geometry, material);
  part.position.set(x, y, z);
  part.castShadow = true;
  part.receiveShadow = true;
  parent.add(part);
  return part;
}

export function assembleRobotArm(template: THREE.Object3D, spec: RobotArmObstacleSpec) {
  const arm = template.clone(true);
  arm.position.set(spec.xBase, spec.yBase, spec.zBase);
  arm.traverse(child => {
    if (child instanceof THREE.Mesh) {
      child.castShadow = true;
      child.receiveShadow = true;
    }
  });

  const turret = arm.getObjectByName('Pivot_Turret');
  const shoulder = arm.getObjectByName('Pivot_Shoulder');
  const elbow = arm.getObjectByName('Pivot_Elbow');
  const wrist = arm.getObjectByName('Pivot_Wrist');
  const gripL = arm.getObjectByName('Gripper_Left');
  const gripR = arm.getObjectByName('Gripper_Right');

  if (!turret || !shoulder || !elbow || !wrist || !gripL || !gripR) {
    throw new Error('Robot sorter is missing required articulation pivots');
  }
  if (spec.id === 'rob_s5_3') {
    // The autonomous transfer stays inside the existing claw collision envelope.
    addMachinedDetail(wrist, transitCarton, kraft, 0, -JAW_CENTER_DROP - 0.09, 0);
    addMachinedDetail(wrist, transitTape, tape, 0, -JAW_CENTER_DROP + 0.235, 0);
  }

  arm.updateMatrixWorld(true);
  const shoulderHeight = shoulder.getWorldPosition(new THREE.Vector3()).y - spec.yBase;

  for (const side of [-1, 1]) {
    addMachinedDetail(turret, hubCover, machined, side * 0.719, shoulder.position.y, 0);
    addMachinedDetail(turret, fastener, housing, side * 0.772, shoulder.position.y, 0);
    addMachinedDetail(shoulder, rib, housing, side * 0.337, 1.38, 0.022);
    addMachinedDetail(elbow, hubCover, machined, side * 0.492, 0, 0);
    addMachinedDetail(elbow, fastener, housing, side * 0.540, 0, 0);
  }
  addMachinedDetail(elbow, actuator, machined, 0, 0.293, 1.17);

  // The visible sorter stands on a bolted mounting flange. Its telescoping
  // cylinder follows the shoulder but has no influence on claw kinematics.
  const stations = spec.zBase < -436 && spec.zBase > -576;
  let updateHydraulics = () => {};
  if (stations) {
    addMachinedDetail(arm, foundation, machined, 0, 0.08, 0);
    for (let i = 0; i < 8; i++) {
      const theta = i * Math.PI * 0.25;
      addMachinedDetail(arm, anchor, housing, 0.96 * Math.sin(theta), 0.162, 0.96 * Math.cos(theta));
    }
    for (const side of [-1, 1]) {
      addMachinedDetail(shoulder, cover, machined, side * 0.379, 1.58, 0.024);
      addMachinedDetail(elbow, port, machined, side * 0.554, 0, 0.16);
    }
    const shell = addMachinedDetail(turret, cylinder, housing, 0, 0, 0);
    const piston = addMachinedDetail(turret, rod, machined, 0, 0, 0);
    const axis = new THREE.Vector3(0, 1, 0);
    const lower = new THREE.Vector3(0.48, 0.22, 0.39);
    const endpoint = new THREE.Vector3();
    const vector = new THREE.Vector3();
    updateHydraulics = () => {
      endpoint.set(0.47, 1.56, 0.24).applyEuler(shoulder.rotation).add(shoulder.position);
      vector.subVectors(endpoint, lower);
      const length = vector.length();
      const sleeveLength = Math.min(1.22, length * 0.66);
      shell.position.copy(lower).addScaledVector(vector, sleeveLength / (length * 2));
      piston.position.copy(endpoint).lerp(lower, 0.33);
      shell.scale.y = sleeveLength;
      piston.scale.y = length * 0.66;
      shell.quaternion.setFromUnitVectors(axis, vector.normalize());
      piston.quaternion.copy(shell.quaternion);
    };
    updateHydraulics();
  }

  const lowerLength = elbow.position.y;
  const upperLength = wrist.position.z;
  return {
    arm,
    pose(raceTime: number) {
      const collision = getRobotArmClawWorld(spec, raceTime);
      turret.rotation.y = collision.yaw;

      // Solve the vertical two-link linkage from the authoritative jaw target.
      // Keeping the wrist upright makes the actual gripper center a fixed distance
      // below the wrist, even when extension and dip change independently.
      const ahead = Math.hypot(collision.clawX - spec.xBase, collision.clawZ - spec.zBase);
      const rise = collision.clawY - spec.yBase + JAW_CENTER_DROP - shoulderHeight;
      const distance = Math.hypot(ahead, rise);
      const cosine = (lowerLength ** 2 + distance ** 2 - upperLength ** 2) / (2 * lowerLength * distance);
      const pitch = Math.atan2(ahead, rise) - Math.acos(THREE.MathUtils.clamp(cosine, -1, 1));
      const forearmPitch = Math.atan2(
        ahead - lowerLength * Math.sin(pitch),
        rise - lowerLength * Math.cos(pitch)
      );
      shoulder.rotation.x = pitch;
      elbow.rotation.x = forearmPitch - pitch - Math.PI * 0.5;
      wrist.rotation.x = -shoulder.rotation.x - elbow.rotation.x;
      updateHydraulics();

      const pinch = (collision.dip - 0.5) * 0.36;
      gripL.rotation.z = pinch;
      gripR.rotation.z = -pinch;
    }
  };
}
