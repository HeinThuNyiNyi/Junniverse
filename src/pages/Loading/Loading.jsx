
import { Suspense, useCallback, useState, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { useNavigate } from "react-router-dom";
import { ChevronsRight } from "lucide-react";

import Spaceship from "../../components/galaxy/Spaceship";
import Hyperspace from "../../components/galaxy/Hyperspace";
import CinematicCamera from "../../components/galaxy/CinematicCamera";
import CinematicAudio from "../../components/galaxy/CinematicAudio";

import "./Loading.css";

function SceneReady({ onReady }) {
  useEffect(() => {
    onReady();
  }, [onReady]);

  return null;
}

function Loading() {

  const navigate = useNavigate();

  // Check whether the spaceship is loaded
  const [ready, setReady] = useState(false);

  // Check whether the user has launched the spaceship
  const [launched, setLaunched] = useState(false);

  const handleReady = useCallback(() => {
    setReady(true);
  }, []);

  // Launch the spaceship when the button is clicked
  function handleLaunch() {

    // Skip animation for users who prefer reduced motion
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      navigate("/home", { replace: true });
      return;
    }

    setLaunched(true);
  }

  // Navigate to Home after the cinematic blackout
  useEffect(() => {

    if (!launched) {
      return;
    }

    const transitionTimer = setTimeout(() => {

      navigate("/home", { replace: true });

    }, 8500);

    // Clear the timer when leaving the loading page
    return () => clearTimeout(transitionTimer);

  }, [launched, navigate]);

  return (
    <div
      className={`loading-page
        ${ready ? "scene-ready" : ""}
        ${launched ? "cinematic-start" : ""}
      `}
    >

      {/* Welcome message */}
      <div className="loading-intro">

        <span className="loading-label">
          JUNNIVERSE — SPACE EXPEDITION
        </span>

        <h1>Welcome Aboard</h1>

        <p>Get ready for the wild adventure ahead.</p>

      </div>

      {/* 3D spaceship and cinematic environment */}
      <div className="spaceship-container">

        <Canvas
          camera={{
            position: [0, 3, 18],
            fov: 50,
          }}
          dpr={[1, 1.5]}
        >

          {/* Scene lighting */}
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

          <Suspense fallback={null}>

            {/* Animated spacecraft */}
            <Spaceship launched={launched} />

            {/* Hyperspace star trails */}
            <Hyperspace launched={launched} />

            {/* Cinematic camera tracking */}
            <CinematicCamera launched={launched} />

            {/* Detect when the scene is ready */}
            <SceneReady onReady={handleReady} />

          </Suspense>

        </Canvas>

      </div>

      {/* Launch controls */}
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

      {/* Cinematic borders */}
      <div className="cinematic-bar cinematic-bar-top" />

      <div className="cinematic-bar cinematic-bar-bottom" />

      {/* Cinematic sound effects and audio controls */}
      <CinematicAudio launched={launched} />

      {/* Skip cinematic introduction */}
      {!launched && (
        <button
          className="skip-intro-button"
          onClick={() => navigate("/home", { replace: true })}
          type="button"
        >

          <span>SKIP INTRO</span>

          <ChevronsRight size={18} />

        </button>
      )}

      {/* Cinematic blackout transition */}
      <div className="cinematic-blackout" />

    </div>
  );
}

export default Loading;
