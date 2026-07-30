import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiMenu, FiX, FiDownload } from 'react-icons/fi'
import { useLanguage } from '../contexts/LanguageContext'
import { CV_PATH_EN, CV_PATH_ES } from '../constants/data'

const NAV_KEYS = ['about', 'skills', 'experience', 'projects', 'services', 'contact']

export default function Navbar() {
  const { t, lang, toggleLanguage } = useLanguage()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const cvPath = lang === 'es' ? CV_PATH_ES : CV_PATH_EN
  const cvFilename = `Luis_Vargas_Vizcaino_CV_${lang.toUpperCase()}.pdf`

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMobileOpen(false)
  }

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-dark-900/90 backdrop-blur-xl border-b border-white/5 shadow-lg shadow-black/20'
          : 'bg-transparent'
      }`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="font-heading font-bold text-xl gradient-text hover:opacity-80 transition-opacity"
          >
            LV<span className="text-blue-400">.</span>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-7">
            {NAV_KEYS.map((key) => (
              <button
                key={key}
                onClick={() => scrollTo(key)}
                className="text-slate-400 hover:text-white text-sm font-medium transition-colors hover:text-blue-400"
              >
                {t.nav[key]}
              </button>
            ))}
          </nav>

          {/* Actions */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Language Toggle */}
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-full border border-white/10 hover:border-blue-400/40 transition-colors"
            >
              <span className={lang === 'en' ? 'text-blue-400' : 'text-slate-500'}>EN</span>
              <span className="text-slate-600">|</span>
              <span className={lang === 'es' ? 'text-blue-400' : 'text-slate-500'}>ES</span>
            </button>

            {/* CV Download */}
            <a
              href={cvPath}
              download={cvFilename}
              className="flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-lg gradient-bg text-white hover:opacity-90 hover:shadow-lg hover:shadow-blue-500/25 transition-all"
            >
              <FiDownload size={14} />
              {t.nav.downloadCV}
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden text-slate-300 hover:text-white p-2"
          >
            {mobileOpen ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="lg:hidden bg-dark-900/95 backdrop-blur-xl border-b border-white/5"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="px-4 py-4 flex flex-col gap-3">
              {NAV_KEYS.map((key) => (
                <button
                  key={key}
                  onClick={() => scrollTo(key)}
                  className="text-left text-slate-300 hover:text-blue-400 text-sm font-medium py-2 border-b border-white/5 transition-colors"
                >
                  {t.nav[key]}
                </button>
              ))}
              <div className="flex items-center gap-3 pt-2">
                <button
                  onClick={toggleLanguage}
                  className="flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-full border border-white/10"
                >
                  <span className={lang === 'en' ? 'text-blue-400' : 'text-slate-500'}>EN</span>
                  <span className="text-slate-600">|</span>
                  <span className={lang === 'es' ? 'text-blue-400' : 'text-slate-500'}>ES</span>
                </button>
                <a
                  href={cvPath}
                  download={cvFilename}
                  className="flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-lg gradient-bg text-white"
                >
                  <FiDownload size={14} />
                  {t.nav.downloadCV}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
