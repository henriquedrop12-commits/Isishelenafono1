import React, { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface FAQItem {
  question: string;
  answer: string;
}

export default function FAQ() {
  const faqs: FAQItem[] = [
    {
      question: "Meu filho ainda não fala. Me disseram que “cada criança tem seu tempo”. Devo esperar ou procurar ajuda?",
      answer: "Embora exista uma variação no desenvolvimento, a fala e a linguagem possuem marcos esperados para cada idade. Na dúvida, uma avaliação fonoaudiológica é a melhor forma de verificar se o desenvolvimento está ocorrendo conforme o esperado e se há necessidade de acompanhamento.",
    },
    {
      question: "Em quanto tempo meu filho apresentará resultados?",
      answer: "A evolução depende de diversos fatores, como a dificuldade apresentada, a frequência das sessões e a participação da família durante o tratamento.",
    },
    {
      question: "Qual é o papel da família no tratamento?",
      answer: "A participação da família é fundamental. Os responsáveis recebem orientações ao longo do acompanhamento para favorecer o desenvolvimento da criança também fora do consultório.",
    },
    {
      question: "Você atende convênios?",
      answer: "Atualmente, os atendimentos são realizados de forma particular. Caso o convênio ofereça reembolso, entre em contato para obter mais informações.",
    },
  ];

  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleIndex = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const containerVariants = {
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
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <motion.section
      id="faq"
      className="py-20 md:py-24 bg-bg-cream/30 relative overflow-hidden border-t border-brand-green/5"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
    >
      {/* Decorative blurry radial backgrounds */}
      <div className="absolute top-[20%] left-[-15%] w-[350px] h-[350px] bg-bg-green-light/20 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-[20%] right-[-15%] w-[350px] h-[350px] bg-bg-pink-light/20 rounded-full blur-3xl -z-10" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center mb-16">
          <motion.h2
            variants={itemVariants}
            className="text-3xl sm:text-4xl font-serif font-bold text-text-dark leading-tight"
          >
            Perguntas frequentes
          </motion.h2>
        </div>

        {/* Accordion Questions */}
        <div className="space-y-4 max-w-3xl mx-auto">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className="bg-white rounded-2xl border border-brand-green/5 hover:border-brand-pink/20 transition-all duration-300 shadow-sm overflow-hidden"
              >
                <button
                  onClick={() => toggleIndex(index)}
                  className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left focus:outline-none cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="text-base sm:text-lg font-bold text-text-dark leading-snug group-hover:text-brand-pink transition-colors duration-300 pr-2">
                    {faq.question}
                  </span>
                  
                  {/* Icon Indicator */}
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                      isOpen
                        ? "bg-brand-pink text-white rotate-180"
                        : "bg-bg-pink-light/60 text-brand-pink"
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {/* Animated Answer Body */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="px-5 pb-6 sm:px-6 sm:pb-7 border-t border-brand-green/5 bg-bg-cream/10">
                        <p className="text-sm sm:text-base text-text-dark/80 leading-relaxed font-medium">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

      </div>
    </motion.section>
  );
}
