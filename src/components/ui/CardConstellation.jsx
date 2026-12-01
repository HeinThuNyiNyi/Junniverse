import "./CardConstellation.css";

// Small star constellations for card corners.
// Points are [x%, y%] inside the constellation box.
const PATTERNS = [
  [[8, 72], [30, 38], [55, 58], [76, 18], [94, 40]],
  [[6, 30], [28, 66], [50, 24], [72, 52], [94, 14]],
  [[10, 50], [34, 16], [54, 66], [78, 36], [92, 78]],
];

// Which stars twinkle (the rest glow steadily, to stay light)
const TWINKLING = [1, 3];

// Glowing constellation in a card's corner.
// The card sets its colour with --cc: "r, g, b".
function CardConstellation({ pattern = 0, size = "" }) {

  const points = PATTERNS[pattern % PATTERNS.length];
  const line = points.map(([x, y]) => `${x},${y}`).join(" ");

  return (
    <span className={`card-constellation ${size}`} aria-hidden="true">

      <svg viewBox="0 0 100 100" preserveAspectRatio="none">
        <polyline
          className="card-constellation-glow"
          points={line}
          pathLength="100"
        />
        <polyline
          className="card-constellation-line"
          points={line}
          pathLength="100"
        />
      </svg>

      {points.map(([x, y], index) => (
        <i
          key={index}
          className={TWINKLING.includes(index) ? "twinkle" : undefined}
          style={{
            left: `${x}%`,
            top: `${y}%`,
            "--twinkle-delay": `${-index * 0.8}s`,
          }}
        />
      ))}

    </span>
  );
}

export default CardConstellation;
