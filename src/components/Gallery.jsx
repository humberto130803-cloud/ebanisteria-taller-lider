import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'
import { FaSearch } from 'react-icons/fa'

export default function Gallery() {
  return (
    <section id="galeria" className="bg-[#1A1209] py-24">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-[#C8860A] font-body text-xs tracking-[0.4em] uppercase mb-3">
            Nuestro Trabajo
          </span>
          <h2
            className="font-heading text-[#F5F0E8] font-bold leading-tight mb-4"
            style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}
          >
            Proyectos <span className="text-[#C8860A]">Realizados</span>
          </h2>
          <div className="w-16 h-0.5 bg-[#C8860A] mx-auto mb-5" />
          <p className="font-body text-[#D4CBBC] max-w-lg mx-auto text-sm">
            Cada pieza que sale del taller es el resultado de horas de trabajo artesanal y atención al detalle.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {siteConfig.gallery.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group relative overflow-hidden isolate aspect-square cursor-pointer"
              style={{ WebkitTransform: 'translateZ(0)' }}
            >
              <img
                src={item.url}
                alt={item.label}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-[#1A1209]/0 group-hover:bg-[#1A1209]/70 transition-all duration-300 flex flex-col items-center justify-center">
                <FaSearch className="text-[#C8860A] opacity-0 group-hover:opacity-100 transition-opacity duration-300 mb-2" size={22} />
                <span className="font-body text-[#F5F0E8] text-sm tracking-wide opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-center px-4">
                  {item.label}
                </span>
              </div>
              {/* Gold border on hover */}
              <div className="absolute inset-0 border-2 border-[#C8860A] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-10"
        >
          <p className="font-body text-[#D4CBBC]/70 text-sm mb-5">
            ¿Listo para tu próximo proyecto?
          </p>
          <a
            href={siteConfig.whatsappMsg}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#C8860A] hover:bg-[#E8A827] text-[#1A1209] font-body font-bold text-xs tracking-widest uppercase px-7 py-3.5 transition-colors duration-200"
          >
            Solicitar Proyecto Similar
          </a>
        </motion.div>
      </div>
    </section>
  )
}
