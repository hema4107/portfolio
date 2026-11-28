import { useState, useEffect } from "react";
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaEnvelope
} from "react-icons/fa";

import "./SocialRail.css";

function SocialRail() {
    const [isScrolled, setIsScrolled] = useState(false);

useEffect(() => {
  const handleScroll = () => {
    setIsScrolled(window.scrollY > 100);
  };

  window.addEventListener("scroll", handleScroll);

  return () => {
    window.removeEventListener("scroll", handleScroll);
  };
}, []);
  const socialLinks = [
    {
      name: "GitHub",
      icon: FaGithub,
      url: "https://github.com/"
    },
    {
      name: "LinkedIn",
      icon: FaLinkedin,
      url: "https://www.linkedin.com/"
    },
    {
      name: "Instagram",
      icon: FaInstagram,
      url: "https://www.instagram.com/"
    },
    {
      name: "Email",
      icon: FaEnvelope,
      url: "mailto:YOUR_EMAIL@example.com"
    }
  ];

  return (
     <div className={`social-rail ${isScrolled ? "is-scrolled" : "is-home"}`}>
      {socialLinks.map((social) => {
        const Icon = social.icon;

        return (
          <a
            key={social.name}
            href={social.url}
            className="social-icon"
            aria-label={social.name}
            target="_blank"
            rel="noreferrer"
          >
            <Icon size={20} />
          </a>
        );
      })}
    </div>
  );
}

export default SocialRail;
