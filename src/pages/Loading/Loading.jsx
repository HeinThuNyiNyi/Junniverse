import {
  Suspense,
  useCallback,
  useState,
  useEffect,
} from "react";

import { Canvas } from "@react-three/fiber";
import { useNavigate } from "react-router-dom";
import { ChevronsRight } from "lucide-react";

import Spaceship from "../../components/galaxy/Spaceship";
import Hyperspace from "../../components/galaxy/Hyperspace";
import CinematicCamera from "../../components/galaxy/CinematicCamera";
import { DeepSpaceDeparture } from "../../components/galaxy/DeepSpaceTransition";
import { prepareSaturnSurface } from "../../components/galaxy/saturnSurface";

import CINEMATIC from "../../config/cinematicConfig";

import "./Loading.css";

// Detect when the 3D scene is ready
function SceneReady({ onReady }) {

  useEffect(() => {
    onReady();
  }, [onReady]);

  return null;
}

function Loading({ onLaunch, onArrival }) {

  const navigate = useNavigate();

  const [ready, setReady] = useState(false);
  const [launched, setLaunched] = useState(false);

  const handleReady = useCallback(() => {
    setReady(true);
  }, []);

  // Prepare Home while the visitor reads the Welcome screen,
  // so the arrival doesn't freeze
  useEffect(() => {

    import("../Home/Home");

    prepareSaturnSurface();

  }, []);

  // Begin the cinematic journey
  function handleLaunch() {

    if (launched) return;

    // Respect reduced motion preferences
    if (
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
    ) {

      onArrival?.();

      navigate("/home", { replace: true });

      return;
    }

    // Start visual effects
    setLaunched(true);

    // Start universal audio effects
    onLaunch?.();

  }

  // Skip the cinematic introduction
  function handleSkip() {

    onArrival?.();

    navigate("/home", { replace: true });

  }

  // Navigate after the golden breakthrough
  useEffect(() => {

    if (!launched) return;

    const transitionTimer = setTimeout(() => {

      // Resume continuous space ambience
      onArrival?.();

      navigate("/home", {
        replace: true,
        state: {
          celestialArrival: true,
        },
      });

    }, CINEMATIC.timing.breakthrough);

    return () => clearTimeout(transitionTimer);

  }, [launched, navigate, onArrival]);

  return (

    <div
      className={`loading-page
        ${ready ? "scene-ready" : ""}
        ${launched ? "cinematic-start" : ""}
      `}
    >

      {/* Welcome introduction */}

      <div className="loading-intro">

        <span className="loading-label">
          <strong className="loading-brand">JUNNIVERSE</strong>
          <span className="loading-mission">Space Expedition</span>
        </span>

        <h1>Welcome Aboard</h1>

        <p>Get ready for the wild adventure ahead.</p>

      </div>

      {/* Cinematic spaceship scene */}

      <div className="spaceship-container">

        <Canvas
          camera={{
            position: [0, 3, 18],
            fov: CINEMATIC.camera.initialFov,
          }}
          dpr={[1, 1.5]}
        >

          <ambientLight intensity={0.4} />

          <directionalLight
            position={[5, 8, 5]}
            intensity={1.5}
            color="#d5e5ff"
          />

          <pointLight
            position={[-5, 2, -3]}
            color="#276BFF"
            intensity={40}
          />

          <pointLight
            position={[5, -2, 3]}
            color="#8B5CF6"
            intensity={25}
          />

          {/* Golden lighting during launch
              (always present, just switched off until launch —
              adding a light mid-scene makes every material rebuild) */}

          <pointLight
            position={[0, 5, 8]}
            color="#F5C76B"
            intensity={launched ? 35 : 0}
            distance={50}
          />

          <Suspense fallback={null}>

            <Spaceship launched={launched} />

            <Hyperspace launched={launched} />

            <CinematicCamera launched={launched} />

            <SceneReady onReady={handleReady} />

          </Suspense>

        </Canvas>

      </div>

      {/* Begin Adventure button */}

      {ready && !launched && (

        <div className="launch-controls">

          <span className="launch-status">
            SYSTEMS ONLINE · READY FOR DEPARTURE
          </span>

          <button
            className="launch-button"
            onClick={handleLaunch}
            type="button"
          >

            Begin Adventure

            <span>→</span>

          </button>

        </div>

      )}

      {/* Cinematic framing */}

      <div className="cinematic-bar cinematic-bar-top" />

      <div className="cinematic-bar cinematic-bar-bottom" />

      {/* Skip introduction */}

      {!launched && (

        <button
          className="skip-intro-button"
          onClick={handleSkip}
          type="button"
        >

          <span>SKIP INTRO</span>

          <ChevronsRight size={18} />

        </button>

      )}

      {/* Fade through deep space */}

      <DeepSpaceDeparture launched={launched} />

    </div>

  );
}

export default Loading;