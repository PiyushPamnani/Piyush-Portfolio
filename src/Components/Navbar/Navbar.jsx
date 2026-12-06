"use client";

import { useState, useEffect } from "react";
import { AiOutlineHome, AiOutlineUser, AiOutlineMessage } from "react-icons/ai";
import { TbBook2 } from "react-icons/tb";
import { SiDatabricks } from "react-icons/si";
import { VscFileSymlinkDirectory } from "react-icons/vsc";
import "./navbar.css";

const Navbar = () => {
  const [activeNav, setActiveNav] = useState("#");

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.pageYOffset + 35;
      const homeSection = document.getElementById("home");
      const aboutSection = document.getElementById("about");
      const skillsSection = document.getElementById("skills");
      const experienceSection = document.getElementById("experience");
      const portfolioSection = document.getElementById("portfolio");
      const contactSection = document.getElementById("contact");

      if (
        scrollTop >= homeSection.offsetTop &&
        scrollTop < aboutSection.offsetTop
      ) {
        setActiveNav("#");
      } else if (
        scrollTop >= aboutSection.offsetTop &&
        scrollTop < skillsSection.offsetTop
      ) {
        setActiveNav("#about");
      } else if (
        scrollTop >= skillsSection.offsetTop &&
        scrollTop < experienceSection.offsetTop
      ) {
        setActiveNav("#skills");
      } else if (
        scrollTop >= experienceSection.offsetTop &&
        scrollTop < portfolioSection.offsetTop
      ) {
        setActiveNav("#experience");
      } else if (
        scrollTop >= portfolioSection.offsetTop &&
        scrollTop < contactSection.offsetTop
      ) {
        setActiveNav("#portfolio");
      } else if (scrollTop >= contactSection.offsetTop) {
        setActiveNav("#contact");
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <nav>
      <a
        href="#"
        aria-label="Home"
        onClick={() => setActiveNav("#")}
        className={activeNav === "#" ? "active" : ""}
      >
        <AiOutlineHome aria-hidden="true" />
      </a>
      <a
        href="#about"
        aria-label="About"
        onClick={() => setActiveNav("#about")}
        className={activeNav === "#about" ? "active" : ""}
      >
        <AiOutlineUser aria-hidden="true" />
      </a>
      <a
        href="#skills"
        aria-label="Skills"
        onClick={() => setActiveNav("#skills")}
        className={activeNav === "#skills" ? "active" : ""}
      >
        <SiDatabricks aria-hidden="true" />
      </a>
      <a
        href="#experience"
        aria-label="Experience"
        onClick={() => setActiveNav("#experience")}
        className={activeNav === "#experience" ? "active" : ""}
      >
        <TbBook2 aria-hidden="true" />
      </a>
      <a
        href="#portfolio"
        aria-label="Portfolio"
        onClick={() => setActiveNav("#portfolio")}
        className={activeNav === "#portfolio" ? "active" : ""}
      >
        <VscFileSymlinkDirectory aria-hidden="true" />
      </a>
      <a
        href="#contact"
        aria-label="Contact"
        onClick={() => setActiveNav("#contact")}
        className={activeNav === "#contact" ? "active" : ""}
      >
        <AiOutlineMessage aria-hidden="true" />
      </a>
    </nav>
  );
};

export default Navbar;
