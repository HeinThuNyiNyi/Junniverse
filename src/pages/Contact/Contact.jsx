import { motion } from "framer-motion";

import PageSun from "../../components/galaxy/PageSun";
import HomeOpening from "../Home/HomeOpening";
import ContactForm from "./ContactForm";

import "../Home/HomeOpening.css";
import "./Contact.css";

function Contact() {
  return (
    <div className="contact-page">

      {/* The sun in the top-left corner */}
      <PageSun />

      <section className="contact-hero">

        {/* Nebula, aurora and star dust (same opening as Home) */}
        <HomeOpening />

        <motion.div
          className="contact-heading"
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span>CONTACT</span>
          <h1>Let&apos;s <strong>Connect.</strong></h1>
          <p>
            Have an idea, opportunity or just want to say hello?
            Send a message and I&apos;ll get back to you soon.
          </p>
        </motion.div>

        {/* Planet with a turning ring and a floating "Say hello" tag */}
        <motion.div
          className="contact-planet-scene"
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="contact-planet-glow" />
          <span className="contact-orbit" />
          <span className="contact-planet" />
          <span className="contact-orbit contact-orbit-front" />
          <span className="contact-say-hello">SAY HELLO ✦</span>
        </motion.div>

      </section>

      <motion.div
        className="contact-card-wrap"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        <ContactForm />
      </motion.div>

    </div>
  );
}

export default Contact;
