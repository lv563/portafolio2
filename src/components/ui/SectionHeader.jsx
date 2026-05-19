import { motion } from 'framer-motion'

export default function SectionHeader({ title, subtitle, light = false }) {
  return (
    <motion.div
      className="text-center mb-16"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <p className="text-blue-400 font-medium text-sm uppercase tracking-widest mb-3">
        {subtitle}
      </p>
      <h2 className={`font-heading font-bold text-3xl sm:text-4xl lg:text-5xl ${light ? 'text-white' : 'gradient-text'}`}>
        {title}
      </h2>
      <div className="mt-4 mx-auto w-16 h-1 rounded-full gradient-bg" />
    </motion.div>
  )
}
