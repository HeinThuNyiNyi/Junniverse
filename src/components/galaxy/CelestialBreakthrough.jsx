import { useMemo } from "react";
import { createPortal } from "react-dom";
import CINEMATIC from "../../config/cinematicConfig";
import "./CelestialBreakthrough.css";

function CelestialBreakthrough({ launched = false }) {

  // Generate golden cosmic dust
  const particles = useMemo(() => {

    return Array.from({ length: 90 }, (_, i) => ({
      id: i,
      angle: Math.random() * 360,
      distance: 150 + Math.random() * 900,
      size: 1 + Math.random() * 3,
      delay: Math.random() * 100,
    }));

  }, []);

  if (!launched) return null;

  const delay = CINEMATIC.timing.hyperspace;

  const duration =
    CINEMATIC.timing.breakthrough -
    CINEMATIC.timing.hyperspace;

  // Rendered straight into <body> so it always covers the whole
  // screen (the Welcome page's 3D perspective would otherwise
  // trap it inside the page)
  return createPortal(

    <div
      className="celestial-breakthrough"
      aria-hidden="true"
      style={{
        "--breakthrough-delay": `${delay}ms`,
        "--breakthrough-duration": `${duration}ms`,
      }}
    >

      {/* Atmospheric golden glow */}
      <div className="celestial-atmosphere" />

      {/* Radiating sunlight */}
      <div className="celestial-rays" />

      {/* Secondary light beams */}
      <div className="celestial-rays-secondary" />

      {/* Golden cosmic dust */}
      <div className="celestial-dust">

        {particles.map((particle) => (

          <span
            key={particle.id}
            className="celestial-particle"
            style={{
              "--angle": `${particle.angle}deg`,
              "--distance": `${particle.distance}px`,
              "--size": `${particle.size}px`,
              "--particle-delay": `${particle.delay}ms`,
            }}
          />

        ))}

      </div>

      {/* Cinematic lens flare */}
      <div className="celestial-lens-flare" />

      {/* Central solar light */}
      <div className="celestial-solar-core" />

    </div>,

    document.body

  );
}

export default CelestialBreakthrough;