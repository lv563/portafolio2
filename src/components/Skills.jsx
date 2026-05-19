import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  SiReact, SiVuedotjs, SiAngular, SiJavascript, SiHtml5, SiCss,
  SiIonic, SiTailwindcss, SiDotnet, SiPostgresql, SiNodedotjs,
  SiPostman, SiGit, SiGithub, SiVite,
} from 'react-icons/si'
import { useLanguage } from '../contexts/LanguageContext'
import { skills } from '../constants/data'
import SectionHeader from './ui/SectionHeader'

const ICON_MAP = {
  SiReact, SiVuedotjs, SiAngular, SiJavascript, SiHtml5,
  SiCss3: SiCss,
  SiIonic, SiTailwindcss, SiDotnet, SiPostgresql, SiNodedotjs,
  SiPostman, SiGit, SiGithub, SiVite,
}

function SkillCard({ skill, index }) {
  const Icon = ICON_MAP[skill.iconKey]

  return (
    <motion.div
      className="glass-card glass-card-hover rounded-xl p-4 flex flex-col items-center gap-2.5 cursor-default"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      whileHover={{ scale: 1.05 }}
    >
      <div
        className="w-10 h-10 flex items-center justify-center rounded-lg"
        style={{ background: `${skill.color}15` }}
      >
        {Icon ? (
          <Icon size={24} style={{ color: skill.color }} />
        ) : (
          <span className="text-xs font-bold" style={{ color: skill.color }}>
            {skill.name.substring(0, 3)}
          </span>
        )}
      </div>
      <span className="text-slate-300 text-xs font-medium text-center leading-tight">
        {skill.name}
      </span>
    </motion.div>
  )
}

export default function Skills() {
  const { t } = useLanguage()
  const { title, subtitle, categories } = t.skills
  const [activeTab, setActiveTab] = useState('frontend')

  const tabs = [
    { key: 'frontend', label: categories.frontend },
    { key: 'backend',  label: categories.backend  },
    { key: 'tools',    label: categories.tools    },
  ]

  return (
    <section id="skills" className="section-padding relative" style={{ background: 'rgba(15,23,42,0.4)' }}>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-cyan-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader title={title} subtitle={subtitle} />

        {/* Tabs */}
        <div className="flex justify-center mb-10">
          <div className="flex gap-1 p-1 glass-card rounded-xl w-full sm:w-auto">
            {tabs.map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`flex-1 sm:flex-none px-3 sm:px-5 py-2 sm:py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                  activeTab === key
                    ? 'gradient-bg text-white shadow-lg shadow-blue-500/20'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Skill grid */}
        <motion.div
          key={activeTab}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          {skills[activeTab].map((skill, i) => (
            <SkillCard key={skill.name} skill={skill} index={i} />
          ))}
        </motion.div>

        {/* All skills compact overview */}
        <motion.div
          className="mt-14 glass-card rounded-2xl p-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <p className="text-slate-400 text-sm text-center mb-4">All Technologies</p>
          <div className="flex flex-wrap justify-center gap-2">
            {[...skills.frontend, ...skills.backend, ...skills.tools].map((s) => (
              <span key={s.name} className="tech-chip">{s.name}</span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
