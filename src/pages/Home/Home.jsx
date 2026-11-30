import Saturn from "../../components/galaxy/Saturn";
import CosmicEffects from "../../components/galaxy/CosmicEffects";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  Code2, Palette, Users, Sparkles, Mail, Briefcase as Linkedin, GitBranch as Github,
  Orbit,
  ArrowRight,
  ChevronDown,
} from "lucide-react";

import "./Home.css";
import "./HomeEffects.css";

function Home() {
  const reducedMotion = useReducedMotion();
  const skillIcons = { Development: Code2, Design: Palette, Leadership: Users, AI: Sparkles };

  // Featured skills
  const skills = [
    {
      title: "Development",
      description: "Frontend & Backend",
    },
    {
      title: "Design",
      description: "UI/UX & Prototyping",
    },
    {
      title: "Leadership",
      description: "Teamwork & CCA",
    },
    {
      title: "AI",
      description: "Artificial Intelligence",
    },
  ];

  // Featured projects
  const projects = [
    {
      number: "01",
      category: "FULL STACK",
      title: "CampusCycle",
      description: "Student marketplace",
      color: "blue",
    },
    {
      number: "02",
      category: "AI APPLICATION",
      title: "StudyBuddy Butler",
      description: "AI-powered study assistant",
      color: "purple",
    },
    {
      number: "03",
      category: "UI/UX DESIGN",
      title: "EcoThread",
      description: "Sustainable fashion website",
      color: "cyan",
    },
  ];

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
    <div className="home-page home-cinematic-entry">

      {/* =========================
          NAVIGATION BAR
      ========================= */}

      <header className="home-navbar">

        <Link to="/home" className="home-logo">
          <Orbit size={26} />
          <span>Junniverse</span>
        </Link>

        <nav className="home-nav-links">
          <Link to="/home" className="active">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/portfolio">Portfolio</Link>
          <Link to="/contact">Contact</Link>
        </nav>

      </header>

      <main className="home-main">

        {/* =========================
            HERO SECTION
        ========================= */}

        <section className="home-hero">

          <div className="home-hero-grid">

            {/* Left: Personal introduction */}

            <motion.div
              className="home-hero-content"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 1 }}
            >

              <span className="home-section-label">
                WELCOME TO JUNNIVERSE
              </span>

              <h1>Hi, I'm <span className="home-name-shine">June.</span></h1>

              <h2>
                Developer. Designer.
                <br />
                Problem Solver.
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
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.5, delay: 1 }}
            >

              <Saturn />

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

          <CosmicEffects starCount={80} />
          <span className="home-scan" aria-hidden="true" />

          <div className="about-preview-content">

            <span className="home-section-label">
              01 / ABOUT ME
            </span>

            <h2>Meet the Creator</h2>

            <p>
              I'm a Full Stack Development student who enjoys
              turning ideas into reality, combining creativity,
              technology and meaningful experiences.
            </p>

            <Link
              to="/about"
              className="home-button secondary"
            >
              Learn About Me
              <ArrowRight size={15} />
            </Link>

          </div>

          <div className="home-skills-grid">

            {skills.map((skill, index) => (

              <div
                className="home-skill-card"
                key={skill.title}
                style={{ "--item-index": index }}
              >

                <h3>{(() => { const Icon = skillIcons[skill.title]; return <Icon size={19} aria-hidden="true" />; })()}{skill.title}</h3>

                <p>{skill.description}</p>

              </div>

            ))}

          </div>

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

          <CosmicEffects starCount={110} />
          <span className="home-scan" aria-hidden="true" />

          <span className="home-section-label">
            02 / PORTFOLIO
          </span>

          <h2>A Glimpse of My Work</h2>

          <p>
            Selected projects from my digital universe.
          </p>

          <div className="home-project-grid">

            {projects.map((project, index) => (

              <Link
                to="/portfolio"
                className="home-project-card"
                key={project.title}
                style={{ "--item-index": index }}
              >

                <div
                  className={`project-thumbnail ${project.color}`}
                >

                  <span>{project.number}</span>

                  <Orbit size={55} />

                </div>

                <span className="project-category">
                  {project.category}
                </span>

                <h3>{project.title}</h3>

                <p>{project.description}</p>

              </Link>

            ))}

          </div>

          <Link
            to="/portfolio"
            className="home-button secondary"
          >
            View All Projects
            <ArrowRight size={15} />
          </Link>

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

          <CosmicEffects starCount={80} />
          <span className="home-scan" aria-hidden="true" />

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

          <div className="home-contact-links">

            <Link
              to="/contact"
              className="home-contact-item"
            >
              <div>
                <h3><Mail size={16} aria-hidden="true" /> EMAIL</h3>
                <p>Send me a message</p>
              </div>

              <ArrowRight size={16} />
            </Link>

            <Link
              to="/contact"
              className="home-contact-item"
            >
              <div>
                <h3><Linkedin size={16} aria-hidden="true" /> LINKEDIN</h3>
                <p>Connect with me</p>
              </div>

              <ArrowRight size={16} />
            </Link>

            <a
              href="https://github.com/HeinThuNyiNyi"
              target="_blank"
              rel="noopener noreferrer"
              className="home-contact-item"
            >
              <div>
                <h3><Github size={16} aria-hidden="true" /> GITHUB</h3>
                <p>Explore my repositories</p>
              </div>

              <ArrowRight size={16} />
            </a>

          </div>

        </motion.section>

      </main>

      {/* =========================
          FOOTER
      ========================= */}

      <footer className="home-footer">

        <div className="home-footer-brand">
          <h3>Junniverse</h3>

          <p>
            Exploring creativity, passion and endless possibilities.
          </p>
        </div>

        <div className="home-footer-right">

          <div className="home-footer-links">

            <Link to="/home">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/portfolio">Portfolio</Link>
            <Link to="/contact">Contact</Link>

          </div>

          <p>
            © {new Date().getFullYear()} Junniverse.
            All rights reserved.
          </p>

        </div>

      </footer>

    </div>
  );
}

export default Home;
