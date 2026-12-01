import { useState } from "react";
import { motion } from "framer-motion";

import PageSun from "../../components/galaxy/PageSun";
import HomeOpening from "../Home/HomeOpening";
import SpaceStation from "./SpaceStation";
import StationDialog from "./StationDialog";
import { stations } from "../../data/portfolio";

import "../Home/HomeOpening.css";
import "./Portfolio.css";

function Portfolio() {

  // Which station is docked (open), if any
  const [dockedId, setDockedId] = useState(null);

  const docked = stations.find((station) => station.id === dockedId) ?? null;

  return (
    <div className="portfolio-page">

      {/* The sun in the top-left corner */}
      <PageSun />

      <section className="portfolio-hero">

        {/* Nebula, aurora and star dust (same opening as Home) */}
        <HomeOpening />

        <motion.div
          className="portfolio-heading"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span>PORTFOLIO</span>
          <h1>My <strong>Experiences.</strong></h1>
          <p>
            A showcase of my projects, CCAs, volunteering and
            leadership journey. Choose a space station to dock
            and explore.
          </p>
        </motion.div>

      </section>

      {/* Four space stations */}
      <section className="station-field" aria-label="Portfolio stations">

        {stations.map((station, index) => (
          <motion.div
            key={station.id}
            className="station-slot"
            initial={{ opacity: 0, y: 40, scale: 0.92 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: index * 0.15 }}
          >
            <SpaceStation
              station={station}
              number={index + 1}
              onDock={setDockedId}
            />
          </motion.div>
        ))}

      </section>

      <StationDialog
        station={docked}
        onClose={() => setDockedId(null)}
      />

    </div>
  );
}

export default Portfolio;
