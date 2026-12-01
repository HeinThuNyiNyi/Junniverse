import { useEffect, useRef } from "react";

// Grand opening decorations behind the Home hero.
// Styles live in HomeOpening.css (imported last by Home.jsx
// so they win over the older Home styles).

// Floating star dust, spread evenly with a fixed pattern
// (no randomness, so it looks the same every visit)
const starDust = Array.from({ length: 22 }, (_, i) => ({
  id: i,
  left: (i * 37.3 + 7) % 100,
  top: 35 + ((i * 53.7) % 60),
  size: 1.5 + (i % 3),
  duration: 9 + (i % 5) * 2.5,
  delay: -((i * 1.7) % 12),
  gold: i % 4 === 0,
}));

// How far each layer drifts with the mouse (px)
// Far layers move less, near layers more = depth
const PARALLAX = {
  far: 14,
  mid: 26,
  near: 42,
};

function HomeOpening() {

  const farRef = useRef(null);
  const midRef = useRef(null);
  const nearRef = useRef(null);

  // Mouse parallax: layers ease towards the pointer.
  // Only moves three elements, and stops when settled.
  useEffect(() => {

    const noHover = window.matchMedia("(pointer: coarse)").matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (noHover || reducedMotion) return;

    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let frame = null;

    function apply() {

      current.x += (target.x - current.x) * 0.08;
      current.y += (target.y - current.y) * 0.08;

      const layers = [
        [farRef.current, PARALLAX.far],
        [midRef.current, PARALLAX.mid],
        [nearRef.current, PARALLAX.near],
      ];

      layers.forEach(([layer, distance]) => {
        if (!layer) return;
        layer.style.transform =
          `translate3d(${-current.x * distance}px, ${-current.y * distance}px, 0)`;
      });

      const settled =
        Math.abs(target.x - current.x) < 0.001 &&
        Math.abs(target.y - current.y) < 0.001;

      frame = settled ? null : requestAnimationFrame(apply);
    }

    function handlePointerMove(event) {

      // -1 to 1 from the centre of the screen
      target.x = (event.clientX / window.innerWidth) * 2 - 1;
      target.y = (event.clientY / window.innerHeight) * 2 - 1;

      if (frame === null) {
        frame = requestAnimationFrame(apply);
      }
    }

    window.addEventListener("pointermove", handlePointerMove);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      if (frame !== null) cancelAnimationFrame(frame);
    };

  }, []);

  return (
    <div className="home-opening" aria-hidden="true">

      {/* Far: colourful nebula clouds */}
      <div className="opening-layer" ref={farRef}>
        <div className="opening-nebula opening-nebula-violet" />
        <div className="opening-nebula opening-nebula-blue" />
        <div className="opening-nebula opening-nebula-teal" />
      </div>

      {/* Mid: aurora ribbon waving across the sky */}
      <div className="opening-layer" ref={midRef}>
        <div className="opening-aurora">
          <div className="aurora-ribbon aurora-ribbon-one" />
          <div className="aurora-ribbon aurora-ribbon-two" />
        </div>
      </div>

      {/* One beam of sunlight sweeping across on arrival */}
      <div className="opening-light-sweep" />

      {/* Near: shooting stars and floating star dust */}
      <div className="opening-layer" ref={nearRef}>

        <span className="opening-shooting-star opening-star-one" />
        <span className="opening-shooting-star opening-star-two" />
        <span className="opening-shooting-star opening-star-three" />

        <div className="opening-star-dust">
          {starDust.map((dust) => (
            <span
              key={dust.id}
              className={`star-dust ${dust.gold ? "star-dust-gold" : ""}`}
              style={{
                left: `${dust.left}%`,
                top: `${dust.top}%`,
                width: `${dust.size}px`,
                height: `${dust.size}px`,
                animationDuration: `${dust.duration}s`,
                animationDelay: `${dust.delay}s`,
              }}
            />
          ))}
        </div>

      </div>

    </div>
  );
}

export default HomeOpening;
