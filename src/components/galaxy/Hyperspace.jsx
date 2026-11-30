
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

function Hyperspace({ launched }) {

  const starsRef = useRef([]);
  const flightTime = useRef(0);

  // Generate 300 stars
  const stars = [];

  for (let i = 0; i < 300; i++) {
    stars.push({
      id: i,
      x: ((i * 7.37) % 60) - 30,
      y: ((i * 3.79) % 40) - 20,
      z: -((i * 9.13) % 100),
    });
  }

  useFrame((state, delta) => {

    if (!launched) {
      return;
    }

    if (window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches) {
      return;
    }

    flightTime.current += delta;

    // Gradually increase travelling speed
    const speed = Math.min(
      flightTime.current * 12,
      65
    );

    starsRef.current.forEach((star) => {

      if (!star) {
        return;
      }

      // Move stars towards the camera
      star.position.z += speed * delta;

      // Stretch stars as speed increases
      star.scale.z = 1 + speed * 0.08;

      // Recycle stars after passing the camera
      if (star.position.z > 20) {
        star.position.z = -100;
      }

      // Gradually reveal the stars
      star.material.opacity = Math.min(
        flightTime.current * 0.3,
        0.8
      );

    });

  });

  return (
    <group visible={launched}>

      {stars.map((star, index) => (
        <mesh
          key={star.id}
          position={[star.x, star.y, star.z]}
          ref={(element) => {
            starsRef.current[index] = element;
          }}
        >

          <boxGeometry args={[0.025, 0.025, 0.8]} />

          <meshBasicMaterial
            color={
              index % 3 === 0
                ? "#83B9FF"
                : "#FFFFFF"
            }
            transparent
            opacity={0}
            depthWrite={false}
          />

        </mesh>
      ))}

    </group>
  );
}

export default Hyperspace;
