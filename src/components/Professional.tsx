import React from "react";
import { Instagram } from "lucide-react";
import { motion } from "motion/react";
// @ts-ignore
import fotoIsis from "../assets/images/foto_isis.jfif";

export default function Professional() {
  const instagramUrl = "https://www.instagram.com/fono_isishelena";

  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <motion.section
      id="profissional"
      className="py-20 md:py-28 bg-white relative overflow-hidden border-t border-brand-green/5"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
    >
      {/* Visual background details */}
      <div className="absolute top-[30%] right-[-10%] w-[350px] h-[350px] bg-bg-pink-light/30 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-[20%] left-[-10%] w-[350px] h-[350px] bg-bg-green-light/35 rounded-full blur-3xl -z-10" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16 items-center">
          
          {/* Professional Photo Column - On mobile, it displays above the text */}
          <motion.div 
            variants={itemVariants}
            className="md:col-span-5 flex justify-center order-1 md:order-1"
          >
            <div className="relative group max-w-[280px] sm:max-w-[340px] w-full">
              {/* Outer soft shadow/accent frame */}
              <div className="absolute -inset-2 bg-gradient-to-tr from-brand-pink/20 to-brand-green/20 rounded-[2.5rem] blur opacity-60 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Image Container with delicate border */}
              <div className="relative bg-white p-3 rounded-[2.2rem] border border-brand-green/10 shadow-xl overflow-hidden aspect-[3/4]">
                <img
                  src={fotoIsis}
                  alt="Ísis Helena Pavarini, fonoaudióloga infantil"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover rounded-[1.6rem] transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>

              {/* Decorative detail */}
              <div className="absolute -bottom-3 -right-3 w-10 h-10 bg-bg-cream border border-brand-pink/15 rounded-2xl flex items-center justify-center text-brand-pink shadow-md">
                <svg
                  className="w-5 h-5 fill-current"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
              </div>
            </div>
          </motion.div>

          {/* Content Column */}
          <motion.div 
            variants={itemVariants}
            className="md:col-span-7 flex flex-col items-center md:items-start text-center md:text-left order-2"
          >
            {/* Elegant section tag */}
            <span className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-brand-pink mb-3 block">
              Conheça a profissional
            </span>

            {/* Name */}
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-text-dark leading-tight mb-2">
              Ísis Helena Pavarini
            </h2>

            {/* Subtitle */}
            <p className="text-sm sm:text-base text-brand-green font-semibold tracking-wide mb-6">
              Fonoaudióloga Infantil | CRFa 2-23915
            </p>

            {/* Text blocks */}
            <div className="space-y-4 text-sm sm:text-base text-text-dark/85 leading-relaxed mb-8 max-w-xl">
              <p>
                Sou graduada em Fonoaudiologia pela Universidade Estadual Paulista (UNESP) e pós-graduanda em Linguagem Infantil. Minha atuação é voltada ao desenvolvimento da fala, da linguagem e da comunicação infantil, por meio de um atendimento individualizado, baseado em evidências científicas e realizado em parceria com a família.
              </p>
              <p>
                Meu objetivo é oferecer um acompanhamento cuidadoso e direcionado, buscando promover uma comunicação mais funcional e significativa no dia a dia da criança.
              </p>
            </div>

            {/* Instagram Button */}
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white hover:bg-bg-pink-light/30 text-text-dark hover:text-brand-pink border border-text-dark/10 hover:border-brand-pink/30 text-sm font-semibold px-5 py-2.5 rounded-full shadow-sm transition-all duration-300"
              id="instagram-professional-btn"
            >
              <Instagram className="w-4 h-4 text-brand-pink" />
              <span>@fono_isishelena</span>
            </a>
          </motion.div>

        </div>
      </div>
    </motion.section>
  );
}
