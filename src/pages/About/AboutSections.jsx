import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, animate, useInView } from "framer-motion";
import { Users, Trophy, Rocket, ArrowRight } from "lucide-react";

import { highlights, toolkit, values } from "../../data/about";
import CardConstellation from "../../components/ui/CardConstellation";

const reveal = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.8 },
};

/* ========================================
   HIGHLIGHTS — numbers count up in view
======================================== */

function CountUp({ value, decimals }) {

  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });

  useEffect(() => {

    if (!inView || !ref.current) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {
      ref.current.textContent = value.toFixed(decimals);
      return;
    }

    // Update the text directly (no React re-render per frame)
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.2, 0.8, 0.2, 1],
      onUpdate: (latest) => {
        if (ref.current) {
          ref.current.textContent = latest.toFixed(decimals);
        }
      },
    });

    return () => controls.stop();

  }, [inView, value, decimals]);

  return <span ref={ref}>{(0).toFixed(decimals)}</span>;
}

export function AboutHighlights() {
  return (
    <motion.section className="about-highlights" {...reveal}>

      {highlights.map((item, index) => (
        <div
          key={item.label}
          className="about-highlight has-constellation"
          style={{ "--item-index": index }}
        >
          <CardConstellation pattern={index} />

          <strong className="about-highlight-value">
            {item.text ?? (
              <CountUp value={item.value} decimals={item.decimals} />
            )}
          </strong>

          <span className="about-highlight-label">{item.label}</span>
          <span className="about-highlight-detail">{item.detail}</span>
        </div>
      ))}

    </motion.section>
  );
}

/* ========================================
   TOOLKIT — an orbiting solar system
======================================== */

// Angle (degrees) of each item, spread evenly around the ring
function orbitAngle(index, count, offset) {
  return (index / count) * 360 + offset;
}

// One ring of the orbit. Every star's position comes from
// its angle + the ring's shared --spin value (animated in CSS),
// so stars move together and their labels never rotate:
// they can't end up tilted or upside down.
function OrbitRing({ items, className, offset }) {

  // Constellation lines joining the stars (in a 100x100 box)
  const points = items
    .map((_, index) => {
      const angle = (orbitAngle(index, items.length, offset) * Math.PI) / 180;
      return `${50 + 50 * Math.cos(angle)},${50 + 50 * Math.sin(angle)}`;
    })
    .join(" ");

  return (
    <div className={`toolkit-ring ${className}`}>

      <svg
        className="toolkit-constellation"
        viewBox="0 0 100 100"
        aria-hidden="true"
      >
        <polygon className="toolkit-constellation-glow" points={points} />
        <polygon className="toolkit-constellation-line" points={points} />
      </svg>

      {items.map((item, index) => (
        <span
          key={item}
          className="toolkit-chip"
          style={{
            "--angle": `${orbitAngle(index, items.length, offset)}deg`,
            "--twinkle-delay": `${-index * 0.7}s`,
          }}
        >
          <span className="toolkit-star" aria-hidden="true" />
          <span className="toolkit-chip-label">{item}</span>
        </span>
      ))}

    </div>
  );
}

export function AboutToolkit() {
  return (
    <motion.section className="about-section about-toolkit" {...reveal}>

      <div className="about-section-heading">
        <span>03 / MY TOOLKIT</span>
        <h2>The Tools in My <strong>Orbit.</strong></h2>
        <p>
          The technologies and skills I use to turn ideas into
          real, working experiences. Hover to pause the orbit.
        </p>
      </div>

      {/* Glowing glass stage: orbit + legend */}
      <div className="toolkit-stage">

        <div className="toolkit-orbit">

          <OrbitRing
            items={toolkit.outer}
            className="toolkit-ring-outer"
            offset={-90}
          />

          <OrbitRing
            items={toolkit.inner}
            className="toolkit-ring-inner"
            offset={-30}
          />

          {/* Golden sun at the centre, with pulsing corona rings */}
          <div className="toolkit-core">
            <span className="toolkit-corona" aria-hidden="true" />
            <span className="toolkit-corona toolkit-corona-late" aria-hidden="true" />
            <span className="toolkit-core-star">✧</span>
            <small>JUNE&apos;S TOOLKIT</small>
          </div>

        </div>

        {/* Legend: hovering a card lights up its ring */}
        <div className="toolkit-legend">

          <div className="toolkit-legend-card toolkit-legend-inner has-constellation">
            <CardConstellation pattern={1} />
            <span className="toolkit-legend-label">
              <i aria-hidden="true" /> INNER ORBIT
            </span>
            <h3>Core Skills</h3>
            <ul>
              {toolkit.inner.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="toolkit-legend-card toolkit-legend-outer has-constellation">
            <CardConstellation pattern={2} />
            <span className="toolkit-legend-label">
              <i aria-hidden="true" /> OUTER ORBIT
            </span>
            <h3>Tools &amp; Explorations</h3>
            <ul>
              {toolkit.outer.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

        </div>

      </div>

    </motion.section>
  );
}

/* ========================================
   BEYOND THE CODE — values
======================================== */

const valueIcons = {
  leadership: Users,
  community: Trophy,
  growth: Rocket,
};

export function AboutValues() {
  return (
    <motion.section className="about-section about-values" {...reveal}>

      <div className="about-section-heading">
        <span>04 / BEYOND THE CODE</span>
        <h2>What Drives <strong>Me.</strong></h2>
        <p>
          The things that matter to me outside of writing code.
        </p>
      </div>

      <div className="about-values-grid">
        {values.map((item, index) => {

          const Icon = valueIcons[item.icon];

          return (
            <article
              key={item.title}
              className="about-value-card has-constellation"
              style={{ "--item-index": index }}
            >
              <CardConstellation pattern={index} />

              <span className="about-value-orb" aria-hidden="true">
                <Icon size={22} />
              </span>

              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          );
        })}
      </div>

    </motion.section>
  );
}

/* ========================================
   FINALE — call to action
======================================== */

export function AboutFinale() {
  return (
    <motion.section className="about-finale has-constellation" {...reveal}>

      <CardConstellation pattern={0} size="large" />

      <span className="about-finale-label">THE ADVENTURE CONTINUES</span>

      <h2>Ready to Explore My <strong>Universe?</strong></h2>

      <p>
        See what I&apos;ve been building, or say hello. I&apos;d love
        to hear from you.
      </p>

      <div className="about-finale-actions">
        <Link to="/portfolio" className="about-cta primary">
          View My Work
          <ArrowRight size={15} />
        </Link>

        <Link to="/contact" className="about-cta secondary">
          Get in Touch
        </Link>
      </div>

    </motion.section>
  );
}
