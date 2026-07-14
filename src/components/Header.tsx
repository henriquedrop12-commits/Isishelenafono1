import React, { useState, useEffect } from "react";
import { Menu, X, MessageCircle } from "lucide-react";
import Logo from "./Logo";

interface HeaderProps {
  onNavigate: (sectionId: string) => void;
  activeSection: string;
}

export default function Header({ onNavigate, activeSection }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Monitor scroll to apply shadow and white background
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Início", id: "inicio" },
    { label: "Sinais de Atenção", id: "sobre" },
    { label: "Dúvidas", id: "faq" },
    { label: "Contato", id: "contato" },
  ];

  const handleNavItemClick = (id: string) => {
    setIsOpen(false);
    onNavigate(id);
  };

  const whatsappUrl = "https://wa.me/5519998972881?text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o";

  return (
    <header
      id="site-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-bg-cream/95 backdrop-blur-md shadow-sm border-b border-brand-green/10 py-2 sm:py-3"
          : "bg-bg-cream/80 backdrop-blur-md py-4 sm:py-5"
      }`}
    >
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10">
        <div className="flex items-center justify-between">
          
          {/* Brand Logo Link */}
          <button
            onClick={() => handleNavItemClick("inicio")}
            className="flex items-center gap-2 focus:outline-none group cursor-pointer text-left -ml-1 sm:-ml-1.5 md:-ml-2"
            aria-label="Voltar ao início"
          >
            {/* Elegant horizontal display logo for header */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              <Logo showText={false} size={45} />
              <div className="flex flex-col items-center mt-3 sm:mt-4">
                <span className="font-allura text-3xl sm:text-4xl text-brand-pink leading-none font-normal text-center">
                  Ísis Helena Pavarini
                </span>
                <span className="text-brand-green tracking-[0.2em] text-[8px] sm:text-[9px] uppercase font-bold mt-1 text-center">
                  Fonoaudióloga
                </span>
              </div>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8" id="desktop-nav">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavItemClick(item.id)}
                className={`text-sm font-medium transition-colors cursor-pointer relative py-1 focus:outline-none ${
                  activeSection === item.id
                    ? "text-brand-pink font-semibold"
                    : "text-text-dark hover:text-brand-pink"
                }`}
              >
                {item.label}
                {/* Underline transition for active state */}
                {activeSection === item.id && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-pink rounded-full" />
                )}
              </button>
            ))}
          </nav>

          {/* Action Button */}
          <div className="hidden lg:block">
            <a
              href={whatsappUrl}
              target="_blank"
              referrerPolicy="no-referrer"
              className="inline-flex items-center gap-2 bg-brand-pink hover:bg-brand-pink-hover text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-all duration-300 transform hover:scale-[1.03] shadow-md hover:shadow-brand-pink/20"
              id="header-action-btn"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Agendar avaliação</span>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-full text-text-dark hover:text-brand-pink hover:bg-bg-pink-light transition-colors focus:outline-none cursor-pointer"
            aria-label="Alternar menu"
            id="mobile-menu-toggle"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {isOpen && (
        <div className="lg:hidden fixed inset-0 top-[60px] sm:top-[70px] bg-bg-cream z-40 border-t border-brand-green/10 flex flex-col justify-between" id="mobile-drawer">
          <div className="px-6 py-8 flex flex-col gap-5 overflow-y-auto">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavItemClick(item.id)}
                className={`text-left text-lg font-medium py-2 border-b border-gray-50 focus:outline-none cursor-pointer ${
                  activeSection === item.id
                    ? "text-brand-pink font-semibold"
                    : "text-text-dark hover:text-brand-pink"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="p-6 bg-bg-pink-light border-t border-brand-green/5 flex flex-col gap-4">
            <p className="text-xs text-center text-text-dark/80 font-medium">
              Atendimento humanizado e focado na sua família.
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              referrerPolicy="no-referrer"
              className="flex items-center justify-center gap-2 bg-brand-pink hover:bg-brand-pink-hover text-white py-3 px-4 rounded-full font-semibold text-center shadow-md transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Agendar avaliação</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
