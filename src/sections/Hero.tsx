import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, ArrowDown, Download, Sparkles } from 'lucide-react'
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
      staggerChildren: 0.14,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: 'easeOut' as const },
  },
}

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
          </div>

          <motion.div className="hero-description" variants={itemVariants}>
            <p>
              Full Stack Developer with {profileMeta.experienceYears} years of
              production experience delivering end-to-end web applications—from
              responsive UI interfaces to REST APIs and relational/NoSQL
              databases using PHP, Laravel, React.js, and the MERN stack.
            </p>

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
            </div>

            {/* Floating technology labels */}
            <motion.div className="hero-tech-cloud" variants={itemVariants}>
              <div className="hero-tech-heading">
                <Sparkles size={13} />
                <span>CORE FULL-STACK TOOLKIT</span>
              </div>

              <div className="hero-tech-list">
                {heroTechnologies.map((tech, index) => (
                  <motion.span
                    className="hero-tech-tag"
                    key={tech}
                    animate={{ y: [0, -5, 0] }}
                    transition={{
                      duration: 2.5 + index * 0.22,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      delay: index * 0.14,
                    }}
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Divider */}
        <motion.div
          className="hero-divider"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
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
