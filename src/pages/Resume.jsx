
import { useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";

import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();

function Resume() {
  const [numPages, setNumPages] = useState(null);
  const [zoom, setZoom] = useState(100);
  const [pdfError, setPdfError] = useState(false);

  return (
    <section id="resume" className="resume-section">

      <div className="resume-heading">
        <span className="resume-label">MY PROFILE</span>
        <h2>My <span>Resume</span></h2>
        <p>A closer look at my skills, experience and journey.</p>
      </div>

      <div className="resume-container">

        {/* LEFT SIDE - RESUME DETAILS */}
        <div className="resume-details">

          <span className="resume-tag">CAREER PROFILE</span>

          <h3>Hemamalini V</h3>

          <h4>Frontend Developer</h4>

          <p className="resume-description">
            A creative and curious developer passionate about building
            engaging, responsive and user-friendly digital experiences.
            I enjoy exploring new technologies and turning ideas into
            functional web interfaces.
          </p>

          <div className="resume-info-block">
            <h5>AREAS OF INTEREST</h5>
            <p>Frontend Development · UI Design · Web Development</p>
          </div>

          <div className="resume-info-block">
            <h5>TECHNICAL SKILLS</h5>

            <div className="resume-skills">
              <span>HTML</span>
              <span>CSS</span>
              <span>JavaScript</span>
              <span>React</span>
            </div>
          </div>

          <div className="resume-actions">

            <a
              href="/resume.pdf"
              download="Hemamalini_V_CV.pdf"
              className="resume-download-button"
            >
              Download Resume ↓
            </a>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="resume-view-button"
            >
              View Full Resume ↗
            </a>

          </div>
        </div>

        {/* RIGHT SIDE - PDF PREVIEW */}
        <div className="resume-preview">

          <div className="resume-preview-header">
            <span>DOCUMENT PREVIEW</span>

            <div className="resume-zoom-controls">

  <button
    type="button"
    onClick={() => setZoom((prev) => Math.max(50, prev - 10))}
    disabled={zoom <= 50}
    aria-label="Zoom out"
  >
    −
  </button>

  <button
    type="button"
    className="zoom-percentage"
    onClick={() => setZoom(100)}
    title="Reset zoom"
  >
    {zoom}%
  </button>

  <button
    type="button"
    onClick={() => setZoom((prev) => Math.min(150, prev + 10))}
    disabled={zoom >= 150}
    aria-label="Zoom in"
  >
    +
  </button>

</div>

            <span className="resume-pdf-status">PDF</span>
          </div>

          <div className="resume-pdf-container">

            {pdfError ? (
              <p style={{ color: "#222", padding: "20px" }}>
                Unable to load resume.pdf. Please check your PDF file.
              </p>
            ) : (
              <Document
                file="/resume.pdf"
                onLoadSuccess={({ numPages }) => {
                  setNumPages(numPages);
                  setPdfError(false);
                }}
                onLoadError={(error) => {
                  console.error("PDF loading error:", error);
                  setPdfError(true);
                }}
                loading={<p style={{ color: "#222" }}>Loading resume...</p>}
              >
                {Array.from(
                  new Array(numPages || 0),
                  (_, index) => (
                    <Page
                      key={`page_${index + 1}`}
                      pageNumber={index + 1}
                      width={450 * (zoom / 100)}
                    />
                  )
                )}
              </Document>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}

export default Resume;
