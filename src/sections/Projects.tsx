import { useRef, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  BriefcaseBusiness,
  Building2,
  Cake,
  CalendarDays,
  Car,
  CheckSquare,
  ChevronDown,
  Code2,
  Globe,
  Lock,
  MonitorCog,
  Paintbrush,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
} from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'
import {
  academicProjects,
  learningProjects,
  projectFilters,
  projects,
} from '../data/portfolio'

const iconMap = {
  building: Building2,
  shopping: ShoppingBag,
  paintbrush: Paintbrush,
  briefcase: BriefcaseBusiness,
  monitor: MonitorCog,
}

const academicIconMap = {
  smartphone: Smartphone,
  shield: ShieldCheck,
  cake: Cake,
  checksquare: CheckSquare,
  car: Car,
}

const learningIconMap = {
  bot: Bot,
  lock: Lock,
  globe: Globe,
}

interface ProjectsProps {
  activeFilter: string
  onFilterChange: (filter: string) => void
  activeProjectName: string | null
  onToggleProject: (name: string) => void
}

export default function Projects({
  activeFilter,
  onFilterChange,
  activeProjectName,
  onToggleProject,
}: ProjectsProps) {
  const railRef = useRef<HTMLDivElement | null>(null)

  const visibleProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((p) => p.stackGroup === activeFilter)

  const scrollRail = (direction: 'left' | 'right') => {
    const el = railRef.current
    if (!el) return
    const delta = direction === 'right' ? 400 : -400
    el.scrollBy({ left: delta, behavior: 'smooth' })
  }

    useEffect(() => {
    const rail = railRef.current
    if (!rail) return

    let animationFrame: number
    let position = 0
    let lastTime = 0
    let isPaused = false

    const speed = 40

    const track = rail.querySelector('.academic-project-track') as HTMLDivElement
    if (!track) return

    const animate = (time: number) => {
      if (!lastTime) lastTime = time

      const delta = time - lastTime
      lastTime = time

      if (!isPaused) {
        position += (speed * delta) / 1000

        const loopWidth = track.scrollWidth / 2

        if (position >= loopWidth) {
          position = 0
        }

        track.style.transform = `translateX(-${position}px)`
      }

      animationFrame = requestAnimationFrame(animate)
    }

    animationFrame = requestAnimationFrame(animate)

    const pause = () => {
      isPaused = true
    }

    const resume = () => {
      isPaused = false
      lastTime = 0
    }

    rail.addEventListener('mouseenter', pause)
    rail.addEventListener('mouseleave', resume)

    return () => {
      cancelAnimationFrame(animationFrame)
      rail.removeEventListener('mouseenter', pause)
      rail.removeEventListener('mouseleave', resume)
    }
  }, [])

  return (
    <section className="section-padding projects-section" id="projects">
      <div className="projects-container">

        <ScrollReveal>
          <div className="section-label">
            <span>05 / PROJECTS</span>
            <span>CLIENT · ACADEMIC · LEARNING</span>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div className="projects-heading">
            <div className="projects-heading-top">
              <div>
                <h2>
                  Projects & <span>Work.</span>
                </h2>
                <p>
                  Production client applications across Laravel and MERN,
                  a horizontal scrolling showcase for academic & internship
                  builds, and self-directed learning experiments.
                </p>
              </div>

              <div className="projects-filter-bar" role="tablist" aria-label="Filter projects by stack">
                {projectFilters.map((filter) => (
                  <button
                    key={filter}
                    type="button"
                    role="tab"
                    aria-selected={activeFilter === filter}
                    className={`project-filter-btn ${activeFilter === filter ? 'active' : ''}`}
                    onClick={() => onFilterChange(filter)}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Client & Personal Key Projects Accordion */}
        <div className="projects-accordion">
          {visibleProjects.map((project) => {
            const isOpen = activeProjectName === project.name
            const ProjectIcon = iconMap[project.iconName]

            return (
              <motion.article
                key={project.number}
                className={`project-accordion-item ${isOpen ? 'active' : ''}`}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.35 }}
              >
                <button
                  className="project-accordion-trigger"
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => onToggleProject(project.name)}
                >
                  <span className="project-row-number">
                    {project.number}
                  </span>

                  <span className="project-row-icon">
                    <ProjectIcon size={21} strokeWidth={1.6} />
                  </span>

                  <span className="project-row-content">
                    <span className="project-row-title">
                      {project.name}
                    </span>
                    <span className="project-row-summary">
                      {project.summary}
                    </span>
                    <span className="project-row-technologies">
                      {project.technologies.join(' · ')}
                    </span>
                  </span>

                  <span className="project-row-arrow">
                    <ChevronDown
                      size={21}
                      className={isOpen ? 'rotated' : ''}
                    />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      className="project-expanded-wrapper"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{
                        height: { duration: 0.38, ease: 'easeInOut' },
                        opacity: { duration: 0.24 },
                      }}
                    >
                      <div className="project-expanded-content">
                        <div className="project-expanded-label">
                          <Code2 size={16} />
                          ABOUT THE PROJECT
                        </div>

                        <div className="project-meta-strip">
                          <div className="project-meta-item">
                            <span>ROLE</span>
                            <strong>{project.role}</strong>
                          </div>
                          <div className="project-meta-item">
                            <span>DOMAIN</span>
                            <strong>{project.category}</strong>
                          </div>
                          <div className="project-meta-item">
                            <span>YEAR</span>
                            <strong>{project.year}</strong>
                          </div>
                          <div className="project-meta-item">
                            <span>STATUS</span>
                            <strong>{project.status}</strong>
                          </div>
                        </div>

                        <p className="project-overview">
                          {project.overview}
                        </p>

                        <div className="project-detail-grid">
                          <div>
                            <span className="project-detail-title">
                              PURPOSE & USAGE
                            </span>
                            <p>{project.details}</p>
                          </div>

                          <div>
                            <span className="project-detail-title">
                              MY CONTRIBUTION
                            </span>
                            <p>{project.contribution}</p>
                          </div>
                        </div>

                        <div className="project-highlights">
                          {project.highlights.map((highlight) => (
                            <span key={highlight}>{highlight}</span>
                          ))}
                        </div>

                        <div className="project-expanded-tech">
                          <span className="project-detail-title">
                            TECHNOLOGIES USED
                          </span>
                          <div className="project-tech-list">
                            {project.technologies.map((tech) => (
                              <span key={tech}>{tech}</span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            )
          })}
        </div>

        {/* Academic & Internship Projects — Horizontal Scrolling Showcase Rail */}
        <ScrollReveal delay={0.1}>
          <div className="subprojects-block">
            <div className="subprojects-header">
              <div>
                <p className="experience-eyebrow">HORIZONTAL SHOWCASE · SWIPE OR SCROLL</p>
                <h3>
                  Internship & <span>Academic Projects.</span>
                </h3>
              </div>

              <div className="rail-controls">
                <span className="rail-hint">Scroll →</span>
                <button
                  type="button"
                  className="rail-arrow-btn"
                  onClick={() => scrollRail('left')}
                  aria-label="Scroll projects left"
                >
                  <ArrowLeft size={16} />
                </button>
                <button
                  type="button"
                  className="rail-arrow-btn"
                  onClick={() => scrollRail('right')}
                  aria-label="Scroll projects right"
                >
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>

            <div className="horizontal-project-rail" ref={railRef}>
              <div className="academic-project-track">
                {[...academicProjects, ...academicProjects].map((item, index) => {
                  const Icon = academicIconMap[item.iconName]
                  return (
                    <article
                      key={`${item.number}-${index}`}
                      className={`rail-project-card ${item.featured ? 'featured' : ''}`}
                    >
                      <div className="academic-card-top">
                        <div className="academic-icon">
                          <Icon size={20} strokeWidth={1.7} />
                        </div>
                        {item.badge ? (
                          <span className="academic-featured-badge">{item.badge}</span>
                        ) : (
                          <span className="academic-type-tag">{item.type}</span>
                        )}
                      </div>

                      <div className="academic-meta-line">
                        <span>{item.number} · {item.type}</span>
                        <span className="academic-period">
                          <CalendarDays size={12} />
                          {item.period}
                        </span>
                      </div>

                      <h4>{item.name}</h4>
                      <p className="academic-summary">{item.summary}</p>
                      <p className="academic-details">{item.details}</p>

                      <div className="project-highlights compact">
                        {item.highlights.map((h) => (
                          <span key={h}>{h}</span>
                        ))}
                      </div>

                      <div className="experience-tech academic-tech">
                        {item.technologies.map((tech) => (
                          <span key={tech}>{tech}</span>
                        ))}
                      </div>
                    </article>
                  )
                })}
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Own Learning Projects — Slim Editorial Strips */}
        <ScrollReveal delay={0.12}>
          <div className="subprojects-block">
            <div className="subprojects-header">
              <div>
                <p className="experience-eyebrow">SELF-DIRECTED EXPLORATION</p>
                <h3>
                  Own Learning <span>Projects.</span>
                </h3>
              </div>
              <p className="subprojects-intro">
                Hands-on experiments built to sharpen JavaScript logic, AI API
                integration, password security validation, and Web 2.0 UX.
              </p>
            </div>

            <div className="learning-ledger">
              {learningProjects.map((item) => {
                const Icon = learningIconMap[item.iconName]
                return (
                  <article key={item.number} className="learning-ledger-row">
                    <div className="learning-ledger-head">
                      <div className="academic-icon">
                        <Icon size={19} strokeWidth={1.7} />
                      </div>
                      <div>
                        <span className="learning-tag-inline">{item.number} · {item.tag}</span>
                        <h4>{item.name}</h4>
                      </div>
                    </div>

                    <div className="learning-ledger-body">
                      <p>{item.summary}</p>
                      <div className="learning-chips">
                        {item.learnings.map((l) => (
                          <span key={l}>{l}</span>
                        ))}
                      </div>
                    </div>

                    <div className="learning-ledger-tech">
                      {item.technologies.map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </ScrollReveal>

        <div className="projects-end-note">
          <span>DESIGNED · DEVELOPED · CONTINUOUSLY IMPROVING</span>
          <span>© 2026 ANITHA SUBBURAJ</span>
        </div>

      </div>
    </section>
  )
}
