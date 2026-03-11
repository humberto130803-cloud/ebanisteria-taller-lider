import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'
import { FaWhatsapp } from 'react-icons/fa'

export default function About() {
  return (
    <section id="nosotros" className="bg-[#2C2416] py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
              <img
                src={siteConfig.images.about}
                alt="Taller Líder — carpintería artesanal"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A1209]/60 via-transparent to-transparent" />
            </div>
            {/* Gold corner accent */}
            <div className="absolute -top-4 -left-4 w-16 h-16 border-t-2 border-l-2 border-[#C8860A]" />
            <div className="absolute -bottom-4 -right-4 w-16 h-16 border-b-2 border-r-2 border-[#C8860A]" />
            {/* Badge */}
            <div className="absolute bottom-8 left-8 bg-[#1A1209]/90 backdrop-blur-sm border border-[#C8860A]/30 px-5 py-3">
              <div className="font-heading text-[#C8860A] font-bold text-2xl">15+</div>
              <div className="font-body text-[#D4CBBC] text-xs tracking-widest uppercase">Años de Oficio</div>
            </div>
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <span className="inline-block text-[#C8860A] font-body text-xs tracking-[0.4em] uppercase mb-4">
              Quiénes Somos
            </span>
            <h2
              className="font-heading text-[#F5F0E8] font-bold leading-tight mb-6"
              style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}
            >
              Artesanos de la
              <br />
              <span className="text-[#C8860A]">Madera Fina</span>
            </h2>
            <div className="w-16 h-0.5 bg-[#C8860A] mb-6" />
            <p className="font-body text-[#D4CBBC] leading-relaxed mb-5 text-base">
              En <strong className="text-[#F5F0E8]">Ebanistería Taller Líder</strong> no somos una fábrica de producción masiva. Somos un taller de carpintería fina donde cada pieza se trabaja con dedicación, precisión y orgullo por el oficio.
            </p>
            <p className="font-body text-[#D4CBBC] leading-relaxed mb-8 text-base">
              Llevamos más de 15 años fabricando muebles a medida para hogares y empresas de Panamá. Desde una cocina completa hasta una silla restaurada — cada proyecto recibe la misma atención meticulosa al detalle.
            </p>

            {/* Values list */}
            <ul className="space-y-3 mb-8">
              {['Maderas de primera selección', 'Diseño personalizado para cada cliente', 'Maestros carpinteros con experiencia comprobada', 'Instalación y entrega en toda Panamá'].map((item, i) => (
                <li key={i} className="flex items-center gap-3 font-body text-[#D4CBBC] text-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C8860A] shrink-0" />
                  {item}
                </li>
              ))}
            </ul>

            <a
              href={siteConfig.whatsappMsg}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-[#C8860A] hover:bg-[#E8A827] text-[#1A1209] font-body font-bold text-xs tracking-widest uppercase px-7 py-4 transition-colors duration-200"
            >
              <FaWhatsapp size={18} />
              Hablemos de tu Proyecto
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
