import Saturn from "../../components/galaxy/Saturn";
import CosmicEffects from "../../components/galaxy/CosmicEffects";
import HomeOpening from "./HomeOpening";
import { AboutPreview, PortfolioPreview } from "./HomePreviews";
import { Link, useLocation } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import CINEMATIC from "../../config/cinematicConfig";
import {
  ArrowRight,
  ChevronDown,
} from "lucide-react";

import "./Home.css";
import "./HomeEffects.css";
import "./CelestialHome.css";
import "./HomeOpening.css";
import "./HomeCards.css";

function Home() {
  const reducedMotion = useReducedMotion();
  const location = useLocation();

  // After the spaceship journey, wait for the darkness
  // to start lifting before revealing the hero
  const arrivalDelay = location.state?.celestialArrival
    ? (CINEMATIC.timing.arrivalHold + CINEMATIC.timing.homeReveal * 0.3) / 1000
    : 0;

  // Scroll to the About preview
  function exploreUniverse() {
    document
      .getElementById("about-preview")
      ?.scrollIntoView({ behavior: "smooth" });
  }

  // Track mouse position inside each galaxy card
  function handleCosmicMouseMove(event) {
    if (reducedMotion || window.matchMedia("(pointer: coarse)").matches) return;
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mouse-x", `${event.clientX - rect.left}px`);
    card.style.setProperty("--mouse-y", `${event.clientY - rect.top}px`);
    card.style.setProperty("--tilt-x", `${(0.5 - (event.clientY - rect.top) / rect.height) * 3}deg`);
    card.style.setProperty("--tilt-y", `${((event.clientX - rect.left) / rect.width - 0.5) * 3}deg`);
  }

  function resetCosmicTilt(event) {
    event.currentTarget.style.setProperty("--tilt-x", "0deg");
    event.currentTarget.style.setProperty("--tilt-y", "0deg");
  }

  // Animation for preview sections
  const revealAnimation = {
    initial: reducedMotion ? false : { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: { duration: 0.8 },
  };

  return (
    <div
      className="home-page"
      style={{ "--opening-delay": `${arrivalDelay}s` }}
    >

      <main className="home-main">

        {/* =========================
            HERO SECTION
        ========================= */}

        <section className="home-hero">

          {/* Grand opening: nebula, light sweep, shooting stars */}

          <HomeOpening />

          <div className="home-hero-grid">

            {/* Left: Personal introduction */}

            <motion.div
              className="home-hero-content"
              initial={reducedMotion ? false : { opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.1 + arrivalDelay }}
            >

              <span className="home-section-label">
                WELCOME TO JUNNIVERSE
              </span>

              <h1>Hi, I'm <span className="home-name-shine">June.</span></h1>

              <h2>
                <span className="home-role-highlight">Full Stack Developer</span>
              </h2>

              <p>
                A place full of wonders and creativity,
                where passion grows stronger every day.
              </p>

              <div className="home-hero-actions">

                <button
                  className="home-button primary"
                  onClick={exploreUniverse}
                  type="button"
                >
                  Explore My Universe
                </button>

                <Link
                  to="/portfolio"
                  className="home-button secondary"
                >
                  View My Work
                </Link>

              </div>

            </motion.div>

            {/* Right: Interactive 3D Saturn */}

            <motion.div
              className="home-planet-container"
              initial={reducedMotion ? false : { opacity: 0, scale: arrivalDelay ? 0.8 : 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={
                arrivalDelay
                  ? { duration: 1.4, delay: arrivalDelay + 0.2, ease: [0.16, 1, 0.3, 1] }
                  : { duration: 0.8, delay: 0.1 }
              }
            >

              <Saturn entranceDelay={arrivalDelay + 0.1} />

            </motion.div>

          </div>

          {/* Scroll indicator */}

          <button
            className="home-scroll-button"
            onClick={exploreUniverse}
            type="button"
          >
            <span>SCROLL TO EXPLORE</span>
            <ChevronDown size={20} />
          </button>

        </section>

        {/* =========================
            ABOUT PREVIEW
        ========================= */}

        <motion.section
          className="home-preview home-about-preview"
          id="about-preview"
          onMouseMove={handleCosmicMouseMove}
          onMouseLeave={resetCosmicTilt}
          {...revealAnimation}
        >

          {/* 20 twinkling stars per card: 80 made scrolling lag */}
          <CosmicEffects starCount={20} />
          <span className="home-scan" aria-hidden="true" />
          <span className="card-watermark" aria-hidden="true">01</span>

          {/* Mini About page: portrait, highlights, passions, journey */}
          <AboutPreview />

        </motion.section>

        {/* =========================
            PORTFOLIO PREVIEW
        ========================= */}

        <motion.section
          className="home-preview home-portfolio-preview"
          onMouseMove={handleCosmicMouseMove}
          onMouseLeave={resetCosmicTilt}
          {...revealAnimation}
        >

          <CosmicEffects starCount={20} />
          <span className="home-scan" aria-hidden="true" />
          <span className="card-watermark" aria-hidden="true">02</span>

          {/* Mini Portfolio page: station counts + featured projects */}
          <PortfolioPreview />

        </motion.section>

        {/* =========================
            CONTACT PREVIEW
        ========================= */}

        <motion.section
          className="home-preview home-contact-preview"
          onMouseMove={handleCosmicMouseMove}
          onMouseLeave={resetCosmicTilt}
          {...revealAnimation}
        >

          <CosmicEffects starCount={20} />
          <span className="home-scan" aria-hidden="true" />
          <span className="card-watermark" aria-hidden="true">03</span>

          <div className="contact-preview-content">

            <span className="home-section-label">
              03 / CONTACT
            </span>

            <h2>Let's Connect</h2>

            <p>
              Have a project, opportunity or just want to say
              hello? I'd love to hear from you.
            </p>

            <Link
              to="/contact"
              className="home-button primary"
            >
              Get in Touch
              <ArrowRight size={15} />
            </Link>

          </div>

        </motion.section>

      </main>

      {/* Footer is shared: components/layout/Footer.jsx */}

    </div>
  );
}

export default Home;
