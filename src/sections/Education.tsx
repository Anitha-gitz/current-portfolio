import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { BadgeCheck, GraduationCap, MapPin, Trophy } from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'
import { certificatesList, educationList } from '../data/portfolio'

function parsePercent(score: string): number {
  const num = Number.parseFloat(score.replace('%', ''))
  return Number.isFinite(num) ? Math.min(100, Math.max(0, num)) : 0
}

export default function Education() {
  const [activeCertIndex, setActiveCertIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    if (isPaused) return
    const timer = window.setInterval(() => {
      setActiveCertIndex((prev) => (prev + 1) % certificatesList.length)
    }, 3000)

    return () => window.clearInterval(timer)
  }, [isPaused])

  const activeCert = certificatesList[activeCertIndex]
  const isAward = activeCert.tag.includes('PRIZE')

  return (
    <section className="education-section section-padding" id="education">
      <div className="education-container">

        <ScrollReveal>
          <div className="section-label">
            <span>06 / EDUCATION</span>
            <span>ACADEMIC TIMELINE & CERTIFICATES</span>
          </div>
        </ScrollReveal>

        <div className="education-header">
          <ScrollReveal>
            <div>
              <p className="skills-eyebrow">ACADEMIC JOURNEY</p>
              <h2>
                Strong foundations in <span>computing & IT.</span>
              </h2>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <p className="education-intro">
              Postgraduate and undergraduate degrees in Computer Applications
              and Information Technology from Madurai, backed by competition
              honors, industry certifications, and AI developer badges.
            </p>
          </ScrollReveal>
        </div>

        {/* Architectural Vertical Timeline with Score Ring Gauges */}
        <div className="edu-timeline">
          <div className="edu-timeline-spine" aria-hidden="true" />

          {educationList.map((item, index) => {
            const percent = parsePercent(item.score)
            return (
              <ScrollReveal key={item.number} delay={index * 0.08}>
                <article className="edu-milestone">
                  <div className="edu-milestone-year">
                    <span className="edu-milestone-node" aria-hidden="true" />
                    <span className="edu-year-display">{item.period}</span>
                    <span className="education-type-badge">{item.type}</span>
                  </div>

                  <div className="edu-milestone-content">
                    <h3>{item.title}</h3>
                    <p className="education-institution">
                      <GraduationCap
                        size={15}
                        style={{ display: 'inline', verticalAlign: '-2px', marginRight: 6 }}
                      />
                      {item.institution}
                    </p>
                    <span className="education-location">
                      <MapPin size={13} />
                      {item.location}
                    </span>
                    <p className="education-description">{item.description}</p>

                    <div className="edu-tag-line">
                      {item.highlights.map((h) => (
                        <span key={h}>{h}</span>
                      ))}
                    </div>
                  </div>

                  <div className="edu-milestone-score" aria-label={`Score ${item.score}`}>
                    <div
                      className="edu-score-ring"
                      style={{
                        background: `conic-gradient(var(--gold) ${percent}%, rgba(126, 42, 84, 0.28) ${percent}% 100%)`,
                      }}
                    >
                      <div className="edu-score-inner">
                        <strong>{item.score}</strong>
                        <span>SCORE</span>
                      </div>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            )
          })}
        </div>

        {/* Certificates & Achievements — Centered Auto Fade-In/Out Spotlight (3s) */}
        <ScrollReveal delay={0.12}>
          <div className="certificates-block">
            <div className="process-header">
              <span>CERTIFICATES, BADGES & ACHIEVEMENTS</span>
              <p>Showing {activeCertIndex + 1} of {certificatesList.length} · Auto-rotates every 3s</p>
            </div>

            <div
              className="cert-spotlight-stage"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              aria-live="polite"
            >
              <AnimatePresence mode="wait">
                <motion.article
                  key={activeCert.title}
                  className={`cert-spotlight-card ${isAward ? 'certificate-award' : ''}`}
                  initial={{ opacity: 0, y: 14, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -14, scale: 0.97 }}
                  transition={{ duration: 0.45, ease: 'easeInOut' }}
                >
                  <div className="cert-spotlight-icon">
                    {isAward ? <Trophy size={26} /> : <BadgeCheck size={26} />}
                  </div>

                  <span className="cert-spotlight-tag">{activeCert.tag}</span>
                  <h3>{activeCert.title}</h3>
                  <p>{activeCert.issuer}</p>

                  {!isPaused && (
                    <div className="cert-progress-track" aria-hidden="true">
                      <motion.div
                        key={`prog-${activeCertIndex}`}
                        className="cert-progress-fill"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 3, ease: 'linear' }}
                      />
                    </div>
                  )}
                </motion.article>
              </AnimatePresence>

              <div className="cert-spotlight-dots" role="tablist" aria-label="Select certificate">
                {certificatesList.map((cert, idx) => (
                  <button
                    key={cert.title}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeCertIndex}
                    aria-label={`View certificate ${idx + 1}: ${cert.title}`}
                    className={`cert-dot-btn ${idx === activeCertIndex ? 'active' : ''}`}
                    onClick={() => setActiveCertIndex(idx)}
                  />
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>

      </div>
    </section>
  )
}
