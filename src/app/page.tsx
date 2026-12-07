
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
  return (
    <>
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
    </>
  );
}
