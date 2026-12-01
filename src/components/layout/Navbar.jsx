import { useEffect, useRef } from "react";
import { Link, NavLink } from "react-router-dom";
import SkyToggle from "./SkyToggle";
import "./Navbar.css";

const links = [
  { to: "/home", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/contact", label: "Contact" },
];

// Shared transparent navigation bar for every page
// (except the Welcome screen)
function Navbar() {

  const headerRef = useRef(null);

  // Share the navbar's height as --site-navbar-height, so pages
  // (like Home's sun) can extend up behind the transparent bar
  useEffect(() => {

    const header = headerRef.current;
    const root = document.documentElement;

    const observer = new ResizeObserver(() => {
      root.style.setProperty(
        "--site-navbar-height",
        `${header.offsetHeight}px`
      );
    });

    observer.observe(header);

    return () => {
      observer.disconnect();
      root.style.removeProperty("--site-navbar-height");
    };

  }, []);

  return (
    <header className="site-navbar" ref={headerRef}>

      <Link to="/home" className="site-logo">
        ✧ Junniverse
      </Link>

      <nav aria-label="Main">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) => (isActive ? "active" : undefined)}
          >
            {link.label}
          </NavLink>
        ))}

        <SkyToggle />
      </nav>

    </header>
  );
}

export default Navbar;
