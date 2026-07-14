import React from "react";
import { MessageCircle, ArrowDown, Heart, Sparkles, Smile, Baby } from "lucide-react";
import { motion } from "motion/react";
import Logo from "./Logo";

interface HeroProps {
  onExplore: () => void;
  onContact: () => void;
}

export default function Hero({ onExplore, onContact }: HeroProps) {
  const whatsappUrl = "https://wa.me/5519998972881?text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o";

  // Framer Motion variant setups
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 20 },
    },
  };

  const floatAnimation = {
    y: [0, -10, 0],
    transition: {
      duration: 5,
      repeat: Infinity,
      ease: "easeInOut",
    },
  };

  const floatAnimationOpposite = {
    y: [-10, 0, -10],
    transition: {
      duration: 6,
      repeat: Infinity,
      ease: "easeInOut",
    },
  };

  return (
    <section
      id="inicio"
      className="relative min-h-screen pt-36 pb-20 md:pt-48 md:pb-32 flex items-center bg-bg-cream overflow-hidden"
    >
      {/* Decorative Pastel Background Blobs */}
      <div className="absolute top-[10%] left-[-10%] w-[350px] h-[350px] bg-brand-pink/10 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-[10%] right-[-10%] w-[450px] h-[450px] bg-brand-green/10 rounded-full blur-3xl -z-10" />
      <div className="absolute top-[40%] right-[10%] w-[250px] h-[250px] bg-bg-pink-light rounded-full blur-2xl -z-10" />

      {/* Floating Icons Background Graphics */}
      <motion.div
        animate={floatAnimation}
        className="absolute hidden md:block top-[25%] left-[8%] p-3 bg-white rounded-full shadow-md text-brand-pink"
      >
        <Heart className="w-6 h-6 fill-brand-pink/20" />
      </motion.div>

      <motion.div
        animate={floatAnimationOpposite}
        className="absolute hidden md:block top-[35%] right-[8%] p-3.5 bg-white rounded-full shadow-md text-brand-green"
      >
        <Sparkles className="w-6 h-6" />
      </motion.div>

      <motion.div
        animate={floatAnimation}
        className="absolute hidden md:block bottom-[25%] left-[12%] p-3 bg-white rounded-full shadow-md text-brand-green"
      >
        <Baby className="w-6 h-6" />
      </motion.div>

      <motion.div
        animate={floatAnimationOpposite}
        className="absolute hidden md:block bottom-[20%] right-[15%] p-3.5 bg-white rounded-full shadow-md text-brand-pink"
      >
        <Smile className="w-6 h-6" />
      </motion.div>

      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero Text Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 flex flex-col items-start text-left"
          >
            {/* Main Title */}
            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl md:text-6xl font-serif font-semibold tracking-tight text-text-dark leading-[1.15] mb-6"
            >
              Seu filho está encontrando dificuldades para se{" "}
              <span className="text-brand-pink font-serif font-bold relative inline-block">
                comunicar?
                <span className="absolute bottom-1 left-0 w-full h-1.5 bg-brand-pink/25 rounded-full -z-10" />
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              variants={itemVariants}
              className="text-base sm:text-lg text-text-dark/85 leading-relaxed max-w-2xl mb-10"
            >
              ele não precisa enfrentar esse processo sozinho, Meu papel é compreender suas necessidades e ajudá-lo a desenvolver uma comunicação cada vez mais funcional, respeitando sua individualidade.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col items-start gap-4 w-full sm:w-auto"
            >
              <a
                href={whatsappUrl}
                target="_blank"
                referrerPolicy="no-referrer"
                className="flex items-center justify-center gap-2 bg-brand-green hover:bg-brand-green-hover text-white text-base font-bold px-8 py-4 rounded-full transition-all duration-300 transform hover:scale-[1.02] shadow-lg shadow-brand-green/20"
                id="hero-primary-btn"
              >
                <MessageCircle className="w-5 h-5 fill-current" />
                <span>Agendar Avaliação</span>
              </a>

              <button
                onClick={onExplore}
                className="text-brand-green hover:text-brand-pink font-semibold text-sm sm:text-base transition-colors duration-300 focus:outline-none cursor-pointer pl-2 flex items-center gap-1 hover:underline"
                id="hero-secondary-btn"
              >
                <span>Conhecer meu atendimento</span>
              </button>
            </motion.div>
          </motion.div>

          {/* Hero Brand-Logo Spotlight / Illustration Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-5 flex justify-center items-center relative"
          >
            {/* Visual spotlight ring background */}
            <div className="absolute w-[280px] h-[280px] sm:w-[380px] sm:h-[380px] bg-white rounded-full shadow-inner border border-brand-green/5 -z-10 flex items-center justify-center">
              <div className="w-[240px] h-[240px] sm:w-[320px] sm:h-[320px] bg-bg-pink-light/50 rounded-full" />
            </div>

            {/* Full High-Contrast Logo */}
            <div className="bg-white p-6 sm:p-10 rounded-3xl shadow-xl shadow-brand-green/5 border border-brand-green/10 max-w-[320px] sm:max-w-[400px]">
              <Logo showText={true} size={180} />
            </div>

            {/* Aesthetic micro badge */}
            <div className="absolute -bottom-4 right-4 sm:right-12 bg-white py-2.5 px-4 rounded-2xl shadow-md border border-brand-pink/15 flex items-center gap-2 animate-bounce">
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-pink opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand-pink"></span>
              </span>
              <span className="text-xs font-semibold text-text-dark">Atendimento Ativo</span>
            </div>
          </motion.div>

        </div>

        {/* Scroll indicator */}
        <div className="flex justify-center mt-12 md:mt-16">
          <button
            onClick={onExplore}
            className="flex flex-col items-center text-xs text-brand-green font-semibold gap-1 hover:text-brand-pink transition-colors focus:outline-none cursor-pointer"
            aria-label="Rolar para ver mais"
          >
            <span>Role para ver mais</span>
            <ArrowDown className="w-4 h-4 animate-bounce" />
          </button>
        </div>
      </div>
    </section>
  );
}
