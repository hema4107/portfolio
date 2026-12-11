
import { useEffect, useState } from "react";
import "./Projects.css";

const projects = [
  {
    number: "01",
    server: "SERVER_01",
    title: "SkillBridge",
    category: "EdTech Platform",
    description:
      "A learning platform concept designed to connect students with learning opportunities.",
    summary:
      "SkillBridge is a Tamil and English learning platform concept focused on making educational opportunities more accessible to underserved students across Tamil Nadu.",
    highlights: [
      "Bilingual Tamil and English learning experience",
      "Mobile-first learning platform concept",
      "Designed to connect students with learning opportunities",
      "EdTech solution developed as a hackathon project",
    ],
    tech: ["React", "CSS", "JavaScript"],
    github: "https://github.com/hema4107/skillbridge",
    node: "CORE NODE",
    symbol: "✦",
  },
  {
    number: "02",
    server: "SERVER_02",
    title: "MakkalConnect",
    category: "Government Portal",
    description:
      "A frontend complaint management portal with user and admin workflows.",
    summary:
      "MakkalConnect is a government portal frontend concept that allows citizens to submit complaints and track their progress. It also provides an admin dashboard to manage complaints.",
    highlights: [
      "Citizen complaint submission interface",
      "Admin dashboard for complaint management",
      "Complaint status tracking",
      "Pending, In Progress and Resolved statuses",
      "LocalStorage-based frontend data handling",
    ],
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/hema4107/MakkalConnect.git",
    node: "DATA NODE",
    symbol: "⌂",
  },
  {
    number: "03",
    server: "SERVER_03",
    title: "Personal Portfolio",
    category: "Web Development",
    description:
      "My personal portfolio showcasing my projects and developer journey.",
    summary:
      "A personal developer portfolio designed to present my work, technical skills, projects and journey in frontend development through a modern interactive interface.",
    highlights: [
      "Responsive portfolio interface",
      "Interactive project folder explorer",
      "Dedicated About and Blogs sections",
      "Modern dark futuristic visual design",
    ],
    tech: ["React", "CSS", "JavaScript"],
    github: "",
    node: "WEB NODE",
    symbol: "</>",
  },
];

function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [cursorProject, setCursorProject] = useState(null);
  const [cursorPosition, setCursorPosition] = useState({
    x: 0,
    y: 0,
  });

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const handleMouseMove = (event, project) => {
    setCursorProject(project.title);

    setCursorPosition({
      x: event.clientX,
      y: event.clientY,
    });
  };

  return (
    <section className="projects-section" id="projects">

      <div className="projects-heading">
        <span className="section-label">MY RECENT WORK</span>
        <h2>Selected <span>Projects.</span></h2>
        <p>A collection of things I've explored, designed and built.</p>
      </div>

      <div className="server-overview">
        <div className="server-overview-left">
          <span className="server-pulse"></span>
          <span>PROJECT DIRECTORY</span>
        </div>

        <span className="server-count">
          {String(projects.length).padStart(2, "0")} FOLDERS FOUND
        </span>
      </div>

      <div className="projects-grid">

        {projects.map((project) => (
          <div
            key={project.number}
            className="project-folder"
            role="button"
            tabIndex={0}
            aria-label={`View ${project.title} project details`}
            onClick={() => {
              setSelectedProject(project);
              setCursorProject(null);
            }}
            onMouseEnter={(event) =>
              handleMouseMove(event, project)
            }
            onMouseMove={(event) =>
              handleMouseMove(event, project)
            }
            onMouseLeave={() => setCursorProject(null)}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                setSelectedProject(project);
              }
            }}
          >

            <div className="folder-shape">

              <div className="folder-back">
                <div className="folder-tab"></div>

                <div className="folder-inside">

                  <div className="folder-file-icon">
                    {project.symbol}
                  </div>

                  <span className="folder-file-name">
                    {project.title}
                  </span>

                  <span className="folder-file-category">
                    {project.category}
                  </span>

                  <p className="folder-description">
                    {project.description}
                  </p>

                  <div className="folder-tech">
                    {project.tech.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>

                  <span className="folder-open-label">
                    VIEW PROJECT DETAILS ↗
                  </span>

                </div>
              </div>

              <div className="folder-front">
                <div className="folder-front-top">
                  <span>{project.server}</span>
                  <span>↗</span>
                </div>

                <div className="folder-front-center">
                  <span className="folder-symbol">
                    {project.symbol}
                  </span>

                  <span className="folder-title">
                    {project.title}
                  </span>

                  <span className="folder-category">
                    {project.category}
                  </span>
                </div>

                <div className="folder-front-bottom">
                  <span className="server-status-dot"></span>
                  <span>{project.node}</span>
                  <span>{project.number}</span>
                </div>
              </div>

            </div>

          </div>
        ))}

      </div>

      <div className="folder-scroll-hint">
        <span>SCROLL TO EXPLORE</span>
        <span>← DRAG / SCROLL →</span>
      </div>

      {/* CURSOR PROJECT LABEL */}

      {cursorProject && (
        <div
          className="project-cursor-label"
          style={{
            left: cursorPosition.x + 18,
            top: cursorPosition.y + 18,
          }}
        >
          {cursorProject}
          <span> ↗</span>
        </div>
      )}

      {/* PROJECT DETAILS MODAL */}

      {selectedProject && (
        <div
          className="project-modal-overlay"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="project-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            onClick={(event) => event.stopPropagation()}
          >

            <button
              className="project-modal-close"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
            >
              ×
            </button>

            <span className="project-modal-label">
              {selectedProject.server} / PROJECT DETAILS
            </span>

            <h2 id="project-modal-title">
              {selectedProject.title}
              <span>.</span>
            </h2>

            <p className="project-modal-category">
              {selectedProject.category}
            </p>

            <div className="project-modal-divider"></div>

            <h3>PROJECT OVERVIEW</h3>
            <p className="project-modal-summary">
              {selectedProject.summary}
            </p>

            <h3>KEY FEATURES</h3>
            <ul className="project-modal-features">
              {selectedProject.highlights.map((feature, index) => (
                <li key={index}>{feature}</li>
              ))}
            </ul>

            <h3>TECHNOLOGIES USED</h3>
            <div className="project-modal-tech">
              {selectedProject.tech.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>

            {selectedProject.github ? (
              <a
                className="project-modal-github"
                href={selectedProject.github}
                target="_blank"
                rel="noreferrer"
              >
                VIEW ON GITHUB <span>↗</span>
              </a>
            ) : (
              <span className="project-modal-coming-soon">
                GITHUB REPOSITORY COMING SOON
              </span>
            )}

          </div>
        </div>
      )}

    </section>
  );
}

export default Projects;
