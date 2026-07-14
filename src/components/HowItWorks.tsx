import React from "react";
import { motion } from "motion/react";

export default function HowItWorks() {
  const steps = [
    {
      number: "1",
      title: "Avaliação",
      description: "Será realizada uma conversa com a família para compreender o histórico e as principais queixas. Em seguida, será feita uma avaliação individualizada com a criança.",
    },
    {
      number: "2",
      title: "Devolutiva",
      description: "A família receberá uma devolutiva com os principais achados da avaliação, incluindo o que está dentro do esperado, o que merece atenção e se há necessidade de intervenção.",
    },
    {
      number: "3",
      title: "Intervenção",
      description: "As sessões serão planejadas de acordo com as necessidades da criança, utilizando estratégias individualizadas e baseadas em evidências científicas.",
    },
    {
      number: "4",
      title: "Participação da família",
      description: "A família receberá orientações após as sessões e será incluída no processo terapêutico, contribuindo de forma significativa para a evolução da criança.",
    },
  ];

  const sectionVariants = {
    hidden: { opacity: 0, y: 40 },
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
      id="como-funciona"
      className="py-16 md:py-20 bg-white relative overflow-hidden border-t border-brand-green/5"
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
    >
      {/* Subtle background glow */}
      <div className="absolute top-[20%] left-[-10%] w-[300px] h-[300px] bg-bg-pink-light/20 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-[20%] right-[-10%] w-[300px] h-[300px] bg-bg-green-light/20 rounded-full blur-3xl -z-10" />

      <div className="max-w-3xl mx-auto px-6 relative z-10">
        
        {/* Section Header - Left Aligned */}
        <div className="text-left mb-12 md:mb-16">
          <motion.h2 
            variants={itemVariants}
            className="text-3xl sm:text-4xl font-serif font-bold text-text-dark leading-tight mb-4"
          >
            Como funciona o atendimento?
          </motion.h2>
          <motion.p 
            variants={itemVariants}
            className="text-sm sm:text-base text-text-dark/80 max-w-2xl leading-relaxed"
          >
            Cada etapa é planejada para compreender as necessidades da criança e construir um plano terapêutico individualizado.
          </motion.p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative pl-2">
          {/* Vertical line connecting the circles */}
          <div className="absolute left-[19px] top-6 bottom-6 w-[1px] bg-brand-green/15" />

          <div className="space-y-8 md:space-y-10">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="flex gap-6 relative group"
              >
                {/* Thin, delicate circle with step number */}
                <div className="relative z-10 flex items-center justify-center shrink-0">
                  <div className="w-10 h-10 rounded-full border border-brand-green/30 bg-white flex items-center justify-center text-sm font-bold text-brand-green group-hover:border-brand-pink group-hover:text-brand-pink transition-colors duration-300 shadow-sm">
                    {step.number}
                  </div>
                </div>

                {/* Step Content */}
                <div className="flex-1 pt-1">
                  <h3 className="text-lg font-serif font-bold text-text-dark mb-2 group-hover:text-brand-pink transition-colors duration-300">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-text-dark/75 leading-relaxed max-w-xl">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </motion.section>
  );
}
