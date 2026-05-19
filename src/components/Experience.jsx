import { motion } from 'framer-motion'
import { FiBriefcase } from 'react-icons/fi'
import { useLanguage } from '../contexts/LanguageContext'
import SectionHeader from './ui/SectionHeader'

export default function Experience() {
  const { t } = useLanguage()
  const { title, subtitle, items } = t.experience

  return (
    <section id="experience" className="section-padding relative overflow-hidden">
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-blue-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader title={title} subtitle={subtitle} />

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500/50 via-cyan-500/30 to-transparent hidden sm:block" />

          <div className="space-y-8">
            {items.map((item, i) => (
              <motion.div
                key={i}
                className="flex gap-6"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                {/* Timeline dot */}
                <div className="hidden sm:flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full glass-card flex items-center justify-center shrink-0 border border-blue-500/30 mt-1">
                    <FiBriefcase size={18} className="text-blue-400" />
                  </div>
                </div>

                {/* Card */}
                <div className="flex-1 glass-card glass-card-hover rounded-2xl p-6">
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                    <div>
                      <h3 className="font-heading font-bold text-white text-lg leading-tight">
                        {item.role}
                      </h3>
                      <p className="gradient-text font-semibold text-sm mt-0.5">
                        {item.company}
                      </p>
                    </div>
                    <span className="text-xs text-slate-500 bg-slate-800/60 px-3 py-1 rounded-full whitespace-nowrap">
                      {item.period}
                    </span>
                  </div>

                  <p className="text-slate-400 text-sm leading-relaxed mb-4">
                    {item.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {item.technologies.map((tech) => (
                      <span key={tech} className="tech-chip">{tech}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
