import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiMail, FiPhone, FiMapPin, FiGlobe, FiSend, FiGithub, FiLinkedin } from 'react-icons/fi'
import { BsWhatsapp } from 'react-icons/bs'
import { useLanguage } from '../contexts/LanguageContext'
import { EMAIL, PHONE, GITHUB_URL, LINKEDIN_URL, WHATSAPP_URL } from '../constants/data'
import SectionHeader from './ui/SectionHeader'
import AnimatedSection from './ui/AnimatedSection'

export default function Contact() {
  const { t } = useLanguage()
  const c = t.contact

  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = (e) =>
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio Contact — ${form.name}`)
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)
    window.open(`mailto:${EMAIL}?subject=${subject}&body=${body}`)
    setSent(true)
    setTimeout(() => setSent(false), 4000)
  }

  const infoItems = [
    { Icon: FiMail,    label: 'Email',    value: EMAIL,      href: `mailto:${EMAIL}` },
    { Icon: FiPhone,   label: 'WhatsApp', value: PHONE,      href: WHATSAPP_URL      },
    { Icon: FiMapPin,  label: 'Location', value: c.location, href: null              },
    { Icon: FiGlobe,   label: 'Status',   value: c.availability, href: null          },
  ]

  const socials = [
    { Icon: FiGithub,   href: GITHUB_URL,   label: 'GitHub'   },
    { Icon: FiLinkedin, href: LINKEDIN_URL,  label: 'LinkedIn' },
    { Icon: BsWhatsapp, href: WHATSAPP_URL,  label: 'WhatsApp' },
  ]

  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader title={c.title} subtitle={c.subtitle} />

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Left: Info */}
          <AnimatedSection>
            <p className="text-slate-400 leading-relaxed mb-8">{c.description}</p>

            <div className="space-y-4 mb-8">
              {infoItems.map(({ Icon, label, value, href }) => (
                <div key={label} className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl glass-card flex items-center justify-center border border-blue-500/20 shrink-0">
                    <Icon size={16} className="text-blue-400" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 mb-0.5">{label}</p>
                    {href ? (
                      <a href={href} target="_blank" rel="noopener noreferrer" className="text-slate-200 text-sm hover:text-blue-400 transition-colors">
                        {value}
                      </a>
                    ) : (
                      <p className="text-slate-200 text-sm">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Social row */}
            <div className="flex gap-3">
              {socials.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-11 h-11 rounded-xl glass-card flex items-center justify-center text-slate-400 hover:text-blue-400 hover:border-blue-400/40 transition-all hover:scale-110"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </AnimatedSection>

          {/* Right: Form */}
          <AnimatedSection delay={0.2}>
            <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-7 space-y-4">
              <div>
                <label className="text-xs text-slate-400 mb-1.5 block">{c.form.name}</label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder={c.form.placeholder.name}
                  required
                  className="w-full bg-dark-800/60 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/20 transition-all"
                />
              </div>
              <div>
                <label className="text-xs text-slate-400 mb-1.5 block">{c.form.email}</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder={c.form.placeholder.email}
                  required
                  className="w-full bg-dark-800/60 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/20 transition-all"
                />
              </div>
              <div>
                <label className="text-xs text-slate-400 mb-1.5 block">{c.form.message}</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder={c.form.placeholder.message}
                  required
                  rows={5}
                  className="w-full bg-dark-800/60 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/20 transition-all resize-none"
                />
              </div>

              <motion.button
                type="submit"
                className="w-full btn-primary justify-center py-3"
                whileTap={{ scale: 0.97 }}
              >
                {sent ? '✓ Sent!' : (
                  <>
                    <FiSend size={15} />
                    {c.form.send}
                  </>
                )}
              </motion.button>
            </form>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
