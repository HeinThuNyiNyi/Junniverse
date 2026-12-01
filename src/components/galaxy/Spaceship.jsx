import EngineExhaust from "./EngineExhaust";
import { useGLTF, Center } from "@react-three/drei";
import { useThree, useFrame } from "@react-three/fiber";
import { KTX2Loader } from "three/addons/loaders/KTX2Loader.js";
import { useMemo, useRef } from "react";

import CINEMATIC from "../../config/cinematicConfig";

function Spaceship({ launched = false }) {

  const spaceshipRef = useRef(null);
  const flightTime = useRef(0);

  const { gl } = useThree();

  // Configure the existing texture decoder
  const ktx2Loader = useMemo(() => {
    const loader = new KTX2Loader();

    loader.setTranscoderPath("/basis/");
    loader.detectSupport(gl);

    return loader;
  }, [gl]);

  // Preserve our original spaceship model
  const spaceship = useGLTF(
    "/models/spaceship.glb",
    true,
    true,
    (loader) => {
      loader.setKTX2Loader(ktx2Loader);
    }
  );

  // Retrieve universal cinematic timings
  const ignition = CINEMATIC.timing.ignition / 1000;
  const breakthrough = CINEMATIC.timing.breakthrough / 1000;

  // Retrieve flight settings
  const { distance, acceleration, climb } = CINEMATIC.flight;

  useFrame((state, delta) => {

    if (!spaceshipRef.current) return;

    // Respect accessibility preferences
    if (
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
    ) {
      return;
    }

    const ship = spaceshipRef.current;

    // =====================================
    // STANDBY — PRESERVE ORIGINAL ANIMATION
    // =====================================

    if (!launched) {

      const idleTime = state.clock.elapsedTime;

      flightTime.current = 0;

      ship.position.z = 0;

      ship.position.y =
        Math.sin(idleTime * 1.5) * 0.12;

      ship.position.x =
        Math.sin(idleTime * 0.8) * 0.08;

      ship.rotation.z =
        Math.sin(idleTime) * 0.02;

      return;
    }

    flightTime.current += delta;

    const time = flightTime.current;

    // =====================================
    // ENGINE IGNITION
    // Ship rumbles in place before take-off
    // =====================================

    if (time < ignition) {

      ship.position.z = 0;

      ship.position.y =
        Math.sin(time * 35) * 0.05;

      ship.position.x =
        Math.sin(time * 45) * 0.025;

      ship.rotation.z =
        Math.sin(time * 25) * 0.015;
    }

    // =====================================
    // CONTINUOUS FLIGHT
    // One smooth curve from ignition to the
    // breakthrough: starts gently, keeps
    // speeding up, fastest at the end
    // =====================================

    else {

      const progress = Math.min(
        (time - ignition) /
        (breakthrough - ignition),
        1
      );

      ship.position.z =
        -distance * Math.pow(progress, acceleration);

      // Gentle climb that eases in and out
      ship.position.y =
        climb * progress * progress * (3 - 2 * progress);

      ship.position.x = 0;

      // Slight bank during the flight
      ship.rotation.z =
        Math.sin(progress * Math.PI) * 0.04;
    }

  });

  return (

    <group ref={spaceshipRef} name="spaceship">

      {/* Original 3D spaceship model */}

      <Center>

        <primitive
          object={spaceship.scene}
          scale={0.85}
          rotation={[0, Math.PI, 0]}
        />

      </Center>

      {/* Left engine exhaust */}

      <EngineExhaust
        position={[-0.55, -0.35, 2]}
        launched={launched}
      />

      {/* Right engine exhaust */}

      <EngineExhaust
        position={[0.55, -0.35, 2]}
        launched={launched}
      />

    </group>

  );
}

export default Spaceship;