import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import { highlights, passions } from "../../data/about";
import { milestones } from "../../data/journey";
import { stations, countItems } from "../../data/portfolio";

// Projects shown on Home (by id from data/portfolio.js)
const FEATURED_PROJECTS = ["ideatecomm", "robotx", "calm-clicks"];

/* ========================================
   01 / ABOUT ME: a mini version of the About page
======================================== */

export function AboutPreview() {

  const stats = highlights.filter((item) => item.showOnHome);

  return (
    <>
      <div className="about-preview-content">

        <span className="home-section-label">01 / ABOUT ME</span>

        <h2>Meet the Creator</h2>

        <div className="home-creator">
          <img
            className="home-creator-photo"
            src="/images/about/june-portrait.jpg"
            alt="Portrait of June"
            loading="lazy"
          />
          <p>
            I&apos;m June, a Full Stack Development student at Republic
            Polytechnic&apos;s School of Infocomm, turning ideas into
            meaningful digital experiences.
          </p>
        </div>

        <ul className="home-creator-stats">
          {stats.map((item) => (
            <li key={item.label}>
              <strong>{item.text ?? item.value.toFixed(item.decimals)}</strong>
              <span>
                {item.label}
                <small>{item.detail}</small>
              </span>
            </li>
          ))}
        </ul>

        <div className="home-creator-passions">
          <span>Beyond code</span>
          {passions.map((passion) => (
            <em key={passion.id} style={{ "--accent-rgb": passion.accent }}>
              {passion.title}
            </em>
          ))}
        </div>

        <Link to="/about" className="home-button secondary">
          Learn About Me
          <ArrowRight size={15} />
        </Link>

      </div>

      {/* Compact journey timeline */}
      <div className="home-journey-mini">
        <span className="home-journey-label">MY JOURNEY</span>

        <ol>
          {milestones.map((milestone, index) => (
            <li
              key={milestone.title}
              style={{ "--star-color": milestone.color, "--item-index": index }}
            >
              <span className="home-journey-year">
                {milestone.mapLabel ?? milestone.year}
              </span>
              <span className="home-journey-title">{milestone.title}</span>
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}

/* ========================================
   02 / PORTFOLIO: a mini version of the Portfolio page
======================================== */

// Card picture of a project: its cover, else its first picture
// (plain path or { src, fit })
function firstImage(item) {
  const entry = item.cover ?? item.images?.[0];
  if (!entry) return null;
  return typeof entry === "string" ? { src: entry } : entry;
}

export function PortfolioPreview() {

  const allProjects = stations[0].groups.flatMap((group) => group.items);

  const featured = FEATURED_PROJECTS
    .map((id) => allProjects.find((item) => item.id === id))
    .filter(Boolean);

  return (
    <>
      <span className="home-section-label">02 / PORTFOLIO</span>

      <h2>A Glimpse of My Work</h2>

      <p>
        A snapshot of my portfolio: competitions, coursework,
        community and leadership.
      </p>

      {/* The four stations with live counts */}
      <div className="home-station-stats">
        {stations.map((station) => (
          <Link
            key={station.id}
            to="/portfolio"
            className="home-station-stat"
            style={{ "--st": station.accent }}
          >
            <strong>{countItems(station)}</strong>
            <span>{station.short}</span>
          </Link>
        ))}
      </div>

      <div className="home-project-grid">
        {featured.map((project, index) => {

          const image = firstImage(project);

          return (
            <Link
              to="/portfolio"
              className="home-project-card"
              key={project.id}
              style={{ "--item-index": index }}
            >
              <div className="project-thumbnail is-photo">
                {image && (
                  <img
                    src={image.src}
                    alt={project.title}
                    loading="lazy"
                    className={image.fit === "contain" ? "is-contained" : undefined}
                  />
                )}

                <span className="project-explore" aria-hidden="true">
                  Explore →
                </span>
              </div>

              <span className="project-category">
                {[project.category?.split(" · ")[0], project.year].filter(Boolean).join(" · ")}
              </span>

              <h3>{project.title}</h3>

              <p>{project.summary}</p>
            </Link>
          );
        })}
      </div>

      <Link to="/portfolio" className="home-button secondary">
        View All Projects
        <ArrowRight size={15} />
      </Link>
    </>
  );
}
