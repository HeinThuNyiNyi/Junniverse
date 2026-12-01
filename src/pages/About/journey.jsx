
import { useEffect, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useInView,
  useReducedMotion
} from "framer-motion";
import { milestones } from "../../data/journey";
import "./journey.css";

/* ========================================
   JOURNEY MILESTONES
======================================== */

// Milestones live in src/data/journey.js (shared with Home)

/* ========================================
   BACKGROUND STARS
======================================== */

const stars = Array.from({ length: 180 }, (_, i) => ({
  x: (i * 73.127) % 1000,
  y: (i * 39.731) % 360,
  radius: i % 13 === 0 ? 1.8 : 0.7,
  opacity: 0.15 + (i % 5) * 0.15
}));

// Twinkling stars inside the story card (fixed pattern)
const cardStars = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  left: (i * 41.7 + 9) % 100,
  top: (i * 27.3 + 13) % 100,
  delay: -((i * 0.9) % 4)
}));

/* ========================================
   CHARTING ANIMATION TIMING
   Star 1 ignites, a comet flies to star 2 leaving a light
   trail, star 2 ignites... until the constellation is complete
======================================== */

const START = 0.4; // seconds before the first star ignites
const SEGMENT = 1.1; // seconds between stars
const TRAVEL = 0.8; // seconds the comet takes between stars

const igniteAt = (index) => START + index * SEGMENT;

// When everything is charted and the stars become clickable
const READY_AT = igniteAt(milestones.length - 1) + 0.8;

// Path through every star, for the idle comet
const constellationPath =
  "M " + milestones.map((star) => `${star.x} ${star.y}`).join(" L ");

/* ========================================
   JOURNEY COMPONENT
======================================== */

function Journey() {
  const [activeIndex, setActiveIndex] = useState(0);

  const active = milestones[activeIndex];

  // Start charting once the map is half on screen
  const mapRef = useRef(null);
  const playing = useInView(mapRef, { once: true, amount: 0.5 });
  const reducedMotion = useReducedMotion();

  const [charted, setCharted] = useState(false);

  useEffect(() => {

    if (!playing || reducedMotion) return;

    const timer = setTimeout(() => setCharted(true), READY_AT * 1000);

    return () => clearTimeout(timer);

  }, [playing, reducedMotion]);

  // Reduced motion: show the finished constellation straight away
  const ready = charted || (playing && reducedMotion);

  const timing = (transition) =>
    reducedMotion ? { duration: 0 } : transition;

  return (
    <motion.section
      id="my-journey"
      className="journey-section"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 1 }}
    >

      {/* Section Heading */}

      <div className="journey-heading">
        <span>02 / MY JOURNEY</span>

        <h2>
          Every Star Has a <strong>Story.</strong>
        </h2>

        <p>
          A constellation of experiences, challenges
          and milestones that shaped who I am today.
        </p>
      </div>

      <div className="journey-universe">

        {/* Drifting nebula and shooting stars behind the map */}
        <div className="journey-sky" aria-hidden="true">
          <span className="journey-nebula journey-nebula-one" />
          <span className="journey-nebula journey-nebula-two" />
          <span className="journey-shooting-star journey-shooting-one" />
          <span className="journey-shooting-star journey-shooting-two" />
        </div>

        <div className="journey-coordinates">
          <span>JUNNIVERSE / CHRONICLES</span>
          <span>CONSTELLATION 001</span>
        </div>

        {/* Constellation Map */}

        <div className="constellation-container" ref={mapRef}>

          <svg
            viewBox="0 0 1000 360"
            className="constellation-map"
          >

            <defs>
              <radialGradient id="journey-star-glow">
                <stop
                  offset="0%"
                  stopColor="#548CFF"
                  stopOpacity="0.8"
                />
                <stop
                  offset="100%"
                  stopColor="#548CFF"
                  stopOpacity="0"
                />
              </radialGradient>
            </defs>

            {/* Background Stars */}

            <g aria-hidden="true">
              {stars.map((star, index) => (
                <circle
                  key={index}
                  cx={star.x}
                  cy={star.y}
                  r={star.radius}
                  fill="#D5E5FF"
                  opacity={star.opacity}
                  className="journey-background-star"
                  style={{
                    animationDelay: `${index % 7}s`
                  }}
                />
              ))}
            </g>

            {/* Connecting Constellation Lines */}

            {milestones.slice(1).map((star, index) => {

              const from = milestones[index];

              // Once charted: solid for visited stars, dashed ahead
              if (ready) {
                return (
                  <line
                    key={index}
                    x1={from.x}
                    y1={from.y}
                    x2={star.x}
                    y2={star.y}
                    stroke={
                      index < activeIndex
                        ? "#23D5E8"
                        : "#45618F"
                    }
                    strokeWidth="2"
                    strokeDasharray={
                      index < activeIndex ? "0" : "7 8"
                    }
                  />
                );
              }

              // While charting: a glowing light trail drawn
              // behind the comet
              const trail = {
                initial: { pathLength: 0 },
                animate: { pathLength: playing ? 1 : 0 },
                transition: timing({
                  duration: TRAVEL,
                  delay: igniteAt(index) + 0.25,
                  ease: "easeInOut"
                })
              };

              return (
                <g key={index}>
                  <motion.line
                    x1={from.x}
                    y1={from.y}
                    x2={star.x}
                    y2={star.y}
                    stroke={from.color}
                    strokeWidth="8"
                    strokeLinecap="round"
                    opacity="0.18"
                    {...trail}
                  />

                  <motion.line
                    x1={from.x}
                    y1={from.y}
                    x2={star.x}
                    y2={star.y}
                    stroke="#CDEFFF"
                    strokeWidth="2"
                    strokeLinecap="round"
                    {...trail}
                  />
                </g>
              );
            })}

            {/* Comets flying from star to star while charting */}

            {playing && !ready && milestones.slice(1).map((star, index) => {

              const from = milestones[index];

              const flight = {
                duration: TRAVEL,
                delay: igniteAt(index) + 0.25,
                ease: "easeInOut"
              };

              return (
                <motion.g
                  key={`comet-${index}`}
                  aria-hidden="true"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0, 1, 1, 0] }}
                  transition={{ ...flight, times: [0, 0.1, 0.85, 1] }}
                >
                  <motion.circle
                    r="10"
                    fill={from.color}
                    opacity="0.35"
                    initial={{ cx: from.x, cy: from.y }}
                    animate={{ cx: star.x, cy: star.y }}
                    transition={flight}
                  />

                  <motion.circle
                    r="3.5"
                    fill="#FFFFFF"
                    initial={{ cx: from.x, cy: from.y }}
                    animate={{ cx: star.x, cy: star.y }}
                    transition={flight}
                  />
                </motion.g>
              );
            })}

            {/* A small comet that keeps travelling the
                constellation once it is charted */}

            {ready && !reducedMotion && (
              <g aria-hidden="true" opacity="0">
                <circle r="9" fill="#23D5E8" opacity="0.3" />
                <circle r="3" fill="#FFFFFF" />

                <animateMotion
                  path={constellationPath}
                  dur="10s"
                  begin="1s"
                  repeatCount="indefinite"
                  keyPoints="0;1;1"
                  keyTimes="0;0.6;1"
                  calcMode="linear"
                />

                <animate
                  attributeName="opacity"
                  values="0;1;1;0;0"
                  keyTimes="0;0.04;0.55;0.6;1"
                  dur="10s"
                  begin="1s"
                  repeatCount="indefinite"
                />
              </g>
            )}

            {/* Interactive Milestone Stars */}

            {milestones.map((star, index) => (
              <g
                key={index}
                className="constellation-node"
                role="button"
                // Clickable only once the constellation is charted
                tabIndex={ready ? 0 : -1}
                aria-disabled={!ready}
                aria-label={`${star.year}: ${star.title}`}
                aria-pressed={activeIndex === index}
                onClick={() => ready && setActiveIndex(index)}
                onKeyDown={(event) => {
                  if (
                    ready &&
                    (event.key === "Enter" || event.key === " ")
                  ) {
                    event.preventDefault();
                    setActiveIndex(index);
                  }
                }}
                style={{
                  "--star-color": star.color,
                  pointerEvents: ready ? "auto" : "none"
                }}
              >

                {/* Ignition flash */}
                <motion.circle
                  cx={star.x}
                  cy={star.y}
                  fill="none"
                  stroke={star.color}
                  strokeWidth="2"
                  initial={{ r: 4, opacity: 0 }}
                  animate={
                    playing && !reducedMotion
                      ? { r: [4, 50], opacity: [0.9, 0] }
                      : { r: 4, opacity: 0 }
                  }
                  transition={{
                    duration: 1,
                    delay: igniteAt(index),
                    ease: "easeOut"
                  }}
                />

                {/* The star itself: pops in, then settles */}
                <motion.g
                  initial={{ opacity: 0, scale: 0 }}
                  animate={
                    playing
                      ? { opacity: 1, scale: reducedMotion ? 1 : [0, 1.5, 1] }
                      : { opacity: 0, scale: 0 }
                  }
                  transition={timing({
                    duration: 0.7,
                    delay: igniteAt(index),
                    ease: "easeOut"
                  })}
                  style={{
                    transformBox: "fill-box",
                    transformOrigin: "center"
                  }}
                >
                  <circle
                    cx={star.x}
                    cy={star.y}
                    r="46"
                    fill="transparent"
                  />

                  <circle
                    cx={star.x}
                    cy={star.y}
                    r={activeIndex === index ? 55 : 30}
                    fill="url(#journey-star-glow)"
                    className="constellation-halo"
                  />

                  <circle
                    cx={star.x}
                    cy={star.y}
                    r={activeIndex === index ? 24 : 16}
                    fill="none"
                    stroke={star.color}
                    strokeWidth="1"
                    className="constellation-ring"
                  />

                  <circle
                    cx={star.x}
                    cy={star.y}
                    r={activeIndex === index ? 8 : 5}
                    fill="#FFFFFF"
                    className="constellation-core"
                  />
                </motion.g>

                <motion.text
                  x={star.x}
                  y={star.y + 48}
                  textAnchor="middle"
                  fill={
                    activeIndex === index
                      ? star.color
                      : "#B8C1D1"
                  }
                  className="constellation-year"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: playing ? 1 : 0 }}
                  transition={timing({
                    duration: 0.6,
                    delay: igniteAt(index) + 0.3
                  })}
                >
                  {star.mapLabel ?? star.year}
                </motion.text>

              </g>
            ))}

          </svg>

        </div>

        <motion.p
          key={ready ? "ready" : "charting"}
          className="constellation-instruction"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          {ready
            ? "✧ SELECT A STAR TO DISCOVER ITS STORY"
            : "✧ CHARTING THE CONSTELLATION…"}
        </motion.p>

        {/* Selected Milestone Information */}

        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            className="journey-detail-card"
            style={{ "--journey-accent": active.color }}
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
          >

            <div className="journey-detail-glow" />

            {/* Tiny twinkling stars inside the card */}
            <div className="journey-detail-stars" aria-hidden="true">
              {cardStars.map((star) => (
                <span
                  key={star.id}
                  style={{
                    left: `${star.left}%`,
                    top: `${star.top}%`,
                    animationDelay: `${star.delay}s`
                  }}
                />
              ))}
            </div>

            <div className="journey-detail-content">

              <span className="journey-category">
                {active.category} / {active.year}
              </span>

              <h3>{active.title}</h3>

              <p>{active.description}</p>

              {active.tags && (
                <ul className="journey-tags">
                  {active.tags.map((tag, index) => (
                    <li key={tag} style={{ "--tag-index": index }}>
                      {tag}
                    </li>
                  ))}
                </ul>
              )}

              {/* Star X of 5, with a glowing progress bar */}
              <div className="journey-progress">
                <span>
                  STAR {activeIndex + 1} OF {milestones.length}
                </span>

                <div className="journey-progress-track">
                  <div
                    className="journey-progress-fill"
                    style={{
                      "--progress": (activeIndex + 1) / milestones.length
                    }}
                  />
                </div>
              </div>

            </div>

            <div className="journey-detail-number" aria-hidden="true">
              {String(activeIndex + 1).padStart(2, "0")}
            </div>

          </motion.div>
        </AnimatePresence>

        {/* Timeline Controls */}

        <div
          className="journey-controls"
          style={{ "--journey-accent": active.color }}
        >

          <button
            type="button"
            onClick={() => setActiveIndex(activeIndex - 1)}
            disabled={activeIndex === 0}
          >
            ← Previous
          </button>

          <div className="journey-pagination">

            {milestones.map((star, index) => (
              <button
                key={index}
                type="button"
                aria-label={`Explore ${star.title}`}
                aria-pressed={index === activeIndex}
                className={
                  index === activeIndex
                    ? "journey-dot active"
                    : "journey-dot"
                }
                onClick={() => setActiveIndex(index)}
              />
            ))}

          </div>

          <button
            type="button"
            onClick={() => setActiveIndex(activeIndex + 1)}
            disabled={activeIndex === milestones.length - 1}
          >
            Next →
          </button>

        </div>

      </div>

    </motion.section>
  );
}

export default Journey;
