import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import HowIHelp from "./components/HowIHelp";
import HowItWorks from "./components/HowItWorks";
import Professional from "./components/Professional";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import FinalCTA from "./components/FinalCTA";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";

export default function App() {
  const [activeSection, setActiveSection] = useState("inicio");

  // Smooth scroll handler
  const handleNavigate = (sectionId: string) => {
    const targetElement = document.getElementById(sectionId);
    if (targetElement) {
      // Calculate offset for the sticky header
      const headerOffset = 80;
      const elementPosition = targetElement.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
      setActiveSection(sectionId);
    }
  };

  // Monitor scrolling to auto-set active section
  useEffect(() => {
    const sections = ["inicio", "sobre", "faq", "contato"];
    
    const handleScrollObserver = () => {
      const scrollPosition = window.scrollY + 120; // safe threshold for header offset

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;

          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScrollObserver);
    return () => window.removeEventListener("scroll", handleScrollObserver);
  }, []);

  return (
    <div className="min-h-screen flex flex-col relative bg-white selection:bg-brand-pink/20 selection:text-brand-pink-hover" id="app-root">
      
      {/* Sticky, Glass-morphic Responsive Navigation Header */}
      <Header onNavigate={handleNavigate} activeSection={activeSection} />

      {/* Main Single-View Section Stack */}
      <main className="flex-1">
        {/* Section 1: Hero Folder */}
        <Hero 
          onExplore={() => handleNavigate("sobre")} 
          onContact={() => handleNavigate("contato")} 
        />

        {/* Section 2: Narrative Section - About */}
        <About onContact={() => handleNavigate("contato")} />

        {/* New Section: How I Help */}
        <HowIHelp />

        {/* New Section: How It Works */}
        <HowItWorks />

        {/* New Section: Professional Biography */}
        <Professional />

        {/* New Section: Family Testimonials (Relatos de famílias) */}
        <Testimonials />

        {/* New Section: FAQ (Perguntas frequentes) */}
        <FAQ />

        {/* Section 8: Call to Action Banner */}
        <FinalCTA />

        {/* Section 9: Access - Clinic Contact & Google Maps */}
        <Contact />
      </main>

      {/* Unified Brand Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Floating Action WhatsApp Contact Link */}
      <WhatsAppButton />

    </div>
  );
}
