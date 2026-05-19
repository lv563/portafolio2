import { motion } from 'framer-motion'
import { FiStar } from 'react-icons/fi'
import { useLanguage } from '../contexts/LanguageContext'
import SectionHeader from './ui/SectionHeader'

const AVATAR_COLORS = [
  'from-blue-500 to-cyan-500',
  'from-purple-500 to-pink-500',
  'from-emerald-500 to-teal-500',
  'from-orange-500 to-red-500',
]

function TestimonialCard({ item, index }) {
  return (
    <motion.div
      className="glass-card glass-card-hover rounded-2xl p-6 flex flex-col gap-4"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
    >
      {/* Stars */}
      <div className="flex gap-1">
        {Array.from({ length: item.stars }).map((_, i) => (
          <FiStar key={i} size={14} className="text-yellow-400 fill-yellow-400" />
        ))}
      </div>

      {/* Quote */}
      <p className="text-slate-300 text-sm leading-relaxed flex-1 italic">
        "{item.text}"
      </p>

      {/* Author */}
      <div className="flex items-center gap-3 pt-3 border-t border-white/5">
        <div className={`w-9 h-9 rounded-full bg-gradient-to-r ${AVATAR_COLORS[index % 4]} flex items-center justify-center text-white text-xs font-bold shrink-0`}>
          {item.avatar}
        </div>
        <div>
          <p className="text-white text-sm font-semibold">{item.name}</p>
          <p className="text-slate-500 text-xs">{item.role}</p>
        </div>
      </div>
    </motion.div>
  )
}

export default function Testimonials() {
  const { t } = useLanguage()
  const { title, subtitle, items } = t.testimonials

  return (
    <section className="section-padding relative" style={{ background: 'rgba(15,23,42,0.4)' }}>
      <div className="absolute top-0 left-0 w-80 h-80 bg-blue-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader title={title} subtitle={subtitle} />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((item, i) => (
            <TestimonialCard key={item.name} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
