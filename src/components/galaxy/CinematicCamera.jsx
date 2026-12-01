import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

import CINEMATIC from "../../config/cinematicConfig";

function CinematicCamera({ launched }) {

  const flightTime = useRef(0);

  const {
    initialFov,
    warpFov,
    followDistance,
    shakeIntensity,
  } = CINEMATIC.camera;

  useFrame((state, delta) => {

    const camera = state.camera;
    const time = state.clock.elapsedTime;

    // Respect accessibility preferences
    if (
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
    ) {
      return;
    }

    // Locate the spaceship
    const spaceship =
      state.scene.getObjectByName("spaceship");

    if (!spaceship) return;

    // =====================================
    // STANDBY — ORIGINAL CAMERA MOVEMENT
    // =====================================

    if (!launched) {

      flightTime.current = 0;

      camera.position.x =
        Math.sin(time * 0.4) * 0.15;

      camera.position.y = 3;
      camera.position.z = followDistance;

      camera.fov = initialFov;

      camera.updateProjectionMatrix();

      camera.lookAt(0, 0, 0);

      return;
    }

    flightTime.current += delta;

    const elapsed = flightTime.current;

    // Universal cinematic timings
    const ignition =
      CINEMATIC.timing.ignition / 1000;

    const hyperspace =
      CINEMATIC.timing.hyperspace / 1000;

    const breakthrough =
      CINEMATIC.timing.breakthrough / 1000;

    // =====================================
    // RAPID WARP ACCELERATION
    // =====================================

    const acceleration = THREE.MathUtils.smoothstep(
      elapsed,
      ignition,
      hyperspace
    );

    // Golden breakthrough progress
    const arrival = THREE.MathUtils.smoothstep(
      elapsed,
      hyperspace,
      breakthrough
    );

    // =====================================
    // CINEMATIC CAMERA SHAKE
    // =====================================

    const shake =
      shakeIntensity *
      Math.max(0, 1 - elapsed / 0.4);

    const shakeX =
      Math.sin(elapsed * 45) * shake;

    const shakeY =
      Math.cos(elapsed * 50) * shake;

    // =====================================
    // DYNAMIC CAMERA FOLLOW
    // =====================================

    // Pull the camera backwards during acceleration
    const dynamicDistance =
      followDistance +
      acceleration * 6 +
      arrival * 8;

    camera.position.x =
      spaceship.position.x + shakeX;

    camera.position.y =
      spaceship.position.y +
      3 -
      acceleration * 1.5 +
      shakeY;

    camera.position.z =
      spaceship.position.z + dynamicDistance;

    // =====================================
    // WIDE-ANGLE TIME-TRAVEL EFFECT
    // =====================================

    const targetFov = THREE.MathUtils.lerp(
      initialFov,
      warpFov,
      acceleration
    );

    camera.fov = THREE.MathUtils.damp(
      camera.fov,
      targetFov,
      10,
      delta
    );

    camera.updateProjectionMatrix();

    // Keep the spaceship in focus
    camera.lookAt(
      spaceship.position.x,
      spaceship.position.y,
      spaceship.position.z
    );

  });

  return null;
}

export default CinematicCamera;