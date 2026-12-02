import { useMemo, useRef, useEffect, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useNavigate } from "react-router-dom";
import * as THREE from "three";

import { getSaturnSurface } from "./saturnSurface";
import "./Saturn.css";

const destinations = [
  { label: "ABOUT", route: "/about" },
  { label: "PORTFOLIO", route: "/portfolio" },
  { label: "CONTACT", route: "/contact" },
];

const radius = 4.65;

const tilt = new THREE.Euler(
  0,
  0,
  Math.PI / 7
);

const reduced = () =>
  window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

// Natural Saturn atmospheric texture
// (drawn ahead of time in saturnSurface.js)
function planetTexture() {

  const texture = new THREE.CanvasTexture(
    getSaturnSurface()
  );

  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;

  return texture;
}

// Natural ice and dust ring texture
function ringTexture() {

  const canvas = document.createElement("canvas");

  canvas.width = 2048;
  canvas.height = 1;

  const ctx = canvas.getContext("2d");

  for (let i = 0; i < canvas.width; i++) {

    const r = i / (canvas.width - 1);

    const bands =
      0.6 +
      0.13 * Math.sin(r * 190) +
      0.09 * Math.sin(r * 530) +
      0.05 * Math.cos(r * 1100);

    // Cassini Division
    const gap =
      r > 0.60 && r < 0.65 ? 0.025 : 1;

    const edge = Math.min(
      1,
      r * 35,
      (1 - r) * 30
    );

    const red = Math.round(145 + bands * 95);
    const green = Math.round(135 + bands * 90);
    const blue = Math.round(115 + bands * 85);

    const opacity = THREE.MathUtils.clamp(
      bands * gap * edge,
      0,
      1
    );

    ctx.fillStyle =
      `rgba(${red},${green},${blue},${opacity})`;

    ctx.fillRect(i, 0, 1, 1);

  }

  const texture = new THREE.CanvasTexture(canvas);

  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;

  return texture;
}

// Saturn planet
function Planet() {

  const ref = useRef();

  const texture = useMemo(() => planetTexture(), []);

  useEffect(() => {
    return () => texture.dispose();
  }, [texture]);

  useFrame((_, dt) => {

    if (ref.current && !reduced()) {

      ref.current.rotation.y +=
        Math.min(dt, 0.05) * 0.09;

    }

  });

  return (

    <mesh ref={ref} scale={[1, 0.93, 1]}>

      <sphereGeometry args={[2.1, 128, 96]} />

      <meshStandardMaterial
        map={texture}
        roughness={1}
        metalness={0}
      />

    </mesh>

  );
}

// Detailed planetary rings
function Rings() {

  const texture = useMemo(() => ringTexture(), []);

  const geometry = useMemo(() => {

    const g = new THREE.RingGeometry(
      2.48,
      4.25,
      256,
      64
    );

    const position = g.attributes.position;
    const uv = g.attributes.uv;

    for (let i = 0; i < position.count; i++) {

      const distance = Math.hypot(
        position.getX(i),
        position.getY(i)
      );

      uv.setXY(
        i,
        (distance - 2.48) / (4.25 - 2.48),
        0.5
      );

    }

    uv.needsUpdate = true;

    return g;

  }, []);

  useEffect(() => {

    return () => {
      texture.dispose();
      geometry.dispose();
    };

  }, [texture, geometry]);

  return (

    <mesh
      geometry={geometry}
      rotation={[-Math.PI / 2, 0, 0]}
    >

      <meshStandardMaterial
        map={texture}
        side={THREE.DoubleSide}
        transparent
        depthWrite={false}
        roughness={1}
        metalness={0}
      />

    </mesh>

  );
}

// Orbiting navigation destinations
function Orbits({ labels, paused }) {

  const moons = useRef([]);
  const angle = useRef(0);

  const world = useMemo(
    () => new THREE.Vector3(),
    []
  );

  const projected = useMemo(
    () => new THREE.Vector3(),
    []
  );

  const worldScale = useMemo(
    () => new THREE.Vector3(),
    []
  );

  useFrame(({ camera, size }, dt) => {

    const aspect = size.width / size.height;

    const distance = Math.max(
      13.5,
      16 / Math.max(aspect, 0.1)
    );

    camera.position.set(
      0,
      distance / 3,
      distance
    );

    camera.lookAt(0, 0, 0);
    camera.updateMatrixWorld();

    if (!paused.current && !reduced()) {

      angle.current +=
        Math.min(dt, 0.05) * 0.15;

    }

    destinations.forEach((_, i) => {

      const a =
        angle.current + i * Math.PI * 2 / 3;

      const x = Math.cos(a) * radius;
      const z = Math.sin(a) * radius;

      const moon = moons.current[i];

      // How far the planet has "arrived" (the entrance grows it
      // from tiny to full size), so the label travels with it
      let growth = 1;

      if (moon) {
        moon.position.set(x, 0, z);
        moon.getWorldPosition(world);
        growth = moon.getWorldScale(worldScale).x;
      } else {
        world.set(x, 0, z).applyEuler(tilt);
      }

      projected.copy(world).project(camera);

      const element = labels.current[i];

      if (!element) return;

      // Labels fade and grow in during the second half of the flight
      const appear = THREE.MathUtils.clamp(
        (growth - 0.35) / 0.65,
        0,
        1
      );

      const px =
        (projected.x + 1) * size.width / 2;

      const py =
        (1 - projected.y) * size.height / 2;

      const half = element.offsetWidth / 2 + 4;

      element.style.left = `${Math.max(
        half,
        Math.min(size.width - half, px)
      )}px`;

      element.style.top = `${Math.max(
        22,
        Math.min(size.height - 22, py - 29 * growth)
      )}px`;

      element.style.opacity = String(appear);

      element.style.transform =
        `translate(-50%, -50%) scale(${0.7 + 0.3 * appear})`;

      // Not clickable until it has mostly arrived
      element.style.pointerEvents = appear > 0.6 ? "auto" : "none";

    });

  });

  return (

    <>

      {destinations.map((destination, i) => (

        <mesh
          key={destination.route}
          ref={element => {
            moons.current[i] = element;
          }}
        >

          <sphereGeometry args={[0.12, 32, 32]} />

          <meshStandardMaterial
            color="#DDD5C5"
            roughness={0.9}
            emissive="#FFF0C2"
            emissiveIntensity={0.08}
          />

        </mesh>

      ))}

    </>

  );
}

// Prepare every material on the graphics card in the
// background before the first frame, so it doesn't freeze
function WarmUp({ onDone }) {

  const { gl, scene, camera } = useThree();

  useEffect(() => {

    gl.compileAsync(scene, camera)
      .catch(() => {})
      .finally(onDone);

  }, [gl, scene, camera, onDone]);

  return null;
}

// Grand entrance: Saturn flies in from deep space,
// growing from a dot while it spins up, then settles
function Entrance({ delay = 0, children }) {

  const ref = useRef();
  const startTime = useRef(null);
  const done = useRef(false);

  // Count the delay from when Home appeared
  useEffect(() => {
    startTime.current = performance.now();
  }, []);

  useFrame(() => {

    if (!ref.current || done.current) return;

    const group = ref.current;

    const elapsed =
      (performance.now() - startTime.current) / 1000 - delay;

    const progress = reduced()
      ? 1
      : THREE.MathUtils.clamp(elapsed / 2.4, 0, 1);

    // Fast at first, gently settling at the end
    const ease = 1 - Math.pow(1 - progress, 3);

    group.scale.setScalar(0.04 + 0.96 * ease);
    group.position.z = (1 - ease) * -40;
    group.rotation.y = (1 - ease) * Math.PI * 1.5;

    // Stop doing any work once it has arrived
    if (progress === 1) done.current = true;

  });

  return (
    <group ref={ref} scale={0.04}>
      {children}
    </group>
  );
}

// Main Saturn scene
export default function Saturn({ entranceDelay = 0 }) {

  const navigate = useNavigate();

  const labels = useRef([]);
  const paused = useRef(false);

  // Start drawing only once materials are ready
  const [warmed, setWarmed] = useState(false);

  const handleWarmed = useMemo(
    () => () => setWarmed(true),
    []
  );

  return (

    <div className="saturn-scene">

      <Canvas
        camera={{
          position: [0, 5, 15],
          fov: 35,
          near: 0.1,
          far: 100,
        }}
        dpr={[1, 1.5]}
        frameloop={warmed ? "always" : "never"}
        gl={{
          alpha: true,
          antialias: true,
        }}
        onCreated={({ gl, scene }) => {

          // Skip the debug check that makes the browser wait
          // for each material to finish compiling
          gl.debug.checkShaderErrors = import.meta.env.DEV;

          gl.setClearColor(0x000000, 0);

          scene.background = null;

        }}
      >

        {/* Soft environmental lighting */}

        <ambientLight intensity={0.16} />

        {/* Main sunlight */}

        <directionalLight
          position={[-8, 6, 5]}
          intensity={2.6}
          color="#FFF1D5"
        />

        {/* Subtle reflected light */}

        <directionalLight
          position={[5, -2, -4]}
          intensity={0.18}
          color="#A8B9D4"
        />

        <Entrance delay={entranceDelay}>

        <group rotation={tilt}>

          <Planet />

          <Rings />

          {/* Minimal orbital path */}

          <mesh rotation={[-Math.PI / 2, 0, 0]}>

            <ringGeometry args={[4.64, 4.65, 192]} />

            <meshBasicMaterial
              color="#DDD5C5"
              transparent
              opacity={0.12}
              side={THREE.DoubleSide}
              depthWrite={false}
            />

          </mesh>

          <Orbits
            labels={labels}
            paused={paused}
          />

        </group>

        </Entrance>

        <WarmUp onDone={handleWarmed} />

      </Canvas>

      {/* Floating navigation */}

      <div className="saturn-label-layer">

        {destinations.map((destination, i) => (

          <button
            key={destination.route}
            ref={element => {
              labels.current[i] = element;
            }}
            type="button"
            className="saturn-navigation-card"

            onPointerEnter={() => {
              paused.current = true;
            }}

            onPointerLeave={() => {
              paused.current = false;
            }}

            onFocus={() => {
              paused.current = true;
            }}

            onBlur={() => {
              paused.current = false;
            }}

            onClick={() => navigate(destination.route)}
          >

            <span className="saturn-nav-dot" />

            {destination.label}

          </button>

        ))}

      </div>

    </div>

  );
}