import React from "react";
import { MessageCircle } from "lucide-react";
import { motion } from "motion/react";

interface AboutProps {
  onContact?: () => void;
}

export default function About({ onContact }: AboutProps) {
  const whatsappUrl = "https://wa.me/5519998972881?text=Ol%C3%A1%2C%20identifiquei%20alguns%20sinais%20no%20seu%20site%20e%20gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o";

  const signs = [
    "Seu filho já tem 2 anos e ainda fala poucas palavras ou não forma pequenas frases?",
    "Seu filho troca sons nas palavras, como dizer “tapo” em vez de “sapo” ou “balata” em vez de “barata”?",
    "Seu filho gagueja ao falar?",
    "Seu filho entende o que você fala, mas fala muito pouco?",
    "Seu filho pega na sua mão para mostrar o que quer ou aponta, mas não fala?",
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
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
    <section id="sobre" className="py-20 md:py-28 bg-white relative overflow-hidden">
      {/* Decorative background shapes */}
      <div className="absolute top-[20%] left-[-10%] w-[350px] h-[350px] bg-bg-pink-light/30 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-[20%] right-[-10%] w-[350px] h-[350px] bg-bg-green-light/30 rounded-full blur-3xl -z-10" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="flex flex-col items-center"
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center max-w-2xl mb-12">
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-text-dark leading-tight mb-4">
              Você reconhece algum destes sinais?
            </h2>
            <p className="text-base sm:text-lg text-brand-green font-medium tracking-wide">
              Veja alguns sinais que merecem atenção:
            </p>
          </motion.div>

          {/* Signs List */}
          <motion.div variants={itemVariants} className="w-full space-y-4 mb-12">
            {signs.map((sign, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="flex items-start gap-4 p-5 bg-bg-cream/40 rounded-2xl border border-brand-green/5 hover:border-brand-pink/20 hover:bg-white transition-all duration-300 shadow-sm"
              >
                <div className="w-2.5 h-2.5 rounded-full bg-brand-green shrink-0 mt-2 ml-1" />
                <p className="text-sm sm:text-base text-text-dark/95 leading-relaxed font-medium">
                  {sign}
                </p>
              </motion.div>
            ))}
          </motion.div>

          {/* Final Message & CTA */}
          <motion.div variants={itemVariants} className="text-center max-w-2xl">
            <p className="text-base sm:text-lg text-text-dark font-medium leading-relaxed mb-8">
              Se você identificou alguma dessas situações, uma avaliação fonoaudiológica pode te ajudar.
            </p>
            
            <a
              href={whatsappUrl}
              target="_blank"
              referrerPolicy="no-referrer"
              className="inline-flex items-center gap-2.5 bg-brand-green hover:bg-brand-green-hover text-white text-base font-bold px-8 py-4 rounded-full transition-all duration-300 transform hover:scale-[1.02] shadow-lg shadow-brand-green/10"
              id="about-cta-btn"
            >
              <MessageCircle className="w-5 h-5 fill-current" />
              <span>Agendar uma avaliação</span>
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
