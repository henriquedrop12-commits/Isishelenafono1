import React from "react";
import { MessageCircle, Volume2, Activity, Smile, Heart } from "lucide-react";
import { motion } from "motion/react";

export default function HowIHelp() {
  const cards = [
    {
      title: "Atraso de fala e linguagem",
      icon: <MessageCircle className="w-6 h-6 text-brand-pink" />,
      iconBg: "bg-brand-pink/10",
      borderAccent: "hover:border-brand-pink/30",
    },
    {
      title: "Trocas nos sons da fala",
      icon: <Volume2 className="w-6 h-6 text-brand-green" />,
      iconBg: "bg-brand-green/10",
      borderAccent: "hover:border-brand-green/30",
    },
    {
      title: "Transtornos motores de fala",
      icon: <Activity className="w-6 h-6 text-brand-pink" />,
      iconBg: "bg-brand-pink/10",
      borderAccent: "hover:border-brand-pink/30",
    },
    {
      title: "Gagueira",
      icon: <Smile className="w-6 h-6 text-brand-green" />,
      iconBg: "bg-brand-green/10",
      borderAccent: "hover:border-brand-green/30",
    },
    {
      title: "Transtorno do Espectro Autista (TEA)",
      icon: <Heart className="w-6 h-6 text-brand-pink" />,
      iconBg: "bg-brand-pink/10",
      borderAccent: "hover:border-brand-pink/30",
    },
  ];

  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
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
      id="como-ajudar"
      className="py-20 md:py-24 bg-bg-cream/40 relative overflow-hidden border-t border-brand-green/5"
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
    >
      {/* Background soft shapes for depth */}
      <div className="absolute top-[10%] right-[-5%] w-[250px] h-[250px] bg-bg-green-light/30 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-[10%] left-[-5%] w-[250px] h-[250px] bg-bg-pink-light/30 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.h2 
            variants={itemVariants}
            className="text-3xl sm:text-4xl font-serif font-bold text-text-dark leading-tight mb-4"
          >
            Como posso ajudar seu filho?
          </motion.h2>
          <motion.p 
            variants={itemVariants}
            className="text-base sm:text-lg text-brand-green font-medium tracking-wide"
          >
            Conheça as principais áreas de atuação do meu atendimento.
          </motion.p>
        </div>

        {/* Minimalist Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 justify-center">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -6, transition: { duration: 0.3, ease: "easeOut" } }}
              className={`flex flex-col items-center text-center p-8 bg-white border border-brand-green/5 ${card.borderAccent} rounded-2xl shadow-sm transition-all duration-300 relative group`}
            >
              {/* Soft decorative shadow inside */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-bg-cream/10 rounded-2xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              {/* Delicate Icon Container */}
              <div className={`w-12 h-12 rounded-full ${card.iconBg} flex items-center justify-center mb-6 shadow-sm transition-transform duration-500 group-hover:rotate-6`}>
                {card.icon}
              </div>

              {/* Title */}
              <h3 className="text-sm sm:text-base font-semibold text-text-dark leading-snug group-hover:text-brand-pink transition-colors duration-300">
                {card.title}
              </h3>
            </motion.div>
          ))}
        </div>

      </div>
    </motion.section>
  );
}
