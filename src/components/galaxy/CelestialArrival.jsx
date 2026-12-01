import { useLocation } from "react-router-dom";
import CINEMATIC from "../../config/cinematicConfig";
import "./CelestialArrival.css";

function CelestialArrival() {

  const location = useLocation();

  // Only play after the cinematic spaceship journey
  if (
    location.pathname !== "/home" ||
    !location.state?.celestialArrival
  ) {
    return null;
  }

  return (

    <div
      className="celestial-arrival"
      aria-hidden="true"
      style={{
        "--arrival-duration":
          `${CINEMATIC.timing.homeReveal}ms`,
      }}
    >

      {/* Warm golden atmosphere */}
      <div className="arrival-atmosphere" />

      {/* Radiating solar beams */}
      <div className="arrival-rays" />

      {/* Cinematic lens flare */}
      <div className="arrival-flare" />

      {/* Golden solar glow */}
      <div className="arrival-solar-glow" />

    </div>

  );
}

export default CelestialArrival;