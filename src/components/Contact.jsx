import { motion } from 'framer-motion'
import { FiMail, FiPhone, FiMapPin, FiGlobe, FiGithub } from 'react-icons/fi'
import { BsWhatsapp } from 'react-icons/bs'
import { useLanguage } from '../contexts/LanguageContext'
import { EMAIL, PHONE, GITHUB_URL, WHATSAPP_URL } from '../constants/data'
import SectionHeader from './ui/SectionHeader'
import AnimatedSection from './ui/AnimatedSection'

export default function Contact() {
  const { t } = useLanguage()
  const c = t.contact

  const infoItems = [
    { Icon: FiMail,   label: 'Email',    value: EMAIL,          href: `mailto:${EMAIL}` },
    { Icon: FiPhone,  label: 'WhatsApp', value: PHONE,          href: WHATSAPP_URL       },
    { Icon: FiMapPin, label: 'Location', value: c.location,     href: null               },
    { Icon: FiGlobe,  label: 'Status',   value: c.availability, href: null               },
  ]

  const socials = [
    { Icon: FiGithub,   href: GITHUB_URL,  label: 'GitHub'   },
    { Icon: BsWhatsapp, href: WHATSAPP_URL, label: 'WhatsApp' },
  ]

  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader title={c.title} subtitle={c.subtitle} />

        <AnimatedSection>
          <div className="glass-card rounded-2xl p-8 md:p-12">
            <p className="text-slate-400 leading-relaxed mb-10 text-center max-w-xl mx-auto">
              {c.description}
            </p>

            {/* Info grid */}
            <div className="grid sm:grid-cols-2 gap-5 mb-10">
              {infoItems.map(({ Icon, label, value, href }) => (
                <div key={label} className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.03] border border-white/5">
                  <div className="w-10 h-10 rounded-xl glass-card flex items-center justify-center border border-blue-500/20 shrink-0">
                    <Icon size={16} className="text-blue-400" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 mb-0.5">{label}</p>
                    {href ? (
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-200 text-sm hover:text-blue-400 transition-colors"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="text-slate-200 text-sm">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Social buttons */}
            <div className="flex justify-center gap-4">
              {socials.map(({ Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex items-center gap-2.5 px-5 py-2.5 rounded-xl glass-card text-slate-300 hover:text-blue-400 hover:border-blue-400/40 transition-all text-sm font-medium"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <Icon size={17} />
                  {label}
                </motion.a>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
