
import { useState, useEffect } from "react";
import { motion } from "motion/react";

import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
} from "react-icons/fa";

import "./SocialRail.css";

const socialLinks = [
  {
    name: "GitHub",
    icon: FaGithub,
    url: "https://github.com/hema4107",
    external: true,
  },
  {
    name: "LinkedIn",
    icon: FaLinkedin,
    url: "https://www.linkedin.com/in/hemamalini-v-639728316",
    external: true,
  },
  {
     name: "Email",
  icon: FaEnvelope,
  url: "https://mail.google.com/mail/?view=cm&fs=1&to=lrv.hemamalini@gmail.com",
  external: true,
  },
];

const railTransition = {
  type: "tween",
  duration: 0.5,
  ease: [0.22, 1, 0.36, 1],
};

function SocialRail() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    let previousState = window.scrollY > 100;

    setIsScrolled(previousState);

    const handleScroll = () => {
      const nextState = window.scrollY > 100;

      if (nextState !== previousState) {
        previousState = nextState;
        setIsScrolled(nextState);
      }
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <motion.div
      layoutRoot
      className={`social-rail ${
        isScrolled ? "is-scrolled" : "is-home"
      }`}
    >
      {socialLinks.map((social) => {
        const Icon = social.icon;

        return (
          <motion.a
            layout
            key={social.name}
            href={social.url}
            className="social-icon"
            aria-label={social.name}
            title={
              social.name === "Email"
                ? "Send me an email"
                : social.name
            }
            target={social.external ? "_blank" : undefined}
            rel={social.external ? "noopener noreferrer" : undefined}
            transition={{
              layout: railTransition,
            }}
          >
            <Icon size={20} />
          </motion.a>
        );
      })}
    </motion.div>
  );
}

export default SocialRail;
