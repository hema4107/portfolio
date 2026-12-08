
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

function Navbar({ currentPath = "/" }) {
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  const location = useLocation();

  const closeMenu = () => {
    setMenuOpen(false);
  };

  // Update the active navbar section while scrolling.
  useEffect(() => {
    if (currentPath !== "/") {
      setActiveSection("");
      return;
    }

    const handleScroll = () => {
      const sections = ["home", "about", "projects", "blogs"];

      const marker = window.scrollY + window.innerHeight * 0.35;

      let current = "home";

      const sectionPositions = sections
        .map((id) => {
          const element = document.getElementById(id);

          if (!element) return null;

          return {
            id,
            top:
              element.getBoundingClientRect().top +
              window.scrollY,
          };
        })
        .filter(Boolean)
        .sort((a, b) => a.top - b.top);

      sectionPositions.forEach((section) => {
        if (marker >= section.top) {
          current = section.id;
        }
      });

      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleScroll);

    window.addEventListener("hashchange", handleScroll);

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      window.removeEventListener("hashchange", handleScroll);
    };
  }, [currentPath]);

  // Scroll to the requested section after navigating from another page.
  useEffect(() => {
    if (location.pathname !== "/" || !location.hash) {
      return;
    }

    const sectionId = location.hash.slice(1);

    const frame = requestAnimationFrame(() => {
      const section = document.getElementById(sectionId);

      if (!section) return;

      const navbar = document.querySelector(".navbar");

      const navbarHeight =
        navbar?.getBoundingClientRect().height || 0;

      const targetPosition =
        section.getBoundingClientRect().top +
        window.scrollY -
        navbarHeight -
        15;

      window.scrollTo({
        top: targetPosition,
        behavior: "auto",
      });
    });

    return () => {
      cancelAnimationFrame(frame);
    };
  }, [location.pathname, location.hash]);

  const scrollToSection = (event, id) => {
    const section = document.getElementById(id);

    // If the section is not on the current page,
    // allow React Router to navigate normally.
    if (!section) return;

    event.preventDefault();

    const navbar = document.querySelector(".navbar");

    const navbarHeight =
      navbar?.getBoundingClientRect().height || 0;

    const targetPosition =
      section.getBoundingClientRect().top +
      window.scrollY -
      navbarHeight -
      15;

    window.scrollTo({
      top: targetPosition,
      behavior: "smooth",
    });

    window.history.replaceState(null, "", `/#${id}`);

    closeMenu();
  };

  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <img
          src="/public/hlogo.png"
          alt="Developer Logo"
        />
      </div>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation menu"
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      <div className={`nav-links ${menuOpen ? "open" : ""}`}>
        <Link
          to="/#home"
          onClick={(event) => {
            scrollToSection(event, "home");
            closeMenu();
          }}
          className={activeSection === "home" ? "active" : ""}
        >
          Home
        </Link>

        <Link
          to="/#about"
          onClick={(event) => {
            scrollToSection(event, "about");
            closeMenu();
          }}
          className={activeSection === "about" ? "active" : ""}
        >
          About
        </Link>

        <Link
          to="/#projects"
          onClick={(event) => {
            scrollToSection(event, "projects");
            closeMenu();
          }}
          className={activeSection === "projects" ? "active" : ""}
        >
          Projects
        </Link>

        <Link
          to="/#blogs"
          onClick={(event) => {
            scrollToSection(event, "blogs");
            closeMenu();
          }}
          className={activeSection === "blogs" ? "active" : ""}
        >
          Blogs
        </Link>
      </div>

      <div className="nav-actions">
        <a
          href="/resume.pdf"
          download="Hemamalini_V_CV.pdf"
          className="cv-download-button"
        >
          Download CV <span>↓</span>
        </a>

        <Link
          to="/contact"
          className="contact-button"
          onClick={closeMenu}
        >
          Contact ↗
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
