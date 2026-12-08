
import "./Contact.css";
import { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    console.log("Contact Form Data:", formData);

    alert("Your message details have been collected!");

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <section className="contact-section contact-page-enter" id="contact">
      <div className="contact-heading">
        <span className="section-label">LET'S CONNECT</span>

        <h1>
          Have a project in <span>mind?</span>
        </h1>

        <p>
          Have an idea, opportunity or just want to say hello?
          Let's create something meaningful together.
        </p>
      </div>

      <div className="contact-layout">
        <div className="contact-info">
          <span className="contact-status">
            <span className="status-dot"></span>
            OPEN TO OPPORTUNITIES
          </span>

          <h2>
            Let's start a
            <br />
            <span>conversation.</span>
          </h2>

          <p className="contact-intro">
            I'm interested in creative collaborations,
            frontend development opportunities and
            connecting with people who love building
            meaningful digital experiences.
          </p>

          <div className="contact-detail">
            <span>EMAIL</span>
            <a href="mailto:YOUR_EMAIL@example.com">
              YOUR_EMAIL@example.com ↗
            </a>
          </div>

          <div className="contact-detail">
            <span>LOCATION</span>
            <p>India</p>
          </div>

          <div className="contact-detail">
            <span>EDUCATION</span>
            <p>B.Tech – Information Technology</p>
            <small>3rd Year Undergraduate Student</small>
          </div>

          <div className="contact-decoration">
            <span>&lt;</span>
            <strong>LET'S BUILD</strong>
            <span>/&gt;</span>
          </div>
        </div>

        <form
          className="contact-form"
          onSubmit={handleSubmit}
        >
          <div className="form-heading">
            <span>01 / SAY HELLO</span>
            <h3>Send me a message.</h3>
            <p>Fill in the details below to get in touch.</p>
          </div>

          <label htmlFor="contact-name">Your Name</label>
          <input
            id="contact-name"
            type="text"
            name="name"
            placeholder="Enter your name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <label htmlFor="contact-email">Your Email</label>
          <input
            id="contact-email"
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label htmlFor="contact-subject">Subject</label>
          <input
            id="contact-subject"
            type="text"
            name="subject"
            placeholder="What is this about?"
            value={formData.subject}
            onChange={handleChange}
            required
          />

          <label htmlFor="contact-message">Your Message</label>
          <textarea
            id="contact-message"
            name="message"
            placeholder="Tell me about your idea..."
            rows="5"
            value={formData.message}
            onChange={handleChange}
            required
          />

          <button type="submit">
            Send Message <span>↗</span>
          </button>

          <p className="form-note">
            Let's turn your ideas into something meaningful.
          </p>
        </form>
      </div>
    </section>
  );
}

export default Contact;
