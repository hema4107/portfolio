
import "./About.css";

function About() {
  return (
    <section className="about-section" id="about">

      <div className="about-heading">
        <span className="section-label">A LITTLE ABOUT ME</span>
        <h2>Beyond the <span>Code.</span></h2>
        <p>My journey, passion and the person behind the pixels.</p>
      </div>

      <div className="about-layout">

        <div className="about-text">
          <span className="about-greeting">HELLO THERE </span>

          <h3>
            I'm Hemamalini V.
            <br />
            <span>Building my digital journey.</span>
          </h3>

          <p>
            I'm an aspiring frontend developer who loves
            transforming creative ideas into beautiful,
            meaningful and user-friendly digital experiences.
          </p>

          <p>
            I enjoy exploring web technologies, experimenting
            with creative designs and challenging myself to
            grow through every project I build.
          </p>

          <div className="education">
            <span className="education-label">MY EDUCATION</span>

            <div>
              <h4>B.Tech Information Technology</h4>
              <p>3rd Year Undergraduate Student</p>
            </div>
          </div>
        </div>

        <div className="developer-visual">
          <div className="orbit orbit-one"></div>
          <div className="orbit orbit-two"></div>

          <div className="visual-core">
            <span>&lt;</span>
             <div className="navbar-logo">
  <img src="/public/hlogo.png" alt="Developer Logo" />
</div>
            <span>&gt;</span>
          </div>

          <div className="floating-code code-one">
            const dream = "Build";
          </div>

          <div className="floating-code code-two">
            {"{ creativity: true }"}
          </div>

          <div className="floating-dot"></div>
        </div>

      </div>

    </section>
  );
}

export default About;
