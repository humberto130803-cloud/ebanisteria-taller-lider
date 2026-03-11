import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'
import { FaCouch, FaUtensils, FaDoorOpen, FaWrench, FaHammer, FaPaintRoller, FaBriefcase, FaScroll, FaBoxes } from 'react-icons/fa'

const iconMap = {
  sofa: FaCouch,
  kitchen: FaUtensils,
  closet: FaBoxes,
  door: FaDoorOpen,
  restore: FaWrench,
  craft: FaHammer,
  finish: FaPaintRoller,
  office: FaBriefcase,
  craft2: FaScroll,
}

export default function Services() {
  return (
    <section
      id="servicios"
      className="relative py-24 overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Dark background with texture */}
      <div className="absolute inset-0 z-0">
        <img
          src={siteConfig.images.services}
          alt=""
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-[#1A1209]/90" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-[#C8860A] font-body text-xs tracking-[0.4em] uppercase mb-3">
            Lo Que Hacemos
          </span>
          <h2
            className="font-heading text-[#F5F0E8] font-bold leading-tight mb-4"
            style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}
          >
            Nuestros <span className="text-[#C8860A]">Servicios</span>
          </h2>
          <div className="w-16 h-0.5 bg-[#C8860A] mx-auto mb-5" />
          <p className="font-body text-[#D4CBBC] max-w-xl mx-auto text-base">
            Todo lo que tu hogar u oficina necesita en madera — fabricado con maestría y entregado a tiempo.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {siteConfig.services.map((service, i) => {
            const Icon = iconMap[service.icon] || FaHammer
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                className="group relative border border-[#C8860A]/20 hover:border-[#C8860A]/60 bg-[#2C2416]/60 hover:bg-[#2C2416]/80 backdrop-blur-sm p-7 transition-all duration-300 cursor-default"
              >
                {/* Gold top accent on hover */}
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#C8860A] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="w-12 h-12 bg-[#C8860A]/10 border border-[#C8860A]/30 flex items-center justify-center mb-5 group-hover:bg-[#C8860A]/20 transition-colors duration-300">
                  <Icon className="text-[#C8860A]" size={22} />
                </div>
                <h3 className="font-heading text-[#F5F0E8] font-semibold text-lg mb-3 group-hover:text-[#E8A827] transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="font-body text-[#D4CBBC]/80 text-sm leading-relaxed">
                  {service.desc}
                </p>
              </motion.div>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-12"
        >
          <p className="font-body text-[#D4CBBC] mb-5 text-sm">
            ¿No ves lo que necesitas? Contáctanos — trabajamos proyectos personalizados.
          </p>
          <a
            href={siteConfig.whatsappMsg}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-[#C8860A] text-[#C8860A] hover:bg-[#C8860A] hover:text-[#1A1209] font-body font-bold text-xs tracking-widest uppercase px-7 py-3.5 transition-all duration-200"
          >
            Consultar mi Proyecto
          </a>
        </motion.div>
      </div>
    </section>
  )
}
