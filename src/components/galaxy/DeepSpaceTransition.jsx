import { createPortal } from "react-dom";
import { useLocation } from "react-router-dom";
import CINEMATIC from "../../config/cinematicConfig";
import "./DeepSpaceTransition.css";

// Space darkens at the end of hyperspace (Welcome page)
export function DeepSpaceDeparture({ launched = false }) {

  if (!launched) return null;

  const delay = CINEMATIC.timing.hyperspace;

  const duration =
    CINEMATIC.timing.breakthrough -
    CINEMATIC.timing.hyperspace;

  // Rendered straight into <body> so it always covers the
  // whole screen
  return createPortal(

    <div
      className="deep-space-fade deep-space-departure"
      aria-hidden="true"
      style={{
        "--fade-delay": `${delay}ms`,
        "--fade-duration": `${duration}ms`,
      }}
    />,

    document.body

  );
}

// Darkness lifts to reveal Home after the journey
export function DeepSpaceArrival() {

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
      className="deep-space-fade deep-space-arrival"
      aria-hidden="true"
      style={{
        "--fade-delay": `${CINEMATIC.timing.arrivalHold}ms`,
        "--fade-duration": `${CINEMATIC.timing.homeReveal}ms`,
      }}
    />

  );
}
