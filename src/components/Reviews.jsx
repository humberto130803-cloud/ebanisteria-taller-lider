import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'
import { FaStar, FaQuoteLeft } from 'react-icons/fa'

export default function Reviews() {
  return (
    <section
      id="testimonios"
      className="relative py-24 overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src={siteConfig.images.testimonials}
          alt=""
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-[#1A1209]/85" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1A1209]/60 to-[#1A1209]/80" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-[#C8860A] font-body text-xs tracking-[0.4em] uppercase mb-3">
            Lo Que Dicen Nuestros Clientes
          </span>
          <h2
            className="font-heading text-[#F5F0E8] font-bold leading-tight mb-4"
            style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}
          >
            Testimonios <span className="text-[#C8860A]">Reales</span>
          </h2>
          <div className="w-16 h-0.5 bg-[#C8860A] mx-auto" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {siteConfig.reviews.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative bg-[#2C2416]/80 backdrop-blur-sm border border-[#C8860A]/20 p-8"
            >
              {/* Quote icon */}
              <FaQuoteLeft className="text-[#C8860A]/30 mb-4" size={30} />

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: review.stars }).map((_, j) => (
                  <FaStar key={j} className="text-[#C8860A]" size={14} />
                ))}
              </div>

              {/* Text */}
              <p className="font-body text-[#D4CBBC] leading-relaxed mb-6 text-base italic">
                "{review.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#C8860A]/20 border border-[#C8860A]/40 flex items-center justify-center">
                  <span className="font-heading text-[#C8860A] font-bold text-sm">
                    {review.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <div className="font-body text-[#F5F0E8] font-semibold text-sm">{review.name}</div>
                  <div className="font-body text-[#D4CBBC]/60 text-xs">{review.role}</div>
                </div>
              </div>

              {/* Accent line */}
              <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-[#C8860A] to-transparent" />
            </motion.div>
          ))}
        </div>

        {/* Google rating badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-10"
        >
          <div className="inline-flex items-center gap-3 bg-[#2C2416]/80 border border-[#C8860A]/30 px-6 py-3">
            <div className="flex gap-1">
              {[1,2,3,4,5].map(j => (
                <FaStar key={j} className="text-[#C8860A]" size={14} />
              ))}
            </div>
            <span className="font-body text-[#D4CBBC] text-sm">
              <strong className="text-[#F5F0E8]">5.0</strong> en Google Reviews
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
