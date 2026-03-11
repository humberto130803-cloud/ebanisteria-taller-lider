import { siteConfig } from '../siteConfig'
import { FaWhatsapp, FaPhone, FaMapMarkerAlt } from 'react-icons/fa'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-[#0F0A05] border-t border-[#C8860A]/20">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-[#C8860A]">
                <img src="/logo.jpg" alt="Taller Líder" className="w-full h-full object-cover" />
              </div>
              <div>
                <div className="font-heading text-[#C8860A] font-bold text-sm tracking-[0.15em] uppercase">
                  Taller Líder
                </div>
                <div className="font-body text-[#D4CBBC]/60 text-[10px] tracking-[0.2em] uppercase">
                  Ebanistería Fina
                </div>
              </div>
            </div>
            <p className="font-body text-[#D4CBBC]/70 text-sm leading-relaxed max-w-xs">
              Carpintería artesanal de alta calidad en Panamá. Muebles a medida que duran toda la vida.
            </p>
          </div>

          {/* Services list */}
          <div>
            <h4 className="font-heading text-[#F5F0E8] font-semibold text-sm tracking-[0.2em] uppercase mb-5">
              Servicios
            </h4>
            <ul className="space-y-2">
              {siteConfig.services.slice(0, 6).map((s, i) => (
                <li key={i} className="font-body text-[#D4CBBC]/70 text-sm hover:text-[#C8860A] transition-colors duration-200 cursor-default">
                  {s.title}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading text-[#F5F0E8] font-semibold text-sm tracking-[0.2em] uppercase mb-5">
              Contacto
            </h4>
            <ul className="space-y-3">
              <li>
                <a href={`tel:${siteConfig.phone}`} className="flex items-center gap-3 font-body text-[#D4CBBC]/70 hover:text-[#C8860A] text-sm transition-colors duration-200">
                  <FaPhone size={13} className="text-[#C8860A] shrink-0" />
                  {siteConfig.phone}
                </a>
              </li>
              <li>
                <a href={siteConfig.whatsappMsg} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 font-body text-[#D4CBBC]/70 hover:text-[#C8860A] text-sm transition-colors duration-200">
                  <FaWhatsapp size={15} className="text-[#C8860A] shrink-0" />
                  WhatsApp: +507 6596-5453
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 font-body text-[#D4CBBC]/70 text-sm">
                  <FaMapMarkerAlt size={13} className="text-[#C8860A] shrink-0 mt-0.5" />
                  {siteConfig.address}
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-[#C8860A]/10 pt-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="font-body text-[#D4CBBC]/40 text-xs text-center">
              © {year} Ebanistería Taller Líder. Todos los derechos reservados.
            </p>
            <p className="font-body text-[#D4CBBC]/40 text-xs text-center">
              Desarrollado por{' '}
              <a
                href="https://axiomsais.org"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#C8860A]/70 hover:text-[#C8860A] transition-colors duration-200"
              >
                Axiom Software &amp; AI Solutions
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
