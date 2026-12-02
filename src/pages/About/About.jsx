import Journey from "./journey";
import { motion } from "framer-motion";
import HomeOpening from "../Home/HomeOpening";
import AboutPassions from "./AboutPassions";
import CardConstellation from "../../components/ui/CardConstellation";
import PageSun from "../../components/galaxy/PageSun";
import {
  AboutHighlights,
  AboutToolkit,
  AboutValues,
  AboutFinale,
} from "./AboutSections";
import "./About.css";
import "../Home/HomeOpening.css";
import "./AboutGrand.css";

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

      {/* The sun in the top-left corner (rises on arrival) */}
      <PageSun />

      {/* Personal Introduction */}
      <section className="about-hero">

        {/* Nebula, aurora and star dust behind the hero
            (same opening as Home) */}
        <HomeOpening />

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
              <img
                className="portrait-photo"
                src="/images/about/june-portrait.jpg"
                alt="Portrait of June"
              />
            </div>

            {/* Shadow below that shrinks as the portrait rises,
                so it looks like it's hovering in mid-air */}
            <div className="portrait-levitation-shadow" aria-hidden="true" />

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
              <div className="about-info-card has-constellation">
                <CardConstellation pattern={0} />
                <span>EDUCATION</span>
                <h4>Republic Polytechnic</h4>
                <p>School of Infocomm</p>
              </div>

              <div className="about-info-card has-constellation">
                <CardConstellation pattern={1} />
                <span>SPECIALISATION</span>
                <h4>Full Stack Development</h4>
                <p>Software & Technology</p>
              </div>

              <div className="about-info-card has-constellation">
                <CardConstellation pattern={2} />
                <span>LEADERSHIP</span>
                <h4>Teamwork & CCA</h4>
                <p>Beyond the classroom</p>
              </div>

              <div className="about-info-card has-constellation">
                <CardConstellation pattern={0} />
                <span>LOCATION</span>
                <h4>Singapore</h4>
                <p>Earth · Solar System</p>
              </div>

              {/* Clickable passions: poetry, badminton, K-pop, friends */}
              <AboutPassions />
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

      {/* Highlights: GPA, projects, RP */}
      <AboutHighlights />

      {/* Interactive Constellation Timeline */}
      <Journey />

      {/* Orbiting toolkit */}
      <AboutToolkit />

      {/* Values */}
      <AboutValues />

      {/* Call to action */}
      <AboutFinale />

    </main>
  );
}

export default About;
