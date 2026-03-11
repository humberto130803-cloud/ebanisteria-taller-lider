import { motion } from 'framer-motion'
import { FaMedal, FaHandshake, FaRuler, FaTools } from 'react-icons/fa'

const items = [
  { icon: FaMedal, label: 'Calidad Premium' },
  { icon: FaRuler, label: '100% a Medida' },
  { icon: FaTools, label: 'Instalación Incluida' },
  { icon: FaHandshake, label: 'Garantía en Mano de Obra' },
]

export default function TrustBar() {
  return (
    <section className="bg-[#C8860A] py-5 overflow-hidden">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="max-w-7xl mx-auto px-6"
      >
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-3">
          {items.map((item, i) => (
            <div key={i} className="flex items-center gap-2.5">
              <item.icon className="text-[#1A1209] shrink-0" size={18} />
              <span className="font-body font-bold text-[#1A1209] text-xs tracking-[0.2em] uppercase whitespace-nowrap">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
