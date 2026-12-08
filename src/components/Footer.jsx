
import "./Footer.css";
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaEnvelope,
  FaPhone
} from "react-icons/fa";

function Footer() {
  const socialLinks = [
    { name: "GitHub", icon: FaGithub, url: "https://github.com/" },
    { name: "LinkedIn", icon: FaLinkedin, url: "https://www.linkedin.com/" },
    { name: "Instagram", icon: FaInstagram, url: "https://www.instagram.com/" }
  ];

  return (
    <footer className="footer">

      <div className="footer-top">
        <div className="footer-brand">
          <h2>Let's stay connected<span>.</span></h2>
          <p>Have an idea? Let's create something meaningful.</p>
        </div>

        <div className="footer-contact">
          <h3>CONTACT DETAILS</h3>

          <a href="mailto:lrv.hemamalini@gmail.com">
            <FaEnvelope /> lrv.hemamalini@gmail.com
          </a>

          <a href="tel:9944848419">
            <FaPhone /> 9944848419
          </a>
        </div>

        <div className="footer-social">
          <h3>FOLLOW ME</h3>

          <div className="footer-social-icons">
            {socialLinks.map((social) => {
              const Icon = social.icon;

              return (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.name}
                  title={social.name}
                >
                  <Icon />
                </a>
              );
            })}
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p> {new Date().getFullYear()} Hemamalini V. All rights reserved.</p>
        <span>Made with ♥ and React</span>
      </div>

    </footer>
  );
}

export default Footer;
