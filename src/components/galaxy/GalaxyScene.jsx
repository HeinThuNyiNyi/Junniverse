
import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import "./GalaxyScene.css";

// Reusable glowing star texture
function createStarTexture() {
  const canvas = document.createElement("canvas");

  canvas.width = 64;
  canvas.height = 64;

  const context = canvas.getContext("2d");

  const gradient = context.createRadialGradient(
    32, 32, 0,
    32, 32, 32
  );

  gradient.addColorStop(0, "rgba(255,255,255,1)");
  gradient.addColorStop(0.15, "rgba(255,255,255,0.9)");
  gradient.addColorStop(0.4, "rgba(180,210,255,0.3)");
  gradient.addColorStop(1, "rgba(0,0,0,0)");

  context.fillStyle = gradient;
  context.fillRect(0, 0, 64, 64);

  return new THREE.CanvasTexture(canvas);
}

// Individual 3D star layer
function StarLayer({
  count,
  spread,
  depth,
  size,
  speed,
  opacity,
  texture,
  reducedMotion,
}) {
  const starsRef = useRef();

  const [positions, colors] = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    const palette = [
      new THREE.Color("#ffffff"),
      new THREE.Color("#b5d5ff"),
      new THREE.Color("#79a8ff"),
      new THREE.Color("#c4b5fd"),
    ];

    for (let i = 0; i < count; i++) {
      const index = i * 3;

      positions[index] =
        (Math.random() - 0.5) * spread;

      positions[index + 1] =
        (Math.random() - 0.5) * spread;

      positions[index + 2] =
        -Math.random() * depth;

      const color =
        palette[Math.floor(Math.random() * palette.length)];

      colors[index] = color.r;
      colors[index + 1] = color.g;
      colors[index + 2] = color.b;
    }

    return [positions, colors];
  }, [count, spread, depth]);

  useFrame((state, delta) => {
    if (!starsRef.current || reducedMotion) return;

    const array =
      starsRef.current.geometry.attributes.position.array;

    for (let i = 0; i < count; i++) {
      const index = i * 3 + 2;

      array[index] += delta * speed;

      if (array[index] > 3) {
        array[index] = -depth;
      }
    }

    starsRef.current.geometry.attributes.position.needsUpdate = true;

    starsRef.current.rotation.z =
      Math.sin(state.clock.elapsedTime * 0.04) * 0.025;
  });

  return (
    <points ref={starsRef} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />

        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
      </bufferGeometry>

      <pointsMaterial
        size={size}
        map={texture}
        vertexColors
        transparent
        opacity={opacity}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        sizeAttenuation
      />
    </points>
  );
}

// Mouse-responsive cinematic camera
function CameraMovement({ reducedMotion }) {
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    function handleMouseMove(event) {
      pointer.current.x =
        (event.clientX / window.innerWidth) * 2 - 1;

      pointer.current.y =
        -(event.clientY / window.innerHeight) * 2 + 1;
    }

    window.addEventListener("pointermove", handleMouseMove);

    return () => {
      window.removeEventListener("pointermove", handleMouseMove);
    };
  }, []);

  useFrame(({ camera }, delta) => {
    if (reducedMotion) return;

    camera.position.x = THREE.MathUtils.damp(
      camera.position.x,
      pointer.current.x * 1.5,
      2,
      delta
    );

    camera.position.y = THREE.MathUtils.damp(
      camera.position.y,
      pointer.current.y * 1.0,
      2,
      delta
    );
  });

  return null;
}

// Complete 3D galaxy environment
function GalaxyWorld({ reducedMotion }) {
  const texture = useMemo(() => createStarTexture(), []);

  useEffect(() => {
    return () => texture.dispose();
  }, [texture]);

  return (
    <>
      <CameraMovement reducedMotion={reducedMotion} />

      {/* Distant stars */}
      <StarLayer
        count={3000}
        spread={160}
        depth={150}
        size={0.14}
        speed={0.7}
        opacity={0.65}
        texture={texture}
        reducedMotion={reducedMotion}
      />

      {/* Middle-ground stars */}
      <StarLayer
        count={1200}
        spread={90}
        depth={80}
        size={0.20}
        speed={1.8}
        opacity={0.8}
        texture={texture}
        reducedMotion={reducedMotion}
      />

      {/* Foreground stars */}
      <StarLayer
        count={300}
        spread={55}
        depth={45}
        size={0.30}
        speed={3.5}
        opacity={0.95}
        texture={texture}
        reducedMotion={reducedMotion}
      />
    </>
  );
}

function GalaxyScene() {
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  return (
    <div className="galaxy-scene" aria-hidden="true">
      <Canvas
        camera={{
          position: [0, 0, 5],
          fov: 65,
          near: 0.1,
          far: 200,
        }}
        dpr={[1, 1.5]}
        gl={{
          alpha: true,
          antialias: true,
        }}
        frameloop={reducedMotion ? "demand" : "always"}
      >
        <GalaxyWorld reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}

export default GalaxyScene;
