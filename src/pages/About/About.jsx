import Journey from "./journey";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import "./About.css";

const reveal = {
  hidden: {
    opacity: 0,
    y: 30,
    filter: "blur(8px)"
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.8 }
  }
};

function About() {
  return (
    <main className="about-page">

      {/* Navigation Bar */}
      <header className="about-navbar">
        <Link to="/home" className="about-logo">
          ✧ Junniverse
        </Link>

        <nav>
          <Link to="/home">Home</Link>
          <Link to="/about" className="active">About</Link>
          <Link to="/portfolio">Portfolio</Link>
          <Link to="/contact">Contact</Link>
        </nav>
      </header>

      {/* Personal Introduction */}
      <section className="about-hero">

        {/* Page Heading */}
        <motion.div
          className="about-page-heading"
          initial="hidden"
          animate="visible"
          variants={reveal}
        >
          <span>01 / ABOUT ME</span>
          <h1>Meet the <strong>Creator.</strong></h1>
          <p>Discover the person behind the universe.</p>
        </motion.div>

        <div className="about-intro-grid">

          {/* Animated Portrait */}
          <motion.div
            className="about-portrait-container"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.4 }}
          >
            <div className="portrait-glow" />

            <div className="portrait-orbit orbit-one">
              <span />
            </div>

            <div className="portrait-orbit orbit-two">
              <span />
            </div>

            <div className="portrait-orbit orbit-three">
              <span />
            </div>

            <div className="about-portrait">
              {/* Temporary portrait placeholder */}
              <div className="portrait-placeholder">
                <span>J</span>
                <small>THE CREATOR</small>
              </div>
            </div>

            <div className="portrait-coordinate coordinate-top">
              ✧ JUNNIVERSE / 001
            </div>

            <div className="portrait-coordinate coordinate-bottom">
              CREATOR IDENTIFIED
            </div>
          </motion.div>

          {/* Personal Information */}
          <motion.div
            className="about-intro-content"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.2,
                  delayChildren: 0.4
                }
              }
            }}
          >
            <motion.span
              className="about-label"
              variants={reveal}
            >
              THE HUMAN BEHIND THE UNIVERSE
            </motion.span>

            <motion.h2 variants={reveal}>
              Hi, I'm <strong>June.</strong>
            </motion.h2>

            <motion.h3 variants={reveal}>
              Developer. Designer. Explorer.
            </motion.h3>

            <motion.div
              className="about-light-line"
              variants={reveal}
            />

            <motion.p variants={reveal}>
              I'm an aspiring full-stack developer with a
              passion for technology, creativity and creating
              meaningful digital experiences.
            </motion.p>

            <motion.p variants={reveal}>
              Currently pursuing my diploma at Republic
              Polytechnic, I enjoy exploring new technologies,
              designing applications and transforming ideas
              into reality.
            </motion.p>

            <motion.p variants={reveal}>
              Beyond technology, I believe in leadership,
              collaboration and continuous personal growth.
              Junniverse is a reflection of my journey,
              ambitions and the things that inspire me.
            </motion.p>

            {/* Information Cards */}
            <motion.div
              className="about-info-grid"
              variants={reveal}
            >
              <div className="about-info-card">
                <span>EDUCATION</span>
                <h4>Republic Polytechnic</h4>
                <p>School of Infocomm</p>
              </div>

              <div className="about-info-card">
                <span>SPECIALISATION</span>
                <h4>Full Stack Development</h4>
                <p>Software & Technology</p>
              </div>

              <div className="about-info-card">
                <span>LEADERSHIP</span>
                <h4>Vice President</h4>
                <p>SOI Club</p>
              </div>

              <div className="about-info-card">
                <span>LOCATION</span>
                <h4>Singapore</h4>
                <p>Earth · Solar System</p>
              </div>
            </motion.div>

            <motion.div variants={reveal}>
              <a
                href="#my-journey"
                className="about-explore-button"
              >
                Explore My Journey ↓
              </a>
            </motion.div>

          </motion.div>
        </div>
      </section>

      {/* Next Section */}
      {/* Interactive Constellation Timeline */}
      <Journey />

    </main>
  );
}

export default About;
