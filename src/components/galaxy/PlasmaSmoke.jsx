
import { useRef, useMemo, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { CanvasTexture, AdditiveBlending } from "three";

function PlasmaSmoke({ launched }) {

  const smokeRef = useRef([]);

  // Create a soft glowing smoke texture
  const smokeTexture = useMemo(() => {

    const canvas = document.createElement("canvas");

    canvas.width = 128;
    canvas.height = 128;

    const context = canvas.getContext("2d");

    const gradient = context.createRadialGradient(
      64, 64, 0,
      64, 64, 64
    );

    gradient.addColorStop(0, "rgba(255,255,255,0.9)");
    gradient.addColorStop(0.2, "rgba(160,220,255,0.7)");
    gradient.addColorStop(0.5, "rgba(60,120,255,0.3)");
    gradient.addColorStop(1, "rgba(0,40,255,0)");

    context.fillStyle = gradient;
    context.fillRect(0, 0, 128, 128);

    return new CanvasTexture(canvas);

  }, []);

  // Clean up the texture when leaving the page
  useEffect(() => {
    return () => smokeTexture.dispose();
  }, [smokeTexture]);

  // Generate 35 smoke particles
  const particles = [];

  for (let i = 0; i < 35; i++) {
    particles.push({
      id: i,
      offset: i / 35,
      angle: i * 2.4,
    });
  }

  useFrame((state) => {

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const time = reducedMotion
      ? 0
      : state.clock.elapsedTime;

    // Increase exhaust power after launch
    const speed = launched ? 1.8 : 0.3;
    const length = launched ? 6 : 1.2;

    particles.forEach((particle, index) => {

      const smoke = smokeRef.current[index];

      if (!smoke) {
        return;
      }

      const progress = (
        time * speed + particle.offset
      ) % 1;

      // Expand the smoke as it travels
      const spread = progress * 0.5;

      smoke.position.x =
        Math.cos(particle.angle) * spread;

      smoke.position.y =
        Math.sin(particle.angle) * spread;

      smoke.position.z = progress * length;

      // Gradually increase the smoke size
      const size = 0.3 + progress * 1.5;

      smoke.scale.set(size, size, 1);

      // Fade the smoke away
      smoke.material.opacity =
        (1 - progress) * (launched ? 0.35 : 0.1);

    });

  });

  return (
    <group>

      {particles.map((particle, index) => (
        <sprite
          key={particle.id}
          ref={(element) => {
            smokeRef.current[index] = element;
          }}
        >
          <spriteMaterial
            map={smokeTexture}
            color="#459BFF"
            transparent
            opacity={0}
            blending={AdditiveBlending}
            depthWrite={false}
          />
        </sprite>
      ))}

    </group>
  );
}

export default PlasmaSmoke;
