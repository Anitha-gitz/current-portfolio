import { AnimatePresence, motion } from 'framer-motion'
import {
  BriefcaseBusiness,
  Building2,
  ChevronDown,
  Code2,
  MonitorCog,
  Paintbrush,
  ShoppingBag,
} from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'
import { projectFilters, projects } from '../data/portfolio'

const iconMap = {
  building: Building2,
  shopping: ShoppingBag,
  paintbrush: Paintbrush,
  briefcase: BriefcaseBusiness,
  monitor: MonitorCog,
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
  const visibleProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((p) => p.stackGroup === activeFilter)

  return (
    <section className="section-padding projects-section" id="projects">
      <div className="projects-container">

        <ScrollReveal>
          <div className="section-label">
            <span>05 / PROJECTS</span>
            <span>SELECTED WORK · 01—05</span>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div className="projects-heading">
            <div className="projects-heading-top">
              <div>
                <h2>
                  Projects & <span>Experience.</span>
                </h2>
                <p>
                  Explore the client applications and full-stack software
                  solutions I have built. Select a project row to view
                  architecture, contribution, and stack details.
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

        <div className="projects-end-note">
          <span>DESIGNED · DEVELOPED · CONTINUOUSLY IMPROVING</span>
          <span>© 2026 ANITHA SUBBURAJ</span>
        </div>

      </div>
    </section>
  )
}
