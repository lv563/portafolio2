import { motion } from 'framer-motion'
import { FiLayout, FiGlobe, FiCode, FiZap, FiCheck } from 'react-icons/fi'
import { useLanguage } from '../contexts/LanguageContext'
import SectionHeader from './ui/SectionHeader'

const ICON_MAP = { FiLayout, FiGlobe, FiCode, FiZap }

function ServiceCard({ service, index }) {
  const Icon = ICON_MAP[service.icon] || FiCode

  return (
    <motion.div
      className="glass-card glass-card-hover rounded-2xl p-7 group"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
    >
      {/* Icon */}
      <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-blue-500/20">
        <Icon size={22} className="text-white" />
      </div>

      <h3 className="font-heading font-bold text-lg text-white mb-2">{service.title}</h3>
      <p className="text-slate-400 text-sm leading-relaxed mb-5">{service.description}</p>

      <ul className="space-y-2">
        {service.features.map((feature) => (
          <li key={feature} className="flex items-center gap-2 text-sm text-slate-300">
            <FiCheck size={14} className="text-cyan-400 shrink-0" />
            {feature}
          </li>
        ))}
      </ul>
    </motion.div>
  )
}

export default function Services() {
  const { t } = useLanguage()
  const { title, subtitle, items } = t.services

  return (
    <section id="services" className="section-padding relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader title={title} subtitle={subtitle} />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
