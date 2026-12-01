import { useState, useCallback, lazy, Suspense } from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import SkyGlow from "./components/galaxy/SkyGlow";

// Galaxy components
import GalaxyBackground from "./components/galaxy/GalaxyBackground";
import CinematicAudio from "./components/galaxy/CinematicAudio";
import { DeepSpaceArrival } from "./components/galaxy/DeepSpaceTransition";

// Lazy-loaded so three.js and each page ship in their own chunks
const GalaxyScene = lazy(() => import("./components/galaxy/GalaxyScene"));

// Pages
const Loading = lazy(() => import("./pages/Loading/Loading"));
const Home = lazy(() => import("./pages/Home/Home"));
const About = lazy(() => import("./pages/About/About"));
const Portfolio = lazy(() => import("./pages/Portfolio/Portfolio"));
const Contact = lazy(() => import("./pages/Contact/Contact"));

import "./App.css";

// Shared navbar on every page except the Welcome screen
function SiteNavbar() {

  const location = useLocation();

  if (location.pathname === "/") return null;

  return <Navbar />;
}

// Shared footer on every page except the Welcome screen
function SiteFooter() {

  const location = useLocation();

  if (location.pathname === "/") return null;

  return <Footer />;
}

// Aurora that brightens as you scroll (not on the Welcome screen)
function SiteSkyGlow() {

  const location = useLocation();

  if (location.pathname === "/") return null;

  return <SkyGlow />;
}

function App() {

  // Universal cinematic launch state
  const [launched, setLaunched] = useState(false);

  // Start cinematic launch
  const handleLaunch = useCallback(() => {
    setLaunched(true);
  }, []);

  // Complete cinematic launch
  const handleArrival = useCallback(() => {
    setLaunched(false);
  }, []);

  return (

    <BrowserRouter>

      <div className="app-container">

        {/* Realistic Milky Way background */}

        <GalaxyBackground />

        {/* Interactive 3D galaxy */}

        <Suspense fallback={null}>
          <GalaxyScene />
        </Suspense>

        {/* Light rising from below as you scroll down */}

        <SiteSkyGlow />

        {/* Universal cinematic audio */}

        <CinematicAudio launched={launched} />

        {/* Deep space Home arrival */}

        <DeepSpaceArrival />

        {/* Website content */}

        <main className="page-content">

          <SiteNavbar />

          <Suspense fallback={null}>

          <Routes>

            {/* Cinematic loading page */}

            <Route
              path="/"
              element={
                <Loading
                  onLaunch={handleLaunch}
                  onArrival={handleArrival}
                />
              }
            />

            {/* Home page */}

            <Route
              path="/home"
              element={<Home />}
            />

            {/* About page */}

            <Route
              path="/about"
              element={<About />}
            />

            {/* Portfolio page */}

            <Route
              path="/portfolio"
              element={<Portfolio />}
            />

            {/* Contact page */}

            <Route
              path="/contact"
              element={<Contact />}
            />

            {/* Redirect invalid URLs */}

            <Route
              path="*"
              element={<Navigate to="/" replace />}
            />

          </Routes>

          </Suspense>

          <SiteFooter />

        </main>

      </div>

    </BrowserRouter>

  );
}

export default App;