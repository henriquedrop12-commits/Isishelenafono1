import React, { useState, useRef, useEffect } from "react";
import { ChevronLeft, ChevronRight, MessageSquare } from "lucide-react";
import { motion } from "motion/react";

interface Testimonial {
  text: string;
  author: string;
}

export default function Testimonials() {
  const testimonials: Testimonial[] = [
    {
      text: "“Quando meu filho iniciou a terapia, ele quase não conseguia mostrar o que queria. Ele me puxava pela mão ou chorava. Hoje ele aponta, faz pedidos e eu consigo entender o que ele quer.”",
      author: "Mãe do paciente L.",
    },
    {
      text: "“Meu filho chegou ao atendimento falando muito pouco para a idade. Aos poucos, fomos percebendo novas palavras surgindo, depois frases e, hoje, ele já recebeu alta da tia Ísis.”",
      author: "Mãe do paciente M.",
    },
    {
      text: "“Obrigada por tudo o que você fez pelo nosso pequeno. Você estará sempre em nossas orações e em nosso coração.”",
      author: "Mãe do paciente G.",
    },
    {
      text: "“Quem vê meu filho hoje nem imagina tudo o que caminhamos até aqui. Obrigada por acreditar nele em todos os momentos, por cada atendimento, cada incentivo e por todo o profissionalismo durante essa jornada.”",
      author: "Família do paciente J.",
    },
    {
      text: "“Foram muitos aprendizados e conquistas ao longo desse processo. Sou muito grata por todo o carinho, dedicação e pela evolução que ela alcançou até aqui.”",
      author: "Mãe da paciente A.",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Smooth scroll to the current active slide
  const scrollToCard = (index: number) => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const cards = container.children;
      if (cards && cards[index]) {
        const targetCard = cards[index] as HTMLElement;
        container.scrollTo({
          left: targetCard.offsetLeft - container.offsetLeft,
          behavior: "smooth",
        });
      }
    }
    setCurrentIndex(index);
  };

  const handlePrev = () => {
    const nextIndex = currentIndex === 0 ? testimonials.length - 1 : currentIndex - 1;
    scrollToCard(nextIndex);
  };

  const handleNext = () => {
    const nextIndex = currentIndex === testimonials.length - 1 ? 0 : currentIndex + 1;
    scrollToCard(nextIndex);
  };

  // Keep track of active index when user scrolls natively (touch)
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const containerWidth = container.clientWidth;
      const scrollLeft = container.scrollLeft;
      const index = Math.round(scrollLeft / containerWidth);
      if (index >= 0 && index < testimonials.length && index !== currentIndex) {
        setCurrentIndex(index);
      }
    };

    container.addEventListener("scroll", handleScroll, { passive: true });
    return () => container.removeEventListener("scroll", handleScroll);
  }, [currentIndex, testimonials.length]);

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
      id="relatos"
      className="py-20 md:py-24 bg-bg-cream/20 relative overflow-hidden border-t border-brand-green/5"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
    >
      {/* Decorative blurry gradients */}
      <div className="absolute top-[25%] left-[-10%] w-[320px] h-[320px] bg-bg-pink-light/25 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-[25%] right-[-10%] w-[320px] h-[320px] bg-bg-green-light/25 rounded-full blur-3xl -z-10" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <motion.h2
            variants={itemVariants}
            className="text-3xl sm:text-4xl font-serif font-bold text-text-dark leading-tight mb-4"
          >
            Relatos de famílias
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="text-base sm:text-lg text-brand-green font-medium tracking-wide"
          >
            Conheça a experiência de algumas famílias que confiaram no meu trabalho
          </motion.p>
        </div>

        {/* Carousel / Slider Container */}
        <motion.div variants={itemVariants} className="relative max-w-4xl mx-auto">
          
          {/* Scrollable track with native snap behavior */}
          <div
            ref={scrollContainerRef}
            className="flex overflow-x-auto snap-x snap-mandatory scrollbar-none gap-6 pb-4"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="w-full shrink-0 snap-center px-2"
              >
                <div className="bg-white rounded-[2rem] border border-brand-green/5 p-8 md:p-12 shadow-sm relative group flex flex-col justify-between min-h-[220px] md:min-h-[260px] transition-all duration-300 hover:shadow-md hover:border-brand-pink/20">
                  {/* Delicate decorative icon top left */}
                  <div className="absolute top-6 left-6 text-brand-pink/10 group-hover:text-brand-pink/15 transition-colors duration-300">
                    <MessageSquare className="w-12 h-12 stroke-[1.5]" />
                  </div>

                  {/* Testimony Text */}
                  <p className="text-base sm:text-lg md:text-xl text-text-dark/90 font-serif leading-relaxed italic relative z-10 mb-8 pt-4">
                    {testimonial.text}
                  </p>

                  {/* Author Name */}
                  <div className="border-t border-brand-green/5 pt-4 flex items-center gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-brand-pink" />
                    <span className="text-sm font-bold tracking-wider text-brand-green uppercase">
                      {testimonial.author}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between mt-8 px-2">
            {/* Indicators / Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => scrollToCard(index)}
                  className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    currentIndex === index
                      ? "w-8 bg-brand-pink"
                      : "w-2.5 bg-brand-green/20 hover:bg-brand-green/40"
                  }`}
                  aria-label={`Ir para slide ${index + 1}`}
                />
              ))}
            </div>

            {/* Left/Right Buttons */}
            <div className="flex gap-3">
              <button
                onClick={handlePrev}
                className="w-11 h-11 rounded-full border border-brand-green/10 bg-white hover:bg-bg-pink-light/30 text-text-dark hover:text-brand-pink flex items-center justify-center transition-all duration-300 shadow-sm hover:scale-105 cursor-pointer"
                aria-label="Relato anterior"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNext}
                className="w-11 h-11 rounded-full border border-brand-green/10 bg-white hover:bg-bg-pink-light/30 text-text-dark hover:text-brand-pink flex items-center justify-center transition-all duration-300 shadow-sm hover:scale-105 cursor-pointer"
                aria-label="Próximo relato"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

        </motion.div>

      </div>
    </motion.section>
  );
}
