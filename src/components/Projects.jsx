import { motion } from 'framer-motion'
import { FiExternalLink, FiGithub, FiFolder, FiLock } from 'react-icons/fi'
import { useLanguage } from '../contexts/LanguageContext'
import SectionHeader from './ui/SectionHeader'

function ProjectCard({ project, index }) {
  const hasLinks = project.demoUrl || project.githubUrl

  return (
    <motion.div
      className="glass-card rounded-2xl overflow-hidden flex flex-col group"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15, duration: 0.5 }}
      whileHover={{ y: -6 }}
      style={{ transition: 'all 0.3s ease' }}
    >
      {/* Card header gradient bar */}
      <div className="h-1.5 gradient-bg" />

      <div className="p-6 flex flex-col flex-1">
        {/* Top row */}
        <div className="flex items-start justify-between mb-4">
          <div className="w-10 h-10 rounded-xl glass-card flex items-center justify-center border border-blue-500/20">
            <FiFolder size={18} className="text-blue-400" />
          </div>
          <span className="text-xs font-medium px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
            {project.category}
          </span>
        </div>

        {/* Name + tagline */}
        <h3 className="font-heading font-bold text-xl text-white mb-1 group-hover:gradient-text transition-colors">
          {project.name}
        </h3>
        <p className="text-cyan-400 text-xs font-medium mb-3">{project.tagline}</p>

        {/* Description */}
        <p className="text-slate-400 text-sm leading-relaxed flex-1 mb-5">
          {project.description}
        </p>

        {/* Tech chips */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.technologies.map((tech) => (
            <span key={tech} className="tech-chip">{tech}</span>
          ))}
        </div>

        {/* Action buttons — only shown when links exist */}
        {hasLinks ? (
          <div className="flex gap-3 pt-4 border-t border-white/5">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 text-xs font-semibold py-2 rounded-lg gradient-bg text-white hover:opacity-90 transition-opacity"
              >
                <FiExternalLink size={13} />
                Demo
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 text-xs font-semibold py-2 rounded-lg glass-card text-slate-300 hover:text-white hover:border-blue-400/30 transition-all border border-white/10"
              >
                <FiGithub size={13} />
                GitHub
              </a>
            )}
          </div>
        ) : (
          <div className="pt-4 border-t border-white/5">
            <p className="flex items-center gap-1.5 text-xs text-slate-600">
              <FiLock size={11} />
              Private client project
            </p>
          </div>
        )}
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const { t } = useLanguage()
  const { title, subtitle, items } = t.projects

  return (
    <section id="projects" className="section-padding relative" style={{ background: 'rgba(15,23,42,0.4)' }}>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-blue-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader title={title} subtitle={subtitle} />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((project, i) => (
            <ProjectCard key={project.name} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
