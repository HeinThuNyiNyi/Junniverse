import PlasmaSmoke from "./PlasmaSmoke";
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Billboard } from "@react-three/drei";
import { AdditiveBlending } from "three";

function EngineExhaust({ position, launched }) {

  const glowRef = useRef(null);
  const lightRef = useRef(null);
  const particlesRef = useRef([]);

  // Create 60 exhaust particles per engine
  const particles = [];

  for (let i = 0; i < 60; i++) {
    particles.push({
      id: i,
      offset: i / 60,
      angle: i * 2.4,
      speed: 0.8 + (i % 5) * 0.15,
    });
  }

  // Animate the engine and exhaust particles
  useFrame((state) => {

    const time = state.clock.elapsedTime;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const animationTime = reducedMotion ? 0 : time;

    // Increase engine power after launch
    const power = launched ? 2.5 : 0.6;

    // Pulsing engine glow
    const pulse = 1 + Math.sin(animationTime * 12) * 0.12;

    if (glowRef.current) {
      glowRef.current.scale.setScalar(power * pulse);
    }

    // Increase engine lighting
    if (lightRef.current) {
      lightRef.current.intensity = power * 8;
    }

    // Move particles away from the engine
    particles.forEach((particle, index) => {

      const mesh = particlesRef.current[index];

      if (!mesh) {
        return;
      }

      const speed = launched ? 1.5 : 0.4;

      const progress = (
        animationTime * speed * particle.speed +
        particle.offset
      ) % 1;

      const spread = progress * power * 0.18;

      mesh.position.x =
        Math.cos(particle.angle) * spread;

      mesh.position.y =
        Math.sin(particle.angle) * spread;

      mesh.position.z =
        progress * power * 2;

      // Particles expand as they travel
      mesh.scale.setScalar(0.5 + progress * 1.8);

      // Particles gradually disappear
      mesh.material.opacity =
        (1 - progress) * (launched ? 0.65 : 0.3);

    });

  });

  return (
    <group position={position}>
        <PlasmaSmoke launched={launched} />

      {/* Bright cyan engine centre */}
      <Billboard>
        <mesh ref={glowRef}>
          <circleGeometry args={[0.25, 32]} />
          <meshBasicMaterial
            color="#60DFFF"
            transparent
            opacity={0.8}
            blending={AdditiveBlending}
            depthWrite={false}
          />
        </mesh>

        {/* Outer engine glow */}
        <mesh>
          <circleGeometry args={[0.38, 32]} />
          <meshBasicMaterial
            color="#276BFF"
            transparent
            opacity={0.2}
            blending={AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      </Billboard>

      {/* Blue light emitted by the engine */}
      <pointLight
        ref={lightRef}
        color="#23D5E8"
        distance={8}
        intensity={5}
      />

      {/* Animated exhaust particles */}
      {particles.map((particle, index) => (
        <mesh
          key={particle.id}
          ref={(element) => {
            particlesRef.current[index] = element;
          }}
        >
          <sphereGeometry args={[0.07, 8, 8]} />

          <meshBasicMaterial
            color={
              index % 3 === 0
                ? "#C5F6FF"
                : "#276BFF"
            }
            transparent
            opacity={0.4}
            blending={AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      ))}

    </group>
  );
}

export default EngineExhaust;
