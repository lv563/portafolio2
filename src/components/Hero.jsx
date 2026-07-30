import { motion } from 'framer-motion'
import { FiArrowDown, FiDownload, FiMessageCircle, FiGithub } from 'react-icons/fi'
import { BsWhatsapp } from 'react-icons/bs'
import { useLanguage } from '../contexts/LanguageContext'
import { useTypewriter } from '../hooks/useTypewriter'
import { GITHUB_URL, WHATSAPP_URL, CV_PATH_EN, CV_PATH_ES } from '../constants/data'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: 'easeOut' },
})

export default function Hero() {
  const { t, lang } = useLanguage()
  const role = useTypewriter(t.hero.roles)
  const cvPath = lang === 'es' ? CV_PATH_ES : CV_PATH_EN

  const scrollToSection = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden grid-bg">
      {/* Ambient orbs */}
      <div className="absolute top-1/4 left-1/4 w-64 sm:w-96 h-64 sm:h-96 bg-blue-600/10 rounded-full blur-[120px] animate-float pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-56 sm:w-80 h-56 sm:h-80 bg-cyan-500/10 rounded-full blur-[100px] animate-float-delayed pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] sm:w-[600px] h-[400px] sm:h-[600px] bg-blue-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 sm:py-20 w-full text-center">

        {/* Available badge */}
        <motion.div {...fadeUp(0.1)} className="inline-flex items-center gap-2 mb-6">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
          </span>
          <span className="text-xs text-emerald-400 font-medium tracking-wide">
            {t.hero.badge}
          </span>
        </motion.div>

        {/* Greeting */}
        <motion.p {...fadeUp(0.2)} className="text-slate-400 text-base sm:text-lg font-medium mb-2">
          {t.hero.greeting}
        </motion.p>

        {/* Name */}
        <motion.h1
          {...fadeUp(0.3)}
          className="font-heading font-extrabold text-5xl sm:text-6xl lg:text-8xl mb-5 leading-none"
        >
          <span className="gradient-text">{t.hero.name}</span>
        </motion.h1>

        {/* Typewriter role */}
        <motion.div {...fadeUp(0.4)} className="h-9 sm:h-10 mb-6">
          <span className="text-lg sm:text-2xl text-slate-300 font-semibold">
            {role}
            <span className="inline-block w-0.5 h-5 sm:h-6 bg-blue-400 ml-1 align-middle animate-blink" />
          </span>
        </motion.div>

        {/* Description */}
        <motion.p
          {...fadeUp(0.5)}
          className="text-slate-400 text-sm sm:text-lg leading-relaxed max-w-2xl mx-auto mb-10"
        >
          {t.hero.description}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div {...fadeUp(0.6)} className="flex flex-wrap justify-center gap-3 mb-10">
          <button onClick={() => scrollToSection('projects')} className="btn-primary">
            {t.hero.cta.projects}
            <FiArrowDown size={15} />
          </button>
          <a href={cvPath} download={`Luis_Vargas_Vizcaino_CV_${lang.toUpperCase()}.pdf`} className="btn-secondary">
            <FiDownload size={15} />
            {t.hero.cta.cv}
          </a>
          <button onClick={() => scrollToSection('contact')} className="btn-secondary">
            <FiMessageCircle size={15} />
            {t.hero.cta.contact}
          </button>
        </motion.div>

        {/* Social links */}
        <motion.div {...fadeUp(0.7)} className="flex items-center justify-center gap-4">
          {[
            { href: GITHUB_URL,   Icon: FiGithub,  label: 'GitHub'   },
            { href: WHATSAPP_URL, Icon: BsWhatsapp, label: 'WhatsApp' },
          ].map(({ href, Icon, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-slate-400 hover:text-blue-400 hover:border-blue-400/40 transition-all hover:scale-110"
            >
              <Icon size={18} />
            </a>
          ))}
          <span className="text-slate-600 text-sm ml-1">lv563</span>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="hidden sm:flex flex-col items-center gap-2 mt-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
            <FiArrowDown className="text-slate-600" size={20} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
