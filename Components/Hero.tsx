
"use client";

import { motion } from "framer-motion";
import type { CSSProperties } from "react";

import {
  FaGithub,
  FaLinkedinIn,
  FaArrowRight,
  FaDownload,
} from "react-icons/fa";

import {
  SiReact,
  SiNextdotjs,
  SiJavascript,
  SiTypescript,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
} from "react-icons/si";

const technologies = [
  { name: "React.js", icon: SiReact, color: "#61DAFB" },
  { name: "Next.js", icon: SiNextdotjs, color: "#FFFFFF" },
  { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
  { name: "Node.js", icon: SiNodedotjs, color: "#68A063" },
  { name: "Express.js", icon: SiExpress, color: "#FFFFFF" },
  { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
];

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero-inner">

        {/* LEFT SIDE - ORIGINAL INTRODUCTION */}

        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="hero-heading">
  <p className="hero-greeting">Hi, I'm</p>

  <h1 className="hero-name">
    Aneej R Suku
  </h1>

  <h2 className="hero-position">
    Frontend Developer
  </h2>
</div>

<p className="hero-description">
  I'm a Frontend Developer specializing in React.js and Next.js,
  passionate about building modern, scalable and responsive web
  applications with clean UI, reusable components and
  performance-focused development.
</p>

          {/* EXPERIENCE SUMMARY */}

          <div className="hero-summary">

            <div className="summary-item">
              <strong>5+</strong>
              <div>
                <span>Years Experience</span>
                <small>Professional Experience</small>
              </div>
            </div>

            <div className="summary-line"></div>

            <div className="summary-item">
              <strong>1.5+</strong>
              <div>
                <span>Years</span>
                <small>Frontend Development</small>
              </div>
            </div>

            {/* <div className="summary-line"></div>

            <div className="summary-item">
              <strong>4+</strong>
              <div>
                <span>Years</span>
                <small>Operations</small>
              </div>
            </div> */}

          </div>

          {/* ACTION BUTTONS */}

          <div className="hero-actions">

            <a href="#projects" className="primary-button">
              View My Projects
              <FaArrowRight />
            </a>

            <a
              href="/Aneej_R_Suku_Developer_Resume.pdf"
              download
              className="secondary-button"
            >
              Download Resume
              <FaDownload />
            </a>

          </div>

          {/* SOCIAL LINKS */}

          <div className="hero-socials">

            <a
              href="https://github.com/aneejrs/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/aneej-r-suku-ba6959217/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedinIn />
            </a>

          </div>

          {/* TECHNOLOGY TAGS */}

          <div className="hero-tech">
            <span>React.js</span>
            <span>Next.js</span>
            <span>TypeScript</span>
            <span>JavaScript</span>
            <span>Node.js</span>
            <span>Express.js</span>
            <span>MongoDB</span>
          </div>

        </motion.div>

        {/* RIGHT SIDE - ORBITING TECHNOLOGY LOGOS */}

        <motion.div
          className="hero-orbit-area"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
        >

          {/* Ambient glow */}

          <div className="hero-orbit-glow"></div>

          {/* Circular rings */}

          <div className="hero-orbit-ring hero-orbit-ring-outer"></div>

          <div className="hero-orbit-ring hero-orbit-ring-inner"></div>

          {/* Rotating orbit */}

          <div className="hero-orbit-track">

            {technologies.map((tech, index) => {
              const Icon = tech.icon;

              return (
                <div
                  key={tech.name}
                  className="hero-orbit-item"
                  style={
                    {
                      "--angle": `${index * (360 / technologies.length)}deg`,
                    } as CSSProperties
                  }
                  title={tech.name}
                >
                  <div className="hero-orbit-logo">
                    <Icon style={{ color: tech.color }} />
                  </div>
                </div>
              );
            })}

          </div>

          {/* Center light */}

          <div className="hero-orbit-center">
            <span className="hero-orbit-center-glow"></span>
          </div>

          {/* Floating particles */}

          <span className="orbit-particle orbit-particle-one"></span>
          <span className="orbit-particle orbit-particle-two"></span>
          <span className="orbit-particle orbit-particle-three"></span>

        </motion.div>

      </div>
    </section>
  );
}


