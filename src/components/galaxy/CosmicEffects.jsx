
import { useMemo } from "react";
import "./CosmicEffects.css";

function CosmicEffects({ starCount = 80 }) {

  // Generate stars with different sizes and animation speeds
  const stars = useMemo(() => {

    return Array.from({ length: starCount }, (_, index) => ({

      id: index,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 0.6 + Math.random() * 2,
      duration: 2 + Math.random() * 5,
      delay: Math.random() * -8,
      color: [
        "#FFFFFF",
        "#8FB8FF",
        "#B8A0FF",
        "#23D5E8"
      ][index % 4],

    }));

  }, [starCount]);

  return (
    <div className="cosmic-effects" aria-hidden="true">

      {/* Moving galaxy texture */}
      <div className="cosmic-nebula" />

      {/* Twinkling stars */}
      <div className="cosmic-stars">

        {stars.map((star) => (

          <span
            key={star.id}
            className="cosmic-star"
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              backgroundColor: star.color,
              color: star.color,
              animationDuration: `${star.duration}s`,
              animationDelay: `${star.delay}s`,
            }}
          />

        ))}

      </div>

      {/* Shooting stars */}
      <div className="cosmic-shooting-star shooting-one" />
      <div className="cosmic-shooting-star shooting-two" />
      <div className="cosmic-shooting-star shooting-three" />

      {/* Atmospheric lighting */}
      <div className="cosmic-aurora" />

      {/* Animated border */}
      <div className="cosmic-border" />

      {/* Mouse-responsive lighting */}
      <div className="cosmic-spotlight" />

    </div>
  );
}

export default CosmicEffects;
