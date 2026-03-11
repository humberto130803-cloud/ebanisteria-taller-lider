import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'
import { FaWhatsapp, FaChevronDown } from 'react-icons/fa'

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex items-center justify-center overflow-hidden isolate"
      style={{
        minHeight: '100dvh',
        WebkitTransform: 'translateZ(0)',
      }}
    >
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src={siteConfig.images.hero}
          alt="Taller de ebanistería"
          className="w-full h-full object-cover"
          loading="eager"
        />
        {/* Layered overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#1A1209]/80 via-[#1A1209]/60 to-[#1A1209]/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1A1209]/70 via-transparent to-[#1A1209]/40" />
      </div>

      {/* Decorative gold line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C8860A] to-transparent z-10" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Pre-title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-4"
        >
          <span className="inline-block border border-[#C8860A]/60 text-[#C8860A] font-body text-xs tracking-[0.4em] uppercase px-4 py-1.5">
            Panamá • Artesanía de Madera
          </span>
        </motion.div>

        {/* Main title */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="font-heading font-black text-[#F5F0E8] leading-none mb-4"
          style={{ fontSize: 'clamp(2.8rem, 8vw, 6rem)' }}
        >
          Ebanistería
          <br />
          <span className="text-[#C8860A]">Taller Líder</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="font-body text-[#D4CBBC] text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light tracking-wide"
        >
          Fabricamos muebles a medida con <span className="text-[#E8A827] font-semibold">precisión artesanal</span>.
          Cada pieza, una obra que dura toda la vida.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href={siteConfig.whatsappMsg}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 bg-[#C8860A] hover:bg-[#E8A827] text-[#1A1209] font-body font-bold tracking-widest uppercase text-sm px-8 py-4 rounded transition-all duration-200 shadow-lg shadow-[#C8860A]/30 hover:shadow-[#E8A827]/40"
          >
            <FaWhatsapp size={20} />
            Solicitar Cotización
          </a>
          <a
            href="#servicios"
            className="inline-flex items-center justify-center gap-2 border border-[#C8860A]/60 hover:border-[#C8860A] text-[#F5F0E8] hover:text-[#C8860A] font-body text-sm tracking-widest uppercase px-8 py-4 rounded transition-all duration-200"
          >
            Ver Servicios
          </a>
        </motion.div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-16"
        >
          {[
            { val: '15+', label: 'Años de experiencia' },
            { val: '500+', label: 'Proyectos completados' },
            { val: '100%', label: 'Hecho a medida' },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="font-heading text-[#C8860A] font-bold text-3xl mb-1">{stat.val}</div>
              <div className="font-body text-[#D4CBBC] text-xs tracking-widest uppercase">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-[#C8860A]/60"
      >
        <FaChevronDown size={24} />
      </motion.div>

      {/* Bottom gold border */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C8860A]/40 to-transparent z-10" />
    </section>
  )
}
