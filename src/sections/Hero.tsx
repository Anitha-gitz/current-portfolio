import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowUpRight,
  ArrowDown,
  Database,
  Download,
  Globe,
  Server,
  Sparkles,
} from 'lucide-react'
import {
  heroRoles,
  heroStats,
  heroTechnologies,
  profileMeta,
} from '../data/portfolio'

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' as const },
  },
}

const stackNodes = [
  { label: 'Frontend', tech: 'React · TS · Tailwind', icon: Globe, tone: 'gold' },
  { label: 'Backend', tech: 'Node.js · PHP · Laravel', icon: Server, tone: 'wine' },
  { label: 'Storage', tech: 'MySQL · MongoDB · SQL', icon: Database, tone: 'gold' },
]

function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const resumeHref = `${import.meta.env.BASE_URL}${profileMeta.resumeFile}`

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((current) => (current + 1) % heroRoles.length)
    }, 2500)

    return () => clearInterval(interval)
  }, [])

  return (
    <section className="hero" id="home">
      <div className="hero-container">

        {/* Top information */}
        <motion.div
          className="hero-topline"
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span>PORTFOLIO / 2026</span>

          <span className="hero-availability">
            <span className="availability-dot"></span>
            {profileMeta.availability}
          </span>
        </motion.div>

        {/* Main content */}
        <motion.div
          className="hero-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="hero-heading">
            <motion.p className="hero-greeting" variants={itemVariants}>
              HELLO, I'M {profileMeta.fullName.toUpperCase()}
            </motion.p>

            <motion.h1 variants={itemVariants}>
              Building digital
              <span>experiences.</span>
              <span className="hero-role-line">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={heroRoles[roleIndex]}
                    className="hero-animated-role"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.4 }}
                  >
                    {heroRoles[roleIndex]}
                  </motion.span>
                </AnimatePresence>
                <span className="hero-cursor">|</span>
              </span>
            </motion.h1>

            <div className="hero-actions">
              <motion.a
                href="#projects"
                className="hero-btn primary-btn"
                whileHover={{ y: -3, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
              >
                Explore My Work
                <ArrowUpRight size={16} />
              </motion.a>

              <motion.a
                href={resumeHref}
                download={profileMeta.resumeFile}
                className="hero-btn resume-btn"
                whileHover={{ y: -3, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
              >
                <Download size={15} />
                Download Resume
              </motion.a>

              <motion.a
                href="#contact"
                className="hero-btn secondary-btn"
                whileHover={{ y: -3, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
              >
                Let's Connect
                <ArrowUpRight size={16} />
              </motion.a>
            </div>
          </div>

          {/* Animated Architecture Graphic (replaces repeated bio paragraph) */}
          <motion.div className="hero-graphic-card" variants={itemVariants}>
            <div className="hero-graphic-header">
              <div className="hero-window-dots" aria-hidden="true">
                <span className="dot-wine" />
                <span className="dot-gold" />
                <span className="dot-dim" />
              </div>
              <span className="hero-graphic-title">architecture.pipeline</span>
              <span className="hero-live-pill">LIVE</span>
            </div>

            <div className="hero-code-line">
              <span className="code-kw">const</span> engineer = {'{ '}
              <span className="code-key">focus</span>:{' '}
              <span className="code-str">"clean UI + reliable APIs"</span>
              {' }'}
            </div>

            <div className="hero-pipeline">
              {stackNodes.map((node, index) => {
                const Icon = node.icon
                return (
                  <motion.div
                    key={node.label}
                    className={`pipeline-node ${node.tone}`}
                    animate={{ y: [0, -6, 0] }}
                    transition={{
                      duration: 3 + index * 0.45,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      delay: index * 0.25,
                    }}
                  >
                    <div className="pipeline-node-icon">
                      <Icon size={17} strokeWidth={1.8} />
                    </div>
                    <div>
                      <strong>{node.label}</strong>
                      <span>{node.tech}</span>
                    </div>
                    <span className="pipeline-pulse" />
                  </motion.div>
                )
              })}
            </div>

            <div className="hero-tech-cloud">
              <div className="hero-tech-heading">
                <Sparkles size={13} />
                <span>CORE STACK</span>
              </div>

              <div className="hero-tech-list">
                {heroTechnologies.map((tech, index) => (
                  <motion.span
                    className="hero-tech-tag"
                    key={tech}
                    animate={{ y: [0, -4, 0] }}
                    transition={{
                      duration: 2.6 + index * 0.2,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      delay: index * 0.12,
                    }}
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Divider */}
        <motion.div
          className="hero-divider"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 0.7 }}
          style={{ transformOrigin: 'left' }}
        />

        {/* Statistics */}
        <motion.div
          className="hero-stats"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {heroStats.map((stat) => (
            <motion.div
              className="hero-stat"
              variants={itemVariants}
              key={stat.label}
            >
              <h3>{stat.value}</h3>
              <p>{stat.label}</p>
            </motion.div>
          ))}

          <motion.div className="hero-scroll" variants={itemVariants}>
            <a href="#about">
              <motion.span
                animate={{ y: [0, 6, 0] }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                <ArrowDown size={15} />
              </motion.span>
              SCROLL TO EXPLORE
            </a>
          </motion.div>
        </motion.div>

      </div>
    </section>
  )
}

export default Hero
