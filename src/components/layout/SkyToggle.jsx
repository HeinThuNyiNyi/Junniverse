import { useState } from "react";
import { createPortal } from "react-dom";
import { Sun, Moon } from "lucide-react";

import { getSky, switchSky } from "../../config/skyMode";

// Navbar button that swaps the sun for the moon (and back):
// the current one sets, a twilight veil washes over the screen,
// then the new one rises.
function SkyToggle() {

  const [sky, setSkyState] = useState(getSky);
  const [busy, setBusy] = useState(false);

  // Bumped on every switch so the veil animation replays
  const [veil, setVeil] = useState(null);

  const next = sky === "day" ? "night" : "day";

  function toggle() {
    if (busy) return;
    setBusy(true);
    const id = Date.now();
    setVeil({ to: next, id });

    // Remove the veil even if its animationend never fires
    setTimeout(() => {
      setVeil((current) => (current?.id === id ? null : current));
    }, 1800);

    switchSky(next, () => {
      setSkyState(next);
      setBusy(false);
    });
  }

  return (
    <>
      <button
        type="button"
        className={`sky-toggle is-${sky}`}
        onClick={toggle}
        aria-label={next === "night" ? "Switch to the night sky" : "Switch to the day sky"}
        title={next === "night" ? "Night sky" : "Day sky"}
      >
        <span className="sky-toggle-icon" key={sky} aria-hidden="true">
          {sky === "day" ? <Sun size={16} /> : <Moon size={16} />}
        </span>
      </button>

      {veil && createPortal(
        <div
          key={veil.id}
          className={`sky-veil to-${veil.to}`}
          aria-hidden="true"
          onAnimationEnd={() => setVeil(null)}
        />,
        document.body
      )}
    </>
  );
}

export default SkyToggle;
