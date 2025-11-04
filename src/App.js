import React, { useEffect, useState } from "react";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import SkillSection from "./components/SkillSection";
import Education from "./components/Education";
import Services from "./components/Services";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import ScrollToTopButton from "./components/ScrollToTopButton";
import SEO from "./components/SEO";
import ExperienceTimeline from "./components/ExperienceTimeline";
import ThemeToggle from "./components/ThemeToggle";

function App() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className={`min-h-screen transform transition-all duration-1000 ease-out ${
        loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      }`}
    >
      {/* Theme Toggle Button */}
      <div className="absolute top-4 right-4 z-50">
        <ThemeToggle />
      </div>

      {/* Sections */}
       <SEO />
       <Navbar />
      <Hero />
      <About />
      <SkillSection />
      <ExperienceTimeline />
       <Education />
      <Projects />
      <Services />
      <Contact />
      <ScrollToTopButton />
      <Footer />
    </div>
  );
}

export default App;
