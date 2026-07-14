import React, { useState, useEffect } from "react";
import { MessageCircle, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function WhatsAppButton() {
  const [showTooltip, setShowTooltip] = useState(false);
  const whatsappUrl = "https://wa.me/5519998972881?text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o";

  // Trigger tooltip show after some delay
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowTooltip(true);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 select-none">
      
      {/* Interactive Tooltip Badge */}
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.8, x: 20 }}
            className="hidden sm:flex bg-white text-text-dark border border-brand-green/10 shadow-lg px-4 py-2.5 rounded-2xl relative items-center gap-2 max-w-[200px]"
          >
            <div className="flex flex-col">
              <span className="text-[11px] font-extrabold text-brand-pink leading-tight">Ísis Helena</span>
              <span className="text-[10px] font-semibold text-text-dark/80 leading-snug">Estou online no WhatsApp!</span>
            </div>
            
            {/* Close tooltip button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowTooltip(false);
              }}
              className="p-0.5 rounded-full hover:bg-bg-pink-light text-text-dark/40 hover:text-brand-pink transition-colors focus:outline-none cursor-pointer"
              aria-label="Fechar"
            >
              <X className="w-3 h-3" />
            </button>

            {/* Little pointer triangle */}
            <div className="absolute right-[-6px] top-1/2 -translate-y-1/2 w-3 h-3 bg-white border-r border-t border-brand-green/10 rotate-45" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Action Pulsing Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        referrerPolicy="no-referrer"
        className="relative w-14 h-14 bg-brand-pink hover:bg-brand-pink-hover rounded-full shadow-lg hover:shadow-brand-pink/30 text-white flex items-center justify-center transition-all duration-300 transform hover:scale-110 active:scale-95 group"
        aria-label="Conversar no WhatsApp"
        id="floating-whatsapp-btn"
      >
        {/* Pulsing halo */}
        <span className="absolute inset-0 w-full h-full rounded-full bg-brand-pink/30 animate-ping -z-10 group-hover:bg-brand-pink/40" />

        <MessageCircle className="w-7 h-7 fill-current" />
      </a>

    </div>
  );
}
