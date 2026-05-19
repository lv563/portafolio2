import { motion } from 'framer-motion'
import { useLanguage } from '../contexts/LanguageContext'
import SectionHeader from './ui/SectionHeader'
import AnimatedSection from './ui/AnimatedSection'

export default function About() {
  const { t } = useLanguage()
  const { title, subtitle, bio, highlights } = t.about

  return (
    <section id="about" className="section-padding relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader title={title} subtitle={subtitle} />

        <div className="grid lg:grid-cols-2 gap-14 items-center">
          {/* Left: Bio */}
          <AnimatedSection>
            <div className="space-y-5">
              {bio.map((paragraph, i) => (
                <p key={i} className="text-slate-400 leading-relaxed text-[0.95rem]">
                  {paragraph}
                </p>
              ))}

              {/* Location + availability pills */}
              <div className="flex flex-wrap gap-3 pt-2">
                {[
                  '📍 Santo Domingo, DR',
                  '🌐 Remote Worldwide',
                  '🇬🇧 English B2',
                  '🇪🇸 Spanish Native',
                ].map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-medium px-3 py-1.5 rounded-full glass-card text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </AnimatedSection>

          {/* Right: Stats */}
          <AnimatedSection delay={0.2}>
            <div className="grid grid-cols-2 gap-5">
              {highlights.map(({ label, description }, i) => (
                <motion.div
                  key={label}
                  className="glass-card glass-card-hover rounded-2xl p-6 text-center"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 + 0.3, duration: 0.5 }}
                >
                  <p className="font-heading font-extrabold text-4xl gradient-text mb-1">
                    {label}
                  </p>
                  <p className="text-slate-400 text-sm">{description}</p>
                </motion.div>
              ))}
            </div>

            {/* Mindset card */}
            <motion.div
              className="mt-5 glass-card rounded-2xl p-5 border-l-4 border-blue-500"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
            >
              <p className="text-blue-400 font-semibold text-sm mb-1">My Approach</p>
              <p className="text-slate-300 text-sm leading-relaxed">
                Clean code · Modern design · Real business value — delivered on time.
              </p>
            </motion.div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
