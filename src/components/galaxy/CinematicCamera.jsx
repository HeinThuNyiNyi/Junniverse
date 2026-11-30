
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

function CinematicCamera({ launched }) {

  const flightTime = useRef(0);

  useFrame((state, delta) => {

    const camera = state.camera;
    const time = state.clock.elapsedTime;
    

    // Respect reduced motion settings
    if (window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches) {
      return;
    }

    // Find the spaceship inside the 3D scene
    const spaceship = state.scene.getObjectByName("spaceship");

    if (!spaceship) {
      return;
    }

    // Standby camera movement
    if (!launched) {

      flightTime.current = 0;

      camera.position.x = Math.sin(time * 0.4) * 0.15;
      camera.position.y = 3;
      camera.position.z = 18;

      camera.fov = 50;
      camera.updateProjectionMatrix();

      camera.lookAt(0, 0, 0);

      return;
    }

    flightTime.current += delta;

    const elapsed = flightTime.current;

    // Maintain a distance behind the spaceship
    const followDistance = 18;

    // Gentle vibration during engine ignition
    const shake = Math.max(0, 0.12 * (1 - elapsed / 3));

    const shakeX = Math.sin(elapsed * 35) * shake;
    const shakeY = Math.cos(elapsed * 40) * shake;

    // Follow the actual spaceship position
    camera.position.x = spaceship.position.x + shakeX;

    camera.position.y = spaceship.position.y + 3 + shakeY;

    camera.position.z = spaceship.position.z + followDistance;

    // Widen the field of view during acceleration
    camera.fov = THREE.MathUtils.lerp(
      camera.fov,
      62,
      Math.min(delta * 2, 1)
    );

    camera.updateProjectionMatrix();

    // Keep the camera focused on the spaceship
    camera.lookAt(
      spaceship.position.x,
      spaceship.position.y,
      spaceship.position.z
    );

  });

  return null;
}

export default CinematicCamera;
