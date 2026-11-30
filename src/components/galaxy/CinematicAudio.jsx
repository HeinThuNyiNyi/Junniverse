
import { useRef, useEffect, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import "./CinematicAudio.css";

function CinematicAudio({ launched }) {

  const [muted, setMuted] = useState(true);

  const ambienceRef = useRef(null);
  const ignitionRef = useRef(null);
  const hyperspaceRef = useRef(null);
  const transitionRef = useRef(null);

  // Set audio volume
  useEffect(() => {

    ambienceRef.current.volume = 0.25;
    ignitionRef.current.volume = 0.65;
    hyperspaceRef.current.volume = 0.50;
    transitionRef.current.volume = 0.55;

  }, []);

  // Control mute and unmute
  function toggleAudio() {

    const nextMuted = !muted;

    setMuted(nextMuted);

    const tracks = [
      ambienceRef.current,
      ignitionRef.current,
      hyperspaceRef.current,
      transitionRef.current
    ];

    tracks.forEach((track) => {
      track.muted = nextMuted;
    });

    if (!nextMuted && !launched) {

      ambienceRef.current.play().catch(() => {});

    } else if (nextMuted) {

      ambienceRef.current.pause();

    }
  }

  // Synchronise sounds with cinematic launch
  useEffect(() => {

    if (!launched || muted) {
      return;
    }

    const ambience = ambienceRef.current;
    const ignition = ignitionRef.current;
    const hyperspace = hyperspaceRef.current;
    const transition = transitionRef.current;

    ambience.pause();

    // Engine ignition
    ignition.currentTime = 0;
    ignition.play().catch(() => {});

    // Hyperspace acceleration after 2 seconds
    const hyperspaceTimer = setTimeout(() => {

      hyperspace.currentTime = 0;
      hyperspace.play().catch(() => {});

    }, 2000);

    // Final cinematic transition after 5 seconds
    const transitionTimer = setTimeout(() => {

      transition.currentTime = 0;
      transition.play().catch(() => {});

    }, 5000);

    // Stop audio when leaving the loading page
    return () => {

      clearTimeout(hyperspaceTimer);
      clearTimeout(transitionTimer);

      ignition.pause();
      hyperspace.pause();
      transition.pause();

    };

  }, [launched, muted]);

  return (
    <>

      <audio
        ref={ambienceRef}
        src="/audio/space-ambience.wav"
        preload="auto"
        muted={muted}
        loop
      />

      <audio
        ref={ignitionRef}
        src="/audio/engine-ignition.wav"
        preload="auto"
        muted={muted}
      />

      <audio
        ref={hyperspaceRef}
        src="/audio/hyperspace.wav"
        preload="auto"
        muted={muted}
      />

      <audio
        ref={transitionRef}
        src="/audio/cinematic-transition.wav"
        preload="auto"
        muted={muted}
      />

      {!launched && (
        <button
          className="cinematic-audio-button"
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
