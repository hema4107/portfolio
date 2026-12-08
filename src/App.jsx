
import About from "./pages/About";
import Projects from "./pages/Projects";
import Blogs from "./pages/Blogs";
import Contact from "./pages/Contact";

import { useState, useEffect, useCallback } from "react";
import { Routes, Route, useLocation, Link } from "react-router-dom";

import "./App.css";

import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import Reveal from "./components/Reveal";
import Resume from "./pages/Resume";
import SocialRail from "./components/SocialRail";
import LoadingScreen from "./components/LoadingScreen";

function App() {
  const location = useLocation();
const [activeBackground, setActiveBackground] = useState("home");
  const [theme, setTheme] = useState("dark");
  const [isLoading, setIsLoading] = useState(true);

  const handleLoadingComplete = useCallback(() => {
    setIsLoading(false);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);
  useEffect(() => {
  window.scrollTo({
    top: 0,
    left: 0,
    behavior: "auto",
  });
}, [location.pathname]);
  useEffect(() => {
  if (location.pathname === "/contact") {
    setActiveBackground("contact");
    return;
  }

  if (location.pathname !== "/") return;

  const sectionIds = ["home", "about", "projects", "blogs"];

  const sections = sectionIds
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const observer = new IntersectionObserver(
    (entries) => {
      const visibleEntries = entries
        .filter((entry) => entry.isIntersecting)
        .sort(
          (a, b) => b.intersectionRatio - a.intersectionRatio
        );

      if (visibleEntries[0]) {
        setActiveBackground(visibleEntries[0].target.id);
      }
    },
    {
      threshold: [0.15, 0.3, 0.5, 0.65],
      rootMargin: "-15% 0px -25% 0px",
    }
  );

  sections.forEach((section) => observer.observe(section));

  return () => observer.disconnect();
}, [location.pathname]);

  return (
    <div className={`app-container ${isLoading ? "is-loading" : "is-ready"}`}>

      
<div className="background-effects">

  {/* Section atmosphere layers */}
  <div className={`section-bg-layer home-bg ${activeBackground === "home" ? "active" : ""}`}></div>

<div className={`section-bg-layer about-bg ${activeBackground === "about" ? "active" : ""}`}></div>

<div className={`section-bg-layer projects-bg ${activeBackground === "projects" ? "active" : ""}`}></div>

<div className={`section-bg-layer blogs-bg ${activeBackground === "blogs" ? "active" : ""}`}></div>

<div className={`section-bg-layer contact-bg ${activeBackground === "contact" ? "active" : ""}`}></div>
<div className="ambient-particles">
  {Array.from({ length: 18 }).map((_, index) => (
    <span
      key={index}
      className="ambient-particle"
      style={{
        "--particle-index": index,
        "--particle-x": `${(index * 37) % 100}%`,
        "--particle-y": `${(index * 53) % 100}%`,
      }}
    ></span>
  ))}
</div>
  {/* Existing background effects */}
  <div className="glow glow-one"></div>
  <div className="glow glow-two"></div>
  <div className="grid-overlay"></div>

</div>

      <div className="site-content">
        <Navbar theme={theme} setTheme={setTheme} />

        <Routes>
          <Route
            path="/"
            element={
              <main>
                <section id="home" className="hero-section">

                  <div className="hero-left">
                    <span className="hero-tag">HELLO, I'M</span>
                    <h1><span>Hemamalini</span></h1>
                    <p>
                      Creative thinker. Curious learner. Future frontend expert.
                    </p>
                    <a href="#projects" className="explore-button">
                      Explore my work ↗
                    </a>
                  </div>

                  <div className="hero-center">
                    <div className="avatar-orbit">

                      <div className="portal-ring portal-ring-one"></div>
                      <div className="portal-ring portal-ring-two"></div>
                      <div className="portal-ring portal-ring-three"></div>

                      <span className="portal-particle particle-one"></span>
                      <span className="portal-particle particle-two"></span>
                      <span className="portal-particle particle-three"></span>
                      <span className="portal-particle particle-four"></span>

                      <img
  src="/src/assets/hh.png"
  alt="Hemamalini"
  className="hero-profile-image"
/>
                    </div>
<div className="portal-data">
  <span className="system-status">
    <span className="status-dot"></span>
    SYSTEM ONLINE
  </span>

  <span className="portal-coordinate coordinate-one">
    13.0827° N
  </span>

  <span className="portal-coordinate coordinate-two">
    DIGITAL ID · HM-001
  </span>

  <span className="portal-coordinate coordinate-three">
    80.2707° E
  </span>
</div>
                    <span className="orbit-label">
                      CREATIVE DEVELOPER
                    </span>
                  </div>

                  <div className="hero-right">
                    <span className="hero-tag">WHAT I DO</span>
                    <h2>Frontend <span>Developer</span></h2>
                    <p>
                      I create engaging, interactive and user-friendly
                      digital experiences through design and code.
                    </p>
                  </div>

                  <SocialRail />
                </section>

                <Reveal><About /></Reveal>
                <Reveal><Projects /></Reveal>
                <Reveal><Blogs /></Reveal>
                <Reveal><Resume /></Reveal>
                <section className="connect-section">
  <div className="connect-content">
    <span className="connect-label"></span>
     <h2>
      
      <span>HAVE AN IDEA IN MIND?.</span>
    </h2>

     <h3>Let's create something extraordinary.</h3>
   
    <p>
      Have a project, an opportunity, or just want to connect?
      Let's make something meaningful together.
    </p>

    <Link to="/contact" className="connect-button">
      Let's Connect <span>↗</span>
    </Link>
  </div>

  <div className="connect-decoration">HELLO_WORLD();</div>
</section>
              </main>
            }
          />

          <Route path="/contact" element={<Contact />} />
        </Routes>

        <Footer />
      </div>

      {isLoading && (
        <LoadingScreen onComplete={handleLoadingComplete} />
      )}
    </div>
  );
}

export default App;
/// hi test two