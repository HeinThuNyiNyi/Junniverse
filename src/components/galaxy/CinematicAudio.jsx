import { useRef, useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Volume2, VolumeX } from "lucide-react";

import CINEMATIC from "../../config/cinematicConfig";
import { createCosmicMusic } from "./cosmicMusic";
import "./CinematicAudio.css";

function CinematicAudio({ launched = false }) {

  const location = useLocation();

  const [muted, setMuted] = useState(() => {
    return localStorage.getItem("junniverse-sound") !== "on";
  });

  const ambienceRef = useRef(null);
  const ignitionRef = useRef(null);
  const hyperspaceRef = useRef(null);
  const transitionRef = useRef(null);

  const isLoadingPage = location.pathname === "/";

  // Generated cosmic music for every page after the Welcome page
  const [music] = useState(() =>
    createCosmicMusic(CINEMATIC.audio.musicVolume)
  );

  // Safely play an audio track
  function playTrack(track, restart = false) {

    if (!track) return;

    if (restart) {
      track.currentTime = 0;
    }

    track.play().catch(() => {
      // Browser may require user interaction
    });
  }

  // Configure audio volumes
  useEffect(() => {

    ambienceRef.current.volume =
      CINEMATIC.audio.ambienceVolume;

    ignitionRef.current.volume =
      CINEMATIC.audio.ignitionVolume;

    hyperspaceRef.current.volume =
      CINEMATIC.audio.hyperspaceVolume;

    transitionRef.current.volume =
      CINEMATIC.audio.arrivalVolume;

  }, []);

  // Enable or disable sound
  function toggleAudio() {

    const nextMuted = !muted;

    setMuted(nextMuted);

    localStorage.setItem(
      "junniverse-sound",
      nextMuted ? "off" : "on"
    );

    const tracks = [
      ambienceRef.current,
      ignitionRef.current,
      hyperspaceRef.current,
      transitionRef.current,
    ];

    tracks.forEach((track) => {

      if (!track) return;

      track.muted = nextMuted;

      if (nextMuted) {
        track.pause();
      }

    });

    if (nextMuted) {
      music.stop();
    } else if (!launched) {
      // Start right inside the click, so the browser allows it
      if (isLoadingPage) {
        playTrack(ambienceRef.current);
      } else {
        music.play();
      }
    }

  }

  // Background sound: deep-space hum on the Welcome page,
  // cosmic music everywhere else, nothing during the launch
  useEffect(() => {

    const ambience = ambienceRef.current;

    if (!ambience) return;

    if (muted || launched) {
      ambience.pause();
      music.stop();
    } else if (isLoadingPage) {
      music.stop();
      playTrack(ambience);
    } else {
      ambience.pause();
      music.play();
    }

  }, [muted, launched, isLoadingPage, music]);

  // Browsers keep generated sound paused until the visitor
  // clicks somewhere, so wake the music on the first click
  useEffect(() => {

    function wake() {
      music.resume();
    }

    window.addEventListener("pointerdown", wake);

    return () => {
      window.removeEventListener("pointerdown", wake);
      music.stop();
    };

  }, [music]);

  // Synchronise cinematic launch sounds
  useEffect(() => {

    if (!launched || muted) return;

    const ignition = ignitionRef.current;
    const hyperspace = hyperspaceRef.current;
    const transition = transitionRef.current;

    // Engine ignition
    playTrack(ignition, true);

    // Rapid hyperspace acceleration
    const hyperspaceTimer = setTimeout(() => {

      ignition.pause();

      playTrack(hyperspace, true);

    }, CINEMATIC.audio.hyperspaceDelay);

    // Golden celestial breakthrough
    const transitionTimer = setTimeout(() => {

      hyperspace.pause();

      playTrack(transition, true);

    }, CINEMATIC.audio.arrivalDelay);

    return () => {

      clearTimeout(hyperspaceTimer);
      clearTimeout(transitionTimer);

      ignition.pause();
      hyperspace.pause();

      // Allow the arrival sound to finish naturally

    };

  }, [launched, muted]);

  return (

    <>

      {/* Continuous space ambience */}

      <audio
        ref={ambienceRef}
        src="/audio/space-ambience.wav"
        preload="auto"
        muted={muted}
        loop
      />

      {/* Engine ignition */}

      <audio
        ref={ignitionRef}
        src="/audio/engine-ignition.wav"
        preload="auto"
        muted={muted}
      />

      {/* Hyperspace acceleration */}

      <audio
        ref={hyperspaceRef}
        src="/audio/hyperspace.wav"
        preload="auto"
        muted={muted}
      />

      {/* Celestial arrival */}

      <audio
        ref={transitionRef}
        src="/audio/cinematic-transition.wav"
        preload="auto"
        muted={muted}
      />

      {/* Universal sound controls */}

      {!launched && (

        <button
          className={`cinematic-audio-button ${
            !isLoadingPage ? "universal-audio-button" : ""
          }`}
          onClick={toggleAudio}
          aria-label={muted ? "Enable sound" : "Mute sound"}
          aria-pressed={!muted}
          type="button"
        >

          {muted ? (
            <VolumeX size={18} />
          ) : (
            <Volume2 size={18} />
          )}

          <span>
            SOUND {muted ? "OFF" : "ON"}
          </span>

        </button>

      )}

    </>

  );
}

export default CinematicAudio;