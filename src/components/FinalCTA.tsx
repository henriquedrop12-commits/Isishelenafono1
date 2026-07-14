import React from "react";
import { MessageCircle, Heart, Star, Sparkles } from "lucide-react";
import { motion } from "motion/react";

export default function FinalCTA() {
  const whatsappUrl = "https://wa.me/5519998972881?text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o";

  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <motion.section
      className="py-20 bg-gradient-to-br from-brand-pink/20 via-bg-pink-light to-brand-green/20 relative overflow-hidden text-center"
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
    >
      
      {/* Decorative vectors */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-12 left-[10%] text-brand-pink opacity-60 hidden sm:block"
      >
        <Heart className="w-8 h-8 fill-brand-pink/15" />
      </motion.div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-12 right-[12%] text-brand-green opacity-60 hidden sm:block"
      >
        <Sparkles className="w-8 h-8" />
      </motion.div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Rounded Banner Containment */}
        <div className="bg-white/80 backdrop-blur-sm border border-brand-pink/20 p-8 sm:p-12 md:p-16 rounded-[3rem] shadow-xl shadow-brand-pink/5">
          
          <div className="flex justify-center mb-6">
            <div className="w-14 h-14 bg-brand-pink/10 rounded-full flex items-center justify-center text-brand-pink">
              <Heart className="w-7 h-7 fill-brand-pink/10" />
            </div>
          </div>

          {/* Title */}
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-text-dark tracking-tight leading-tight mb-4">
            Tem dúvidas sobre fala, linguagem ou desenvolvimento?
          </h2>

          {/* Text */}
          <p className="text-sm sm:text-base md:text-lg text-text-dark/85 leading-relaxed max-w-2xl mx-auto mb-10">
            Entre em contato e agende uma avaliação. Será um prazer acolher você e sua família.
          </p>

          {/* WhatsApp Button */}
          <div className="flex justify-center">
            <a
              href={whatsappUrl}
              target="_blank"
              referrerPolicy="no-referrer"
              className="inline-flex items-center justify-center gap-2.5 bg-brand-pink hover:bg-brand-pink-hover text-white text-base sm:text-lg font-bold px-8 py-4 sm:px-10 sm:py-4.5 rounded-full transition-all duration-300 transform hover:scale-[1.02] shadow-lg shadow-brand-pink/25"
              id="final-cta-whatsapp-btn"
            >
              <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6 fill-current" />
              <span>Agendar pelo WhatsApp</span>
            </a>
          </div>

          {/* Family note */}
          <p className="text-xs text-text-dark/65 font-medium mt-6">
            Retornaremos sua mensagem o mais rápido possível para agendarmos seu horário.
          </p>

        </div>

      </div>
    </motion.section>
  );
}
