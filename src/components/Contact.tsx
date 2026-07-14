import React from "react";
import { MapPin, Phone, Instagram, Building, MessageCircle, Navigation } from "lucide-react";
import { motion } from "motion/react";

export default function Contact() {
  const whatsappUrl = "https://wa.me/5519998972881?text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o";
  const instagramUrl = "https://www.instagram.com/fono_isishelena/";

  // Map embed URL pointing to the exact address in Itapira, SP
  const mapEmbedUrl = "https://maps.google.com/maps?q=Rua%20General%20Carneiro%20288%20Itapira%20SP%20CEP%2013974-330&t=&z=16&ie=UTF8&iwloc=&output=embed";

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
      id="contato"
      className="py-20 md:py-28 bg-bg-cream relative overflow-hidden"
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
    >
      
      {/* Background visual graphics */}
      <div className="absolute top-[30%] right-[-10%] w-[350px] h-[350px] bg-bg-pink-light/35 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left max-w-2xl lg:max-w-full mb-16">
          <div className="inline-flex items-center gap-2 text-brand-pink text-xs sm:text-sm font-semibold tracking-wider uppercase mb-3">
            <span>Localização e Agendamento</span>
            <span className="w-8 h-0.5 bg-brand-pink" />
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-text-dark tracking-tight">
            Entre em contato
          </h2>
          <p className="text-sm sm:text-base text-text-dark/75 mt-3">
            Agende sua avaliação ou tire suas dúvidas pelo WhatsApp. Estaremos felizes em atender você.
          </p>
        </div>

        {/* Content Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
          
          {/* Left Column: Contact Card */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div className="bg-gradient-to-br from-bg-green-light/40 to-bg-pink-light/40 rounded-3xl p-6 sm:p-8 border border-brand-green/10 shadow-sm flex-1 flex flex-col justify-between">
              
              <div className="space-y-8">
                
                {/* Clinic Header */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-brand-green shrink-0 shadow-sm">
                    <Building className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-text-dark uppercase tracking-wider">Consultório</h3>
                    <p className="text-base sm:text-lg font-bold text-text-dark mt-1">
                      Clínica ATRIUM Saúde e Longevidade
                    </p>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-brand-pink shrink-0 shadow-sm">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-text-dark uppercase tracking-wider">Endereço</h3>
                    <p className="text-sm sm:text-base text-text-dark/90 mt-1 leading-relaxed">
                      Rua General Carneiro, 288<br />
                      Bairro Santa Cruz<br />
                      Itapira - SP<br />
                      CEP 13974-330
                    </p>
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-brand-green shrink-0 shadow-sm">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-text-dark uppercase tracking-wider">WhatsApp</h3>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      referrerPolicy="no-referrer"
                      className="text-sm sm:text-base font-bold text-brand-green hover:text-brand-green-hover transition-colors mt-1 block"
                    >
                      +55 19 99897-2881
                    </a>
                  </div>
                </div>

                {/* Instagram */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-brand-pink shrink-0 shadow-sm">
                    <Instagram className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-text-dark uppercase tracking-wider">Instagram</h3>
                    <a
                      href={instagramUrl}
                      target="_blank"
                      referrerPolicy="no-referrer"
                      className="text-sm sm:text-base font-bold text-brand-pink hover:text-brand-pink-hover transition-colors mt-1 block"
                    >
                      @fono_isishelena
                    </a>
                  </div>
                </div>

              </div>

              {/* Contact Call-to-actions */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-10">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  referrerPolicy="no-referrer"
                  className="flex items-center justify-center gap-2 bg-brand-pink hover:bg-brand-pink-hover text-white py-3 px-4 rounded-full font-bold text-sm text-center shadow-md transition-all duration-300 transform hover:scale-[1.02]"
                >
                  <MessageCircle className="w-4 h-4 fill-current" />
                  <span>Chamar no WhatsApp</span>
                </a>

                <a
                  href={instagramUrl}
                  target="_blank"
                  referrerPolicy="no-referrer"
                  className="flex items-center justify-center gap-2 bg-white hover:bg-bg-pink-light text-brand-pink hover:text-brand-pink border border-brand-pink/20 py-3 px-4 rounded-full font-bold text-sm text-center shadow-sm transition-all duration-300 transform hover:scale-[1.02]"
                >
                  <Instagram className="w-4 h-4" />
                  <span>Ver Instagram</span>
                </a>
              </div>

            </div>
          </div>

          {/* Right Column: Google Maps Live View */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="relative rounded-3xl overflow-hidden border border-brand-green/10 shadow-sm flex-1 min-h-[350px] lg:min-h-full bg-bg-green-light flex flex-col justify-between">
              
              {/* Interactive map iframe */}
              <iframe
                src={mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "350px" }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Clínica ATRIUM - Localização no Google Maps"
                className="absolute inset-0 w-full h-full"
                id="contact-map-iframe"
              ></iframe>

              {/* Float navigational assistant badge */}
              <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm p-4 rounded-2xl shadow-md border border-brand-green/10 max-w-[280px] z-10 hidden sm:flex items-start gap-2.5">
                <Navigation className="w-5 h-5 text-brand-green shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-text-dark">Traçar Rota</h4>
                  <p className="text-[10px] text-text-dark/75 mt-0.5 leading-relaxed">
                    Clique no mapa para navegar direto pelo Google Maps até o consultório.
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </motion.section>
  );
}
