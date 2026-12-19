import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  AlertTriangle,
  CalendarDays,
  CheckCircle2,
  Layers,
  MapPin,
} from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'
import {
  developmentProcess,
  experienceList,
  experienceSectors,
} from '../data/portfolio'

function Experience() {
  const [activeSectorId, setActiveSectorId] = useState(experienceSectors[0].id)
  const activeSector =
    experienceSectors.find((s) => s.id === activeSectorId) ?? experienceSectors[0]

  return (
    <section className="experience-section section-padding" id="experience">
      <div className="experience-container">

        <ScrollReveal>
          <div className="section-label">
            <span>02 / EXPERIENCE</span>
            <span>MY PROFESSIONAL JOURNEY</span>
          </div>
        </ScrollReveal>

        <div className="experience-heading">
          <ScrollReveal>
            <div>
              <p className="experience-eyebrow">WHERE I'VE WORKED</p>
              <h2>
                Delivering <span>production software.</span>
              </h2>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <p className="experience-intro">
              Building client-facing web platforms, structuring reliable backend
              APIs, and solving real technical challenges across 7 business sectors.
            </p>
          </ScrollReveal>
        </div>

        {experienceList.map((exp) => (
          <ScrollReveal delay={0.1} key={exp.company}>
            <div className="experience-modern-layout">
              {/* Left Summary Column */}
              <div className="experience-summary-col">
                <div className="experience-date">
                  <CalendarDays size={14} />
                  <span>{exp.period}</span>
                </div>

                <h3>{exp.role}</h3>
                <h4>{exp.company}</h4>

                <div className="experience-location">
                  <MapPin size={14} />
                  <span>{exp.location}</span>
                </div>
                <div className="experience-tech-logos">
                  {[
                    { name: 'HTML5', icon: 'html5' },
                    { name: 'CSS3', icon: 'css' },
                    { name: 'JavaScript', icon: 'javascript' },
                    { name: 'PHP', icon: 'php' },
                    { name: 'Laravel', icon: 'laravel' },
                    { name: 'React', icon: 'react' },
                    { name: 'Node.js', icon: 'nodedotjs' },
                    { name: 'MongoDB', icon: 'mongodb' },
                    { name: 'SQL', icon: 'mysql' },
                    { name: 'Tailwind CSS', icon: 'tailwindcss' },
                    {name: 'claude', icon: 'claude'}
                  ].map((tech) => (
                    <div className="experience-tech-logo" key={tech.name}>
                      <img
                        src={`https://cdn.simpleicons.org/${tech.icon}`}
                        alt={tech.name}
                        title={tech.name}
                      />
                      <span>{tech.name}</span>
                    </div>
                  ))}
                </div>
                <div className="experience-highlights compact-stats">
                  {exp.highlights.map((highlight) => (
                    <div key={highlight.label}>
                      <strong>{highlight.value}</strong>
                      <span>{highlight.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Structured Impact Column */}
              <div className="experience-impact-col">
                <p className="experience-lead-summary">{exp.description}</p>

                <div className="experience-impact-list">
                  {exp.responsibilities.map((item, idx) => {
                    const [heading, ...rest] = item.split(': ')
                    const body = rest.join(': ')
                    return (
                      <div className="experience-impact-row" key={item}>
                        <span className="impact-index">0{idx + 1}</span>
                        <p>
                          {body ? (
                            <>
                              <strong>{heading}:</strong> {body}
                            </>
                          ) : (
                            item
                          )}
                        </p>
                      </div>
                    )
                  })}
                </div>

                <div className="experience-tech">
                  {exp.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>
        ))}

        {/* Deep Technical Sector Breakdown (technologies removed at bottom as requested) */}
        <ScrollReveal delay={0.12}>
          <div className="sectors-wrapper">
            <div className="process-header">
              <span>INDUSTRY SECTORS · TECHNICAL DEEP DIVE</span>
              <p>Select a sector to view architecture, challenge faced, and solution delivered</p>
            </div>

            <div
              className="sector-tabs"
              role="tablist"
              aria-label="Filter experience sectors"
            >
              {experienceSectors.map((sector) => (
                <button
                  key={sector.id}
                  type="button"
                  role="tab"
                  aria-selected={activeSectorId === sector.id}
                  className={`sector-tab-btn ${activeSectorId === sector.id ? 'active' : ''}`}
                  onClick={() => setActiveSectorId(sector.id)}
                >
                  <span className="sector-tab-num">{sector.number}</span>
                  <span>{sector.shortLabel}</span>
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.article
                key={activeSector.id}
                className="sector-detail-panel"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24 }}
              >
                <div className="sector-detail-header">
                  <div>
                    <span className="sector-badge">
                      SECTOR {activeSector.number} · {activeSector.domainFocus.toUpperCase()}
                    </span>
                    <h3>{activeSector.title}</h3>
                  </div>
                </div>

                <p className="sector-explanation">{activeSector.explanation}</p>

                <div className="sector-architecture">
                  <div className="sector-sub-title">
                    <Layers size={14} />
                    <span>CONCEPTUAL & TECHNICAL ARCHITECTURE</span>
                  </div>
                  <ul>
                    {activeSector.architecture.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>

                <div className="sector-ps-grid">
                  <div className="sector-ps-card problem">
                    <div className="sector-ps-head">
                      <AlertTriangle size={15} />
                      <span>PROBLEM FACED</span>
                    </div>
                    <p>{activeSector.problem}</p>
                  </div>

                  <div className="sector-ps-card solution">
                    <div className="sector-ps-head">
                      <CheckCircle2 size={15} />
                      <span>SOLUTION DELIVERED</span>
                    </div>
                    <p>{activeSector.solution}</p>
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </ScrollReveal>

        {/* Full-stack web development process */}
        <ScrollReveal delay={0.15}>
          <div className="process-wrapper">
            <div className="process-header">
              <span>HOW I WORK · FULL-STACK DEVELOPMENT PROCESS</span>
              <p>From client analysis to debugged, SEO-ready deployment</p>
            </div>

            <div className="process-grid">
              {developmentProcess.map((item) => (
                <article className="process-card" key={item.step}>
                  <span className="process-step-num">{item.step}</span>
                  <h5>{item.title}</h5>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </ScrollReveal>

      </div>
    </section>
  )
}

export default Experience
