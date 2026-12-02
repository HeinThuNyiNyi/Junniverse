import { Code2, Users, HeartHandshake, Crown } from "lucide-react";

import { countItems } from "../../data/portfolio";

const icons = {
  projects: Code2,
  ccas: Users,
  volunteering: HeartHandshake,
  leadership: Crown,
};

// Word used for the item count under each station
const itemWords = {
  projects: ["project", "projects"],
  ccas: ["CCA", "CCAs"],
  volunteering: ["experience", "experiences"],
  leadership: ["role", "roles"],
};

// One clickable space station (built from CSS shapes, no 3D).
// Ring turns, panels glow, docking lights blink, it floats.
function SpaceStation({ station, number, onDock }) {

  const Icon = icons[station.id];
  const [one, many] = itemWords[station.id] ?? ["item", "items"];
  const count = countItems(station);

  return (
    <button
      type="button"
      className={`station-dock station-${station.id}`}
      style={{
        "--st": station.accent,
        "--float-delay": `${-number * 1.3}s`,
      }}
      onClick={() => onDock(station.id)}
      aria-haspopup="dialog"
    >

      {/* Warp: flies the station in from deep space (Portfolio.css) */}
      <span className="station-warp" aria-hidden="true">
      <span className="station-wrap">
      <span className="station">
        <span className="station-glow" />

        {/* Truss with solar panels on each side */}
        <span className="station-truss" />
        <span className="station-panel station-panel-left" />
        <span className="station-panel station-panel-right" />

        {/* Turning habitat ring */}
        <span className="station-ring" />

        {/* Glowing core with the station's icon */}
        <span className="station-core">
          <Icon size={26} />
        </span>

        {/* Blinking docking lights */}
        <span className="station-light station-light-a" />
        <span className="station-light station-light-b" />
      </span>
      </span>

      {/* Ring of light that pulses out when it docks */}
      <span className="station-dock-pulse" />
      </span>

      <span className="station-label">
        <small>STATION 0{number}</small>
        <strong>{station.name}</strong>
        <span>{station.tagline}</span>
        <em>
          {count} {count === 1 ? one : many} · Dock to explore →
        </em>
      </span>

    </button>
  );
}

export default SpaceStation;
