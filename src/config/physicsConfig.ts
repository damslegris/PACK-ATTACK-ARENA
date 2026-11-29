/**
 * Calibrated Arcade Controller & Competitive Physics Parameters (Sections 08, 17, 18, 21)
 * - Identical fair physics collider across all 6 factions so cosmetic size never creates unfair advantages.
 * - Jump height ~1.66m, flight time ~0.74s, horizontal jump range at run speed ~9.6m (~11m with air dash).
 */
export const PHYSICS_CONFIG = {
  fixedDt: 1 / 60,
  substeps: 2,

  // Fair competitive capsule/cylinder dimensions
  colliderRadius: 0.46,
  colliderHeight: 1.20,

  // Locomotion (Section 18)
  runSpeed: 12.6,
  backwardSpeed: 7.2,
  groundAccel: 58.0,
  groundBrake: 68.0,
  airAccel: 26.0,
  lateralResponsiveness: 15.0,

  // Jump (Section 18: ~1.66m height, ~0.75-0.8s flight)
  gravityUp: 26.0,
  gravityDown: 29.5,
  jumpVelocity: 9.30,
  coyoteTime: 0.11,
  jumpBufferTime: 0.12,

  // Dash & Boost (Section 18)
  dashSpeed: 26.0,
  dashDuration: 0.20,
  dashCooldown: 1.50,
  padBoostSpeed: 23.2,
  padBoostDuration: 0.85,
  portalSuperBoostSpeed: 24.8,
  portalSuperBoostDuration: 1.25,

  // Crushing Descent Downhill Dynamics (Section 17)
  downhillTargetSpeed: 20.8,
  downhillMaxBoostSpeed: 25.8,
  downhillSlopeGravityPush: 16.5,
  groundSnapDistance: 0.42,     // Prevents false airborne frames on slope-to-flat transitions!

  // Competitive Racer-to-Racer & Obstacle Collisions (Section 21)
  racerBounceRestitution: 0.52,
  racerPushImpulse: 6.2,
  maxKnockbackSpeed: 18.5,
  hitStunDuration: 0.22,

  // Out-of-bounds respawn floor offset
  fallAbyssMargin: 9.5,
};
