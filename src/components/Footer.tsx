import React from "react";
import { MessageCircle, Instagram, Heart, ArrowUp } from "lucide-react";
import Logo from "./Logo";

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const whatsappUrl = "https://wa.me/5519998972881?text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o";
  const instagramUrl = "https://www.instagram.com/fono_isishelena/";

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-bg-cream/90 border-t border-brand-green/10 pt-16 pb-8 text-text-dark/90 relative overflow-hidden">
      
      {/* Decorative details */}
      <div className="absolute bottom-[-100px] left-[-100px] w-64 h-64 bg-brand-pink/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 items-start mb-12">
          
          {/* Column 1: Brand & Logo (Slightly left) */}
          <div className="md:col-span-4 flex flex-col items-center md:items-start text-center md:text-left">
            <button
              onClick={() => onNavigate("inicio")}
              className="flex items-center gap-1.5 sm:gap-2 focus:outline-none group cursor-pointer text-left md:-ml-2"
            >
              <Logo showText={false} size={50} />
              <div className="flex flex-col items-center">
                 <span className="font-allura text-3xl sm:text-4xl text-brand-pink leading-none font-normal text-center">
                  Ísis Helena Pavarini
                </span>
                <span className="text-brand-green tracking-[0.2em] text-[8px] uppercase font-bold mt-1 text-center">
                  Fonoaudióloga
                </span>
              </div>
            </button>

          </div>

          {/* Column 2: Navigation Links */}
          <div className="md:col-span-3 flex flex-col items-center md:items-start">
            <h3 className="text-xs uppercase tracking-widest text-brand-green font-bold mb-4">Navegação</h3>
            <ul className="space-y-2 text-center md:text-left text-xs sm:text-sm font-medium">
              <li>
                <button onClick={() => onNavigate("inicio")} className="hover:text-brand-pink transition-colors cursor-pointer">Início</button>
              </li>
              <li>
                <button onClick={() => onNavigate("sobre")} className="hover:text-brand-pink transition-colors cursor-pointer">Sinais de Atenção</button>
              </li>
              <li>
                <button onClick={() => onNavigate("faq")} className="hover:text-brand-pink transition-colors cursor-pointer">Dúvidas Frequentes</button>
              </li>
              <li>
                <button onClick={() => onNavigate("contato")} className="hover:text-brand-pink transition-colors cursor-pointer">Contato</button>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact & Clinical info */}
          <div className="md:col-span-5 flex flex-col items-center md:items-start text-center md:text-left">
            <h3 className="text-xs uppercase tracking-widest text-brand-green font-bold mb-4">Consultório</h3>
            <p className="text-xs sm:text-sm font-bold text-text-dark">
              Clínica ATRIUM Saúde e Longevidade
            </p>
            <p className="text-xs text-text-dark/75 mt-2 leading-relaxed">
              Rua General Carneiro, 288 - Bairro Santa Cruz<br />
              Itapira - SP - CEP 13974-330
            </p>

            {/* Social Medias */}
            <div className="flex items-center gap-3 mt-6">
              <a
                href={whatsappUrl}
                target="_blank"
                referrerPolicy="no-referrer"
                className="w-10 h-10 rounded-full bg-white border border-brand-green/10 shadow-sm text-brand-green hover:bg-brand-green hover:text-white flex items-center justify-center transition-all duration-300"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-5 h-5 fill-current" />
              </a>
              <a
                href={instagramUrl}
                target="_blank"
                referrerPolicy="no-referrer"
                className="w-10 h-10 rounded-full bg-white border border-brand-green/10 shadow-sm text-brand-pink hover:bg-brand-pink hover:text-white flex items-center justify-center transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <button
                onClick={handleScrollToTop}
                className="w-10 h-10 rounded-full bg-white border border-brand-green/10 shadow-sm text-text-dark hover:bg-text-dark hover:text-white flex items-center justify-center transition-all duration-300 cursor-pointer"
                aria-label="Voltar para o topo"
              >
                <ArrowUp className="w-5 h-5" />
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright */}
        <div className="pt-8 border-t border-brand-green/10 text-center flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[11px] sm:text-xs text-text-dark/70 font-medium">
            © 2026 Ísis Helena Pavarini - Todos os direitos reservados.
          </p>
          <p className="text-[11px] sm:text-xs text-text-dark/65 flex items-center gap-1 font-medium justify-center">
            Feito com <Heart className="w-3 h-3 text-brand-pink fill-brand-pink" /> para acolher e transformar.
          </p>
        </div>

      </div>
    </footer>
  );
}
