
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "projects", "blogs"];

      // Position where the active section is detected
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
  }, []);
  const scrollToSection = (event, id) => {
  const section = document.getElementById(id);

  // If the section is not on the current page,
  // allow normal navigation.
  if (!section) return;

  event.preventDefault();

  const navbar = document.querySelector(".navbar");
  const navbarHeight = navbar?.getBoundingClientRect().height || 0;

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

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="navbar">

     <div className="navbar-logo">
  <img src="/public/hlogo.png" alt="Developer Logo" />
</div>
      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation menu"
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      <div className={`nav-links ${menuOpen ? "open" : ""}`}>

        <a
          href="/#home"
          onClick={(event) => scrollToSection(event, "home")}
          className={activeSection === "home" ? "active" : ""}
        >
          Home
        </a>

        <a
          href="/#about"
          onClick={(event) => scrollToSection(event, "about")}
          className={activeSection === "about" ? "active" : ""}
        >
          About
        </a>

        <a
          href="/#projects"
          onClick={(event) => scrollToSection(event, "projects")}
          className={activeSection === "projects" ? "active" : ""}
        >
          Projects
        </a>

        <a
          href="/#blogs"
          onClick={(event) => scrollToSection(event, "blogs")}
          className={activeSection === "blogs" ? "active" : ""}
        >
          Blogs
        </a>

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
