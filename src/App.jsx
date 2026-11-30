
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Galaxy components
import GalaxyBackground from "./components/galaxy/GalaxyBackground";
import GalaxyScene from "./components/galaxy/GalaxyScene";

// Pages
import Loading from "./pages/Loading/Loading";
import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import Portfolio from "./pages/Portfolio/Portfolio";
import Contact from "./pages/Contact/Contact";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">

        {/* Realistic Milky Way background */}
        <GalaxyBackground />

        {/* Interactive 3D galaxy */}
        <GalaxyScene />

        {/* Website content */}
        <main className="page-content">
          <Routes>
            <Route path="/" element={<Loading />} />
            <Route path="/home" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/contact" element={<Contact />} />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

      </div>
    </BrowserRouter>
  );
}

export default App;
