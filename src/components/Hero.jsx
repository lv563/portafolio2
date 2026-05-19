import { motion } from 'framer-motion'
import { FiArrowDown, FiDownload, FiMessageCircle, FiGithub, FiLinkedin } from 'react-icons/fi'
import { BsWhatsapp } from 'react-icons/bs'
import { useLanguage } from '../contexts/LanguageContext'
import { useTypewriter } from '../hooks/useTypewriter'
import {
  GITHUB_URL, LINKEDIN_URL, WHATSAPP_URL, CV_PATH, AVATAR_PATH,
} from '../constants/data'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: 'easeOut' },
})

export default function Hero() {
  const { t } = useLanguage()
  const role = useTypewriter(t.hero.roles)

  const scrollToSection = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden grid-bg">
      {/* Ambient orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] animate-float pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-cyan-500/10 rounded-full blur-[100px] animate-float-delayed pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* ── Left: Content ── */}
          <div className="order-2 lg:order-1">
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
            <motion.p {...fadeUp(0.2)} className="text-slate-400 text-lg font-medium mb-2">
              {t.hero.greeting}
            </motion.p>

            {/* Name */}
            <motion.h1
              {...fadeUp(0.3)}
              className="font-heading font-extrabold text-5xl sm:text-6xl lg:text-7xl mb-4 leading-none"
            >
              <span className="gradient-text">{t.hero.name}</span>
            </motion.h1>

            {/* Typewriter role */}
            <motion.div {...fadeUp(0.4)} className="h-10 mb-6">
              <span className="text-xl sm:text-2xl text-slate-300 font-semibold">
                {role}
                <span className="inline-block w-0.5 h-6 bg-blue-400 ml-1 align-middle animate-blink" />
              </span>
            </motion.div>

            {/* Description */}
            <motion.p {...fadeUp(0.5)} className="text-slate-400 text-base sm:text-lg leading-relaxed max-w-xl mb-10">
              {t.hero.description}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div {...fadeUp(0.6)} className="flex flex-wrap gap-3 mb-10">
              <button
                onClick={() => scrollToSection('projects')}
                className="btn-primary"
              >
                {t.hero.cta.projects}
                <FiArrowDown size={16} />
              </button>
              <a href={CV_PATH} download="Luis_Vargas_CV.pdf" className="btn-secondary">
                <FiDownload size={16} />
                {t.hero.cta.cv}
              </a>
              <button
                onClick={() => scrollToSection('contact')}
                className="btn-secondary"
              >
                <FiMessageCircle size={16} />
                {t.hero.cta.contact}
              </button>
            </motion.div>

            {/* Social links */}
            <motion.div {...fadeUp(0.7)} className="flex items-center gap-4">
              {[
                { href: GITHUB_URL,   Icon: FiGithub,   label: 'GitHub'   },
                { href: LINKEDIN_URL, Icon: FiLinkedin,  label: 'LinkedIn' },
                { href: WHATSAPP_URL, Icon: BsWhatsapp,  label: 'WhatsApp' },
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
          </div>

          {/* ── Right: Avatar ── */}
          <div className="order-1 lg:order-2 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
              className="relative"
            >
              {/* Glow ring */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 blur-2xl opacity-20 animate-pulse-slow scale-110" />

              {/* Outer decorative ring */}
              <div className="absolute -inset-4 rounded-full border border-blue-500/20 animate-float" />
              <div className="absolute -inset-8 rounded-full border border-blue-500/10 animate-float-delayed" />

              {/* Avatar container */}
              <motion.div
                className="relative w-60 h-60 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-full"
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              >
                {/* Gradient border */}
                <div className="absolute inset-0 rounded-full gradient-bg p-[2px]">
                  <div className="w-full h-full rounded-full bg-dark-900 p-1">
                    <img
                      src={AVATAR_PATH}
                      alt="Luis Vargas"
                      className="w-full h-full rounded-full object-cover"
                    />
                  </div>
                </div>
              </motion.div>

              {/* Floating badge — experience */}
              <motion.div
                className="absolute -bottom-2 -left-8 glass-card px-4 py-2.5 rounded-xl"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1, duration: 0.5 }}
              >
                <p className="text-xs text-slate-400 leading-none mb-0.5">Experience</p>
                <p className="text-sm font-bold text-white">1+ Years Dev</p>
              </motion.div>

              {/* Floating badge — remote */}
              <motion.div
                className="absolute -top-2 -right-8 glass-card px-4 py-2.5 rounded-xl"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.2, duration: 0.5 }}
              >
                <p className="text-xs text-slate-400 leading-none mb-0.5">Location</p>
                <p className="text-sm font-bold text-white">DR 🌍 Remote</p>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <FiArrowDown className="text-slate-600" size={20} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
