import { Link } from "react-router-dom";
import { Mail, Briefcase as Linkedin, GitBranch as Github } from "lucide-react";
import "./Footer.css";

// Shared footer for every page (except the Welcome screen)
function Footer() {
  return (
    <footer className="site-footer">

      {/* Glowing planet horizon rising behind the footer */}
      <div className="site-footer-horizon" aria-hidden="true">
        <div className="horizon-atmosphere" />
        <div className="horizon-planet" />
      </div>

      <div className="site-footer-brand">
        <h3>Junniverse</h3>

        <p>
          Exploring creativity, passion and endless possibilities.
        </p>
      </div>

      {/* Social links */}

      <div className="site-footer-social">

        <Link to="/contact" className="footer-social-link">
          <Mail size={16} aria-hidden="true" />
          <span>Email</span>
        </Link>

        <Link to="/contact" className="footer-social-link">
          <Linkedin size={16} aria-hidden="true" />
          <span>LinkedIn</span>
        </Link>

        <a
          href="https://github.com/HeinThuNyiNyi"
          target="_blank"
          rel="noopener noreferrer"
          className="footer-social-link"
        >
          <Github size={16} aria-hidden="true" />
          <span>GitHub</span>
        </a>

      </div>

      <div className="site-footer-right">

        <nav className="site-footer-links" aria-label="Footer">
          <Link to="/home">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/portfolio">Portfolio</Link>
          <Link to="/contact">Contact</Link>
        </nav>

        <p>
          © {new Date().getFullYear()} Junniverse.
          All rights reserved.
        </p>

      </div>

    </footer>
  );
}

export default Footer;
