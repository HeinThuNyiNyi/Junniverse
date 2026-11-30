
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./Journey.css";

/* ========================================
   JOURNEY MILESTONES
======================================== */

const milestones = [
  {
    year: "2024",
    category: "EDUCATION",
    title: "The Beginning",
    description:
      "Completed my GCE N-Level examinations, marking the beginning of a new academic journey.",
    x: 110,
    y: 250,
    color: "#75B8FF"
  },
  {
    year: "2025",
    category: "NEW CHAPTER",
    title: "Entering Polytechnic",
    description:
      "Joined Republic Polytechnic's School of Infocomm and began exploring software development, design and technology.",
    x: 280,
    y: 100,
    color: "#23D5E8"
  },
  {
    year: "2026",
    category: "ACADEMIC ACHIEVEMENT",
    title: "Academic Growth",
    description:
      "Achieved a semester GPA of 4.0 and earned a place on the Director's Roll of Honour, reflecting my dedication to continuous improvement.",
    x: 470,
    y: 220,
    color: "#A78BFA"
  },
  {
    year: "2026",
    category: "LEADERSHIP & COMMUNITY",
    title: "Beyond the Classroom",
    description:
      "Became Vice President of SOI Club while actively participating in competitions, community service and leadership opportunities.",
    x: 660,
    y: 80,
    color: "#F0B8FF"
  },
  {
    year: "NOW",
    category: "THE PRESENT",
    title: "Building My Universe",
    description:
      "Continuing my journey in full-stack development, creating meaningful digital experiences and exploring new possibilities.",
    x: 890,
    y: 190,
    color: "#23D5E8"
  }
];

/* ========================================
   BACKGROUND STARS
======================================== */

const stars = Array.from({ length: 180 }, (_, i) => ({
  x: (i * 73.127) % 1000,
  y: (i * 39.731) % 360,
  radius: i % 13 === 0 ? 1.8 : 0.7,
  opacity: 0.15 + (i % 5) * 0.15
}));

/* ========================================
   JOURNEY COMPONENT
======================================== */

function Journey() {
  const [activeIndex, setActiveIndex] = useState(0);

  const active = milestones[activeIndex];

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

        <div className="journey-coordinates">
          <span>JUNNIVERSE / CHRONICLES</span>
          <span>CONSTELLATION 001</span>
        </div>

        {/* Constellation Map */}

        <div className="constellation-container">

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

            {milestones.slice(1).map((star, index) => (
              <motion.line
                key={index}
                x1={milestones[index].x}
                y1={milestones[index].y}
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
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{
                  duration: 1.2,
                  delay: index * 0.3
                }}
              />
            ))}

            {/* Interactive Milestone Stars */}

            {milestones.map((star, index) => (
              <g
                key={index}
                className="constellation-node"
                role="button"
                tabIndex={0}
                aria-label={`${star.year}: ${star.title}`}
                aria-pressed={activeIndex === index}
                onClick={() => setActiveIndex(index)}
                onKeyDown={(event) => {
                  if (
                    event.key === "Enter" ||
                    event.key === " "
                  ) {
                    event.preventDefault();
                    setActiveIndex(index);
                  }
                }}
                style={{ "--star-color": star.color }}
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

                <text
                  x={star.x}
                  y={star.y + 48}
                  textAnchor="middle"
                  fill={
                    activeIndex === index
                      ? star.color
                      : "#B8C1D1"
                  }
                  className="constellation-year"
                >
                  {star.year}
                </text>

              </g>
            ))}

          </svg>

        </div>

        <p className="constellation-instruction">
          ✧ SELECT A STAR TO DISCOVER ITS STORY
        </p>

        {/* Selected Milestone Information */}

        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            className="journey-detail-card"
            style={{ "--journey-accent": active.color }}
            initial={{ opacity: 0, y: 15, filter: "blur(5px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35 }}
          >

            <div className="journey-detail-glow" />

            <div className="journey-detail-content">

              <span className="journey-category">
                {active.category} / {active.year}
              </span>

              <h3>{active.title}</h3>

              <p>{active.description}</p>

            </div>

            <div className="journey-detail-number">
              {String(activeIndex + 1).padStart(2, "0")}
            </div>

          </motion.div>
        </AnimatePresence>

        {/* Timeline Controls */}

        <div className="journey-controls">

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
