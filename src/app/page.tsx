
"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";

import Intro from "../../Components/Intro";
import Navbar from "../../Components/Navbar";
import Hero from "../../Components/Hero";
import About from "../../Components/About";
import Skills from "../../Components/Skill";
import Certifications from "../../Components/Certifications";
import Experience from "../../Components/Experience";
import Projects from "../../Components/Project";
import Contact from "../../Components/Contact";
import Footer from "../../Components/Footer";
import ParticlesBackground from "../../Components/ParticlesBackground";

export default function Home() {
  const [showIntro, setShowIntro] = useState(true);

  return (
    <>
      <AnimatePresence mode="wait">
        {showIntro ? (
          <Intro
            key="intro"
            onComplete={() => setShowIntro(false)}
          />
        ) : (
          <div key="portfolio">
            <ParticlesBackground />

            <Navbar />

            <main className="site-content">
              <Hero />
              <About />
              <Skills />
              <Certifications />
              <Experience />
              <Projects />
              <Contact />
              <Footer />
            </main>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

