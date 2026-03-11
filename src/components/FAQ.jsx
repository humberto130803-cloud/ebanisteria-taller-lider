import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { siteConfig } from '../siteConfig'
import { FaPlus, FaMinus } from 'react-icons/fa'

export default function FAQ() {
  const [open, setOpen] = useState(null)

  return (
    <section className="bg-[#1A1209] py-24">
      <div className="max-w-3xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-[#C8860A] font-body text-xs tracking-[0.4em] uppercase mb-3">
            Dudas Frecuentes
          </span>
          <h2
            className="font-heading text-[#F5F0E8] font-bold leading-tight mb-4"
            style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}
          >
            Preguntas <span className="text-[#C8860A]">Frecuentes</span>
          </h2>
          <div className="w-16 h-0.5 bg-[#C8860A] mx-auto" />
        </motion.div>

        <div className="space-y-3">
          {siteConfig.faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="border border-[#C8860A]/20 hover:border-[#C8860A]/40 transition-colors duration-200"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 p-6 text-left"
              >
                <span className="font-body text-[#F5F0E8] font-semibold text-sm leading-relaxed pr-4">
                  {faq.q}
                </span>
                <span className="shrink-0 w-7 h-7 rounded-full border border-[#C8860A]/40 flex items-center justify-center">
                  {open === i
                    ? <FaMinus className="text-[#C8860A]" size={10} />
                    : <FaPlus className="text-[#C8860A]" size={10} />
                  }
                </span>
              </button>

              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 border-t border-[#C8860A]/10">
                      <p className="font-body text-[#D4CBBC] text-sm leading-relaxed pt-4">
                        {faq.a}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
