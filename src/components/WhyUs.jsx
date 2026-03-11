import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'
import { FaStar, FaDraftingCompass, FaUserCheck, FaClock } from 'react-icons/fa'

const iconMap = {
  quality: FaStar,
  precision: FaDraftingCompass,
  custom: FaUserCheck,
  trust: FaClock,
}

export default function WhyUs() {
  return (
    <section className="bg-[#2C2416] py-24">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-[#C8860A] font-body text-xs tracking-[0.4em] uppercase mb-3">
            Nuestra Diferencia
          </span>
          <h2
            className="font-heading text-[#F5F0E8] font-bold leading-tight mb-4"
            style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}
          >
            ¿Por Qué Elegir <span className="text-[#C8860A]">Taller Líder</span>?
          </h2>
          <div className="w-16 h-0.5 bg-[#C8860A] mx-auto" />
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {siteConfig.whyUs.map((item, i) => {
            const Icon = iconMap[item.icon] || FaStar
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-center group"
              >
                <div className="w-16 h-16 rounded-full border-2 border-[#C8860A]/40 group-hover:border-[#C8860A] bg-[#C8860A]/10 flex items-center justify-center mx-auto mb-6 transition-colors duration-300">
                  <Icon className="text-[#C8860A]" size={26} />
                </div>
                <h3 className="font-heading text-[#F5F0E8] font-semibold text-lg mb-3">
                  {item.title}
                </h3>
                <p className="font-body text-[#D4CBBC]/80 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
