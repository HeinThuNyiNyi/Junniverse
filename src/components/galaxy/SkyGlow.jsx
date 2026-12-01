import "./SkyGlow.css";

// Aurora glow rising from the bottom of the screen.
// It gets brighter the further down the page you scroll
// (driven by the browser from the scroll position, no JS).
function SkyGlow() {
  return <div className="sky-glow" aria-hidden="true" />;
}

export default SkyGlow;
