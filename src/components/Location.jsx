import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'
import { FaMapMarkerAlt, FaPhone, FaWhatsapp, FaClock } from 'react-icons/fa'

export default function Location() {
  return (
    <section id="contacto" className="bg-[#2C2416] py-24">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-[#C8860A] font-body text-xs tracking-[0.4em] uppercase mb-3">
            Encuéntranos
          </span>
          <h2
            className="font-heading text-[#F5F0E8] font-bold leading-tight mb-4"
            style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}
          >
            Visítanos o <span className="text-[#C8860A]">Contáctanos</span>
          </h2>
          <div className="w-16 h-0.5 bg-[#C8860A] mx-auto" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            {/* Address */}
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-[#C8860A]/10 border border-[#C8860A]/30 flex items-center justify-center shrink-0">
                <FaMapMarkerAlt className="text-[#C8860A]" size={18} />
              </div>
              <div>
                <h3 className="font-body text-[#F5F0E8] font-semibold text-sm tracking-widest uppercase mb-1">
                  Ubicación
                </h3>
                <p className="font-body text-[#D4CBBC] text-sm leading-relaxed">
                  {siteConfig.address}
                  <br />
                  <span className="text-[#D4CBBC]/60">Código: {siteConfig.addressPlus}</span>
                </p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-[#C8860A]/10 border border-[#C8860A]/30 flex items-center justify-center shrink-0">
                <FaPhone className="text-[#C8860A]" size={16} />
              </div>
              <div>
                <h3 className="font-body text-[#F5F0E8] font-semibold text-sm tracking-widest uppercase mb-1">
                  Teléfono
                </h3>
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="font-body text-[#D4CBBC] hover:text-[#C8860A] text-sm transition-colors duration-200"
                >
                  {siteConfig.phone}
                </a>
              </div>
            </div>

            {/* WhatsApp */}
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-[#C8860A]/10 border border-[#C8860A]/30 flex items-center justify-center shrink-0">
                <FaWhatsapp className="text-[#C8860A]" size={20} />
              </div>
              <div>
                <h3 className="font-body text-[#F5F0E8] font-semibold text-sm tracking-widest uppercase mb-1">
                  WhatsApp
                </h3>
                <a
                  href={siteConfig.whatsappMsg}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-[#D4CBBC] hover:text-[#C8860A] text-sm transition-colors duration-200"
                >
                  +507 6596-5453 — Enviar mensaje
                </a>
              </div>
            </div>

            {/* Hours */}
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-[#C8860A]/10 border border-[#C8860A]/30 flex items-center justify-center shrink-0">
                <FaClock className="text-[#C8860A]" size={16} />
              </div>
              <div>
                <h3 className="font-body text-[#F5F0E8] font-semibold text-sm tracking-widest uppercase mb-2">
                  Horario
                </h3>
                <div className="space-y-1">
                  {siteConfig.hours.map((h, i) => (
                    <div key={i} className="flex justify-between gap-6 font-body text-sm">
                      <span className="text-[#D4CBBC]">{h.day}</span>
                      <span className="text-[#C8860A]">{h.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <a
              href={siteConfig.whatsappMsg}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-[#25D366] hover:bg-[#20B858] text-white font-body font-bold text-sm tracking-widest uppercase px-7 py-4 transition-colors duration-200 w-full justify-center"
            >
              <FaWhatsapp size={20} />
              Enviar Mensaje por WhatsApp
            </a>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative"
          >
            <div className="border-2 border-[#C8860A]/20 overflow-hidden">
              <iframe
                src="https://maps.google.com/maps?q=3H59%2BPHQ+Panama&output=embed"
                width="100%"
                height="420"
                style={{ border: 0, display: 'block', filter: 'invert(90%) hue-rotate(180deg)' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación Taller Líder"
              />
            </div>
            {/* Gold corners */}
            <div className="absolute -top-2 -right-2 w-8 h-8 border-t-2 border-r-2 border-[#C8860A]" />
            <div className="absolute -bottom-2 -left-2 w-8 h-8 border-b-2 border-l-2 border-[#C8860A]" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
