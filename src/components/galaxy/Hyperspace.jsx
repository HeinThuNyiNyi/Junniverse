import { useRef, useMemo, useLayoutEffect } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

import CINEMATIC from "../../config/cinematicConfig";

function Hyperspace({ launched }) {

  const meshRef = useRef(null);
  const flightTime = useRef(0);

  const particleCount = CINEMATIC.particles.count;
  const maxSpeed = CINEMATIC.particles.maxSpeed;
  const tunnelRadius = CINEMATIC.particles.tunnelRadius;

  // Reusable objects for better rendering performance
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const color = useMemo(() => new THREE.Color(), []);

  // Celestial colour palette (created once, reused every frame)
  const palette = useMemo(() => [
    "#FFFFFF",
    CINEMATIC.colors.celestialGold,
    CINEMATIC.colors.solarLight,
    CINEMATIC.colors.cosmicBlue,
    CINEMATIC.colors.nebulaPurple,
  ].map((hex) => new THREE.Color(hex)), []);

  const goldenLight = useMemo(() => new THREE.Color("#FFE4A3"), []);

  // Generate particles around a cylindrical warp tunnel
  const particles = useMemo(() => {

    return Array.from({ length: particleCount }, (_, i) => {

      const angle = Math.random() * Math.PI * 2;

      const radius =
        2.8 + Math.random() * (tunnelRadius - 2.8);

      return {
        angle,
        radius,
        z: -Math.random() * 180,
        speed: 0.6 + Math.random() * 0.8,
        size: 0.012 + Math.random() * 0.035,
        colorIndex: i % palette.length,
      };

    });

  }, [particleCount, tunnelRadius, palette]);

  // Initialise particle positions and colours
  useLayoutEffect(() => {

    if (!meshRef.current) return;

    particles.forEach((particle, i) => {

      dummy.position.set(
        Math.cos(particle.angle) * particle.radius,
        Math.sin(particle.angle) * particle.radius,
        particle.z
      );

      dummy.scale.set(
        particle.size,
        particle.size,
        0.5
      );

      dummy.updateMatrix();

      meshRef.current.setMatrixAt(i, dummy.matrix);

      color.copy(palette[particle.colorIndex]);

      meshRef.current.setColorAt(i, color);

    });

    meshRef.current.instanceMatrix.needsUpdate = true;

    if (meshRef.current.instanceColor) {
      meshRef.current.instanceColor.needsUpdate = true;
    }

  }, [particles, dummy, color, palette]);

  // Animate the hyperspace tunnel
  useFrame((state, delta) => {

    if (!meshRef.current) return;

    if (!launched) {
      flightTime.current = 0;
      return;
    }

    if (
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
    ) {
      return;
    }

    flightTime.current += delta;

    const elapsed = flightTime.current;

    const camera = state.camera;

    // Rapid acceleration
    const acceleration = Math.min(
      elapsed / 0.65,
      1
    );

    const speed =
      15 + maxSpeed * Math.pow(acceleration, 2);

    // Gradually introduce golden light
    const goldenPhase = THREE.MathUtils.clamp(
      (elapsed - 0.9) / 0.6,
      0,
      1
    );

    // Slight tunnel rotation
    const rotation = elapsed * 0.18;

    particles.forEach((particle, i) => {

      // Move particles towards the viewer
      particle.z += speed * particle.speed * delta;

      // Recycle particles after passing the camera
      if (particle.z > 8) {
        particle.z = -180;
      }

      // Rotate the tunnel around its centre
      const angle = particle.angle + rotation;

      // Pull particles slightly inward during acceleration
      const radius =
        particle.radius * (1 - acceleration * 0.12);

      dummy.position.set(
        camera.position.x + Math.cos(angle) * radius,
        camera.position.y + Math.sin(angle) * radius,
        camera.position.z + particle.z
      );

      // Stretch particles into cinematic light trails
      const trailLength =
        0.5 + acceleration * 8 * particle.speed;

      dummy.scale.set(
        particle.size,
        particle.size,
        trailLength
      );

      dummy.updateMatrix();

      meshRef.current.setMatrixAt(i, dummy.matrix);

      // Transform the tunnel into warm golden light
      color
        .copy(palette[particle.colorIndex])
        .lerp(goldenLight, goldenPhase * 0.8);

      meshRef.current.setColorAt(i, color);

    });

    meshRef.current.instanceMatrix.needsUpdate = true;

    if (meshRef.current.instanceColor) {
      meshRef.current.instanceColor.needsUpdate = true;
    }

    // Quickly reveal the tunnel
    meshRef.current.material.opacity = Math.min(
      elapsed * 4,
      0.95
    );

  });

  return (

    <instancedMesh
      ref={meshRef}
      args={[null, null, particleCount]}
      // Always drawn (at opacity 0 before launch) so the
      // graphics card prepares it on the Welcome screen
      frustumCulled={false}
    >

      <boxGeometry args={[1, 1, 1]} />

      <meshBasicMaterial
        transparent
        opacity={0}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        toneMapped={false}
      />

    </instancedMesh>

  );
}

export default Hyperspace;