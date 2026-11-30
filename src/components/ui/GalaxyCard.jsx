
import { useRef } from "react";
import "./GalaxyCard.css";

function GalaxyCard({ children, className = "", interactive = true }) {

  // Reference to the card HTML element
  const cardRef = useRef(null);

  // Create 35 decorative stars inside the card
  const particles = [];

  for (let i = 0; i < 35; i++) {
    particles.push({
      id: i,
      left: (i * 73.137) % 100,
      top: (i * 37.719) % 100,
      size: i % 5 === 0 ? 3 : 1.5,
      duration: 3 + (i % 6),
    });
  }

  // Move the card according to the mouse position
  function handlePointerMove(event) {

    // Stop the effect if interaction is disabled
    if (!interactive || event.pointerType !== "mouse") {
      return;
    }

    // Respect the user's reduced motion setting
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const card = cardRef.current;

    // Get the position and size of the card
    const rect = card.getBoundingClientRect();

    // Calculate the mouse position inside the card
    const mouseX = (event.clientX - rect.left) / rect.width;
    const mouseY = (event.clientY - rect.top) / rect.height;

    // Calculate how much the card should rotate
    const rotateX = (0.5 - mouseY) * 10;
    const rotateY = (mouseX - 0.5) * 10;

    // Update the CSS rotation variables
    card.style.setProperty("--rotate-x", rotateX + "deg");
    card.style.setProperty("--rotate-y", rotateY + "deg");

    // Move the glowing light towards the mouse
    card.style.setProperty("--mouse-x", mouseX * 100 + "%");
    card.style.setProperty("--mouse-y", mouseY * 100 + "%");
  }

  // Reset the card when the mouse leaves
  function handlePointerLeave() {
    const card = cardRef.current;

    card.style.setProperty("--rotate-x", "0deg");
    card.style.setProperty("--rotate-y", "0deg");
    card.style.setProperty("--mouse-x", "50%");
    card.style.setProperty("--mouse-y", "50%");
  }

  return (
    <div
      ref={cardRef}
      className={`galaxy-card ${interactive ? "galaxy-card-interactive" : ""} ${className}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >

      {/* Decorative animated border */}
      <div className="galaxy-card-border" aria-hidden="true" />

      {/* Decorative cosmic cloud */}
      <div className="galaxy-card-nebula" aria-hidden="true" />

      {/* Glowing light effect */}
      <div className="galaxy-card-glow" aria-hidden="true" />

      {/* Display all decorative stars */}
      <div className="galaxy-card-particles" aria-hidden="true">

        {particles.map((particle) => (
          <span
            key={particle.id}
            className="galaxy-card-particle"
            style={{
              left: particle.left + "%",
              top: particle.top + "%",
              width: particle.size + "px",
              height: particle.size + "px",
              animationDuration: particle.duration + "s",
              animationDelay: -(particle.id % 8) + "s",
            }}
          />
        ))}

      </div>

      {/* Display the content passed into the card */}
      <div className="galaxy-card-content">
        {children}
      </div>

    </div>
  );
}

export default GalaxyCard;
