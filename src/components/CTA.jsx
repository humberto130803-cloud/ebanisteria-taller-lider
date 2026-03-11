import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'
import { FaWhatsapp, FaPhone } from 'react-icons/fa'

export default function CTA() {
  return (
    <section
      className="relative py-28 overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src={siteConfig.images.workshop}
          alt=""
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-[#1A1209]/88" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1A1209]/70 via-[#1A1209]/40 to-[#1A1209]/70" />
      </div>

      {/* Decorative lines */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C8860A]/60 to-transparent z-10" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C8860A]/60 to-transparent z-10" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block text-[#C8860A] font-body text-xs tracking-[0.4em] uppercase mb-4">
            ¿Listo para Empezar?
          </span>
          <h2
            className="font-heading text-[#F5F0E8] font-black leading-none mb-6"
            style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)' }}
          >
            Tu Mueble Ideal
            <br />
            <span className="text-[#C8860A]">Empieza Hoy</span>
          </h2>
          <p className="font-body text-[#D4CBBC] text-lg max-w-xl mx-auto mb-10 leading-relaxed">
            Cotización <strong className="text-[#F5F0E8]">gratuita y sin compromiso</strong>. Cuéntanos tu proyecto y te respondemos de inmediato.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={siteConfig.whatsappMsg}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 bg-[#C8860A] hover:bg-[#E8A827] text-[#1A1209] font-body font-black text-sm tracking-widest uppercase px-10 py-5 transition-all duration-200 shadow-xl shadow-[#C8860A]/30"
            >
              <FaWhatsapp size={22} />
              Solicitar Cotización Gratis
            </a>
            <a
              href={`tel:${siteConfig.phone}`}
              className="inline-flex items-center justify-center gap-3 border-2 border-[#C8860A]/60 hover:border-[#C8860A] text-[#F5F0E8] hover:text-[#C8860A] font-body font-bold text-sm tracking-widest uppercase px-8 py-5 transition-all duration-200"
            >
              <FaPhone size={16} />
              Llamar Ahora
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
