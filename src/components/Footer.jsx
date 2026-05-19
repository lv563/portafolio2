import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import { BsWhatsapp } from 'react-icons/bs'
import { useLanguage } from '../contexts/LanguageContext'
import { GITHUB_URL, LINKEDIN_URL, WHATSAPP_URL, EMAIL } from '../constants/data'

const NAV_KEYS = ['about', 'skills', 'experience', 'projects', 'services', 'contact']

export default function Footer() {
  const { t } = useLanguage()

  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <footer className="border-t border-white/5 bg-dark-950/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid sm:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <p className="font-heading font-extrabold text-2xl gradient-text mb-2">
              Luis Vargas
            </p>
            <p className="text-slate-500 text-sm leading-relaxed max-w-xs">
              Full Stack Developer · Santo Domingo, DR · Available for remote work worldwide.
            </p>
          </div>

          {/* Nav */}
          <div>
            <p className="text-slate-300 font-semibold text-sm mb-4">Navigation</p>
            <ul className="space-y-2">
              {NAV_KEYS.map((key) => (
                <li key={key}>
                  <button
                    onClick={() => scrollTo(key)}
                    className="text-slate-500 hover:text-blue-400 text-sm transition-colors capitalize"
                  >
                    {t.nav[key]}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-slate-300 font-semibold text-sm mb-4">Connect</p>
            <div className="flex gap-3 mb-4">
              {[
                { href: GITHUB_URL,   Icon: FiGithub,   label: 'GitHub'   },
                { href: LINKEDIN_URL, Icon: FiLinkedin,  label: 'LinkedIn' },
                { href: WHATSAPP_URL, Icon: BsWhatsapp,  label: 'WhatsApp' },
                { href: `mailto:${EMAIL}`, Icon: FiMail, label: 'Email'   },
              ].map(({ href, Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-lg glass-card flex items-center justify-center text-slate-500 hover:text-blue-400 hover:border-blue-400/30 transition-all"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
            <p className="text-slate-600 text-xs">{EMAIL}</p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-slate-600 text-xs">
            © {new Date().getFullYear()} Luis Vargas. All rights reserved.
          </p>
          <p className="text-slate-600 text-xs">
            Built with React + Vite + TailwindCSS
          </p>
        </div>
      </div>
    </footer>
  )
}
