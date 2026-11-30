import EngineExhaust from "./EngineExhaust";
import { useGLTF, Center } from "@react-three/drei";
import { useThree, useFrame } from "@react-three/fiber";
import { KTX2Loader } from "three/addons/loaders/KTX2Loader.js";
import { useMemo, useRef } from "react";

function Spaceship({ launched = false }) {

  // Reference to the spaceship
  const spaceshipRef = useRef(null);

  // Track the flight duration
  const flightTime = useRef(0);

  // Get the Three.js renderer
  const { gl } = useThree();

  // Set up the texture decoder
  const ktx2Loader = useMemo(() => {
    const loader = new KTX2Loader();

    loader.setTranscoderPath("/basis/");
    loader.detectSupport(gl);

    return loader;
  }, [gl]);

  // Load the spaceship model
  const spaceship = useGLTF(
    "/models/spaceship.glb",
    true,
    true,
    (loader) => {
      loader.setKTX2Loader(ktx2Loader);
    }
  );

  // Animate the spaceship every frame
  useFrame((state, delta) => {

    if (!spaceshipRef.current) {
      return;
    }

    // Disable flight animation for reduced motion
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    // Keep the spaceship floating before launch
    if (!launched) {
        const idleTime = state.clock.elapsedTime;
        const ship = spaceshipRef.current;

        // Reset the flight timer
        flightTime.current = 0;

        // Keep the spaceship in its starting position
        ship.position.z = 0;
        ship.position.y = Math.sin(idleTime * 1.5) * 0.12;
        ship.position.x = Math.sin(idleTime * 0.8) * 0.08;

        // Gentle floating rotation
        ship.rotation.z = Math.sin(idleTime) * 0.02;

        return;
    }

// Start the flight timer after the user clicks
flightTime.current += delta;

    const time = flightTime.current;
    const ship = spaceshipRef.current;

    // Phase 1: Engine ignition (0 - 2 seconds)
    if (time < 2) {

      ship.position.y = Math.sin(time * 4) * 0.08;
      ship.position.x = Math.sin(time * 20) * 0.015;

      ship.rotation.z = Math.sin(time * 2) * 0.015;
    }

    // Phase 2: Spaceship departure (2 - 4 seconds)
    else if (time < 4) {

      const progress = (time - 2) / 2;

      ship.position.z = -(progress * progress * 8);
      ship.position.y = progress * 0.5;
      ship.position.x = 0;

      ship.rotation.z = Math.sin(time * 2) * 0.03;
    }

    // Phase 3: Hyperspace acceleration (4 - 6 seconds)
    else if (time < 6) {

      const progress = (time - 4) / 2;

      ship.position.z = -8 - (progress * 32);
      ship.position.y = 0.5 + progress * 1.5;
      ship.rotation.z = 0;
    }

    // Phase 4: Fly into the distance
    else {

      ship.position.z = -40 - Math.min(
        (time - 6) * 25,
        100
      );

      ship.position.y = 2;
    }

  });


return (
  <group ref={spaceshipRef} name="spaceship">

    {/* Spaceship model */}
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
