/* Same fixture in the release player and in the 09 control. No scene copies.
   This script is loaded by the review room only, never by a running race. */
window.exposePlate = function (app, point, k, quality, look = "serie") {
  const { engine: e, manager: m, build } = app,
    c = e.camera,
    w = m.world,
    draw = e.render;
  if (e.userDataBanc === undefined)
    e.userDataBanc = e.scene.environmentIntensity;
  e.scene.environmentIntensity = e.userDataBanc;
  e.slipstream.strength = 0;
  e.setQuality(quality);
  e.render = () => {};
  try {
    m.startRace(2026);
    const r = m.getPlayerState();
    const tick = (n) => {
      for (let i = 0; i < n; i++) m.updateFrame(1 / 60);
    };
    let eye, target, fov, station;
    if (k === "A") {
      tick(2);
      eye = [0.15, 3.58, 18.65];
      target = [0, 2.66, -6];
      fov = 54;
      station = 0;
    } else if (k === "B") {
      tick(2);
      eye = [1.3, 10.9, -470];
      target = [5.6, 10.6, -488.5];
      fov = 53;
      station = -478;
    } else {
      tick(205);
      Object.assign(r, {
        x: -5.5,
        y: 4.06,
        z: -282,
        checkpointIndex: 2,
        vx: 0,
        vy: 0,
        vz: -21,
        grounded: true,
      });
      m.arcadeCam.snapBehindRacer(r);
      tick(k === "C" ? 5 : 24);
      eye = [r.x + 0.25, r.y + 1.9, r.z + 5.35];
      target = [r.x, r.y + 1.01, r.z - 4.5];
      fov = k === "C" ? 55 : 69;
      station = r.z;
    }
    point(c.position, ...eye);
    c.lookAt(point(c.position.clone(), ...target));
    c.fov = fov;
    c.updateProjectionMatrix();
    w.update(
      k === "B" ? 1.24 : m.raceTime,
      0,
      c.position,
      r.collectedTokens,
      station,
    );
    e.updateSunTarget(...target);
    e.setDepthOfField("race", k === "A" ? 1 : 0, Math.abs(r.vz));
    // Two physical light rigs, evaluated on 09 before adopting the day rig.
    if (look !== "serie") {
      const side = look === "verriere";
      e.sunLight.position
        .copy(e.sunLight.target.position)
        .add(
          c.position
            .clone()
            .set(side ? -36 : -51, side ? 42 : 30, side ? -30 : 32),
        );
      e.sunLight.color.set(side ? 0xfff1d9 : 0xffe6c0);
      e.sunLight.intensity = side ? 3.45 : 3.7;
      e.hemiLight.color.set(0xc3e1ff);
      e.hemiLight.groundColor.set(side ? 0xc2b6a4 : 0xa8997c);
      e.hemiLight.intensity = side ? 1.02 : 0.66;
      e.rimLight.intensity = side ? 0.31 : 0.39;
      e.scene.environmentIntensity = side ? 0.91 : 0.75;
    }
    document.getElementById("ui-layer").style.visibility = "hidden";
    c.updateMatrixWorld();
    return {
      build,
      k,
      quality,
      look,
      eye: c.position.toArray(),
      rotation: c.quaternion.toArray(),
      fov,
      r: [r.x, r.y, r.z],
      boost: r.boostTimer,
      strength: e.slipstream.strength,
      field: m.racers.length,
    };
  } finally {
    e.render = draw;
  }
};
