
import "./GalaxyBackground.css";

// Generate consistent star positions
const stars = Array.from({ length: 250 }, (_, i) => ({
  id: i,
  left: (i * 73.137) % 100,
  top: (i * 37.719) % 100,
  size: i % 15 === 0 ? 3 : i % 5 === 0 ? 2 : 1,
  duration: 3 + (i % 7),
  delay: -(i % 12),
  opacity: 0.2 + (i % 8) * 0.1,
}));

function GalaxyBackground() {
  return (
    <div className="galaxy-background" aria-hidden="true">

      {/* Deep space background */}
      <div className="galaxy-base" />

      {/* Milky Way texture layer */}
      <div className="milky-way" />

      {/* Animated nebula clouds */}
      <div className="nebula nebula-blue" />
      <div className="nebula nebula-purple" />
      <div className="nebula nebula-cyan" />

      {/* Animated stars */}
      <div className="starfield">
        {stars.map((star) => (
          <span
            key={star.id}
            className={`star ${star.size === 3 ? "bright-star" : ""}`}
            style={{
              left: `${star.left}%`,
              top: `${star.top}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              "--star-opacity": star.opacity,
              animationDuration: `${star.duration}s`,
              animationDelay: `${star.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Shooting stars */}
      <div className="shooting-star shooting-star-one" />
      <div className="shooting-star shooting-star-two" />
      <div className="shooting-star shooting-star-three" />

      {/* Cinematic dark edges */}
      <div className="galaxy-vignette" />

    </div>
  );
}

export default GalaxyBackground;
