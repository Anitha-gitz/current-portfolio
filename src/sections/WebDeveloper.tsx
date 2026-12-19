import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Bug,
  Code2,
  Layers3,
  LayoutDashboard,
  Maximize2,
  Users,
  X,
} from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'
import { webDevPillars, type WebDevPillar } from '../data/portfolio'

const iconMap = {
  layout: LayoutDashboard,
  bug: Bug,
  users: Users,
  layers: Layers3,
}

const floatingCircles = [
  { label: 'Frontend UI', sub: 'DESIGN', tone: 'gold', jumpClass: 'jump-a' },
  { label: 'E-Commerce', sub: 'CATALOG', tone: 'wine', jumpClass: 'jump-b' },
  { label: 'Debugging', sub: 'ROOT CAUSE', tone: 'outline', jumpClass: 'jump-c' },
  { label: 'POS Order', sub: 'BILLING', tone: 'gold', jumpClass: 'jump-a' },
  { label: 'Client Talks', sub: 'ANALYSIS', tone: 'wine', jumpClass: 'jump-b' },
  { label: 'ERP Software', sub: 'WORKFLOWS', tone: 'outline', jumpClass: 'jump-c' },
  { label: 'REST APIs', sub: 'BACKEND', tone: 'gold', jumpClass: 'jump-a' },
  { label: 'Admin Panels', sub: 'CMS CRUD', tone: 'wine', jumpClass: 'jump-b' },
  { label: 'Financial', sub: 'CIBIL API', tone: 'outline', jumpClass: 'jump-c' },
  { label: 'Hospitality', sub: 'DYNAMIC', tone: 'gold', jumpClass: 'jump-a' },
  { label: 'On-Page SEO', sub: 'SPEED', tone: 'wine', jumpClass: 'jump-b' },
]

export default function WebDeveloper() {
  const [selectedPillar, setSelectedPillar] = useState<WebDevPillar | null>(null)

  useEffect(() => {
    if (!selectedPillar) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedPillar(null)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selectedPillar])

  return (
    <section className="webdev-section section-padding" id="web-developer">
      <div className="webdev-container">

        <ScrollReveal>
          <div className="section-label">
            <span>03 / WEB DEVELOPER</span>
            <span>CRAFT, DEBUGGING & CLIENT ANALYSIS</span>
          </div>
        </ScrollReveal>

        <div className="webdev-hero-row">
          <ScrollReveal>
            <div className="webdev-heading">
              <p className="experience-eyebrow">WHY I BUILD FOR THE WEB</p>
              <h2>
                Where <span>frontend design</span> meets real-world problem solving.
              </h2>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div className="webdev-manifesto">
              <p>
                Web development is my core craft—turning real client discussions
                and complex operational requirements into fast, intuitive, and
                reliable digital applications. I thrive equally on polishing
                responsive frontend interfaces and diving deep into debugging
                state, SQL, and API edge cases.
              </p>
            </div>
          </ScrollReveal>
        </div>

        {/* Jumping & Floating Circle Cards moving Right → Left */}
        <div className="circle-marquee-stage" aria-label="Floating web development specialties">
          <div className="circle-marquee-fade left" aria-hidden="true" />
          <div className="circle-marquee-fade right" aria-hidden="true" />

          <div className="circle-marquee-track">
            {[...floatingCircles, ...floatingCircles].map((item, idx) => (
              <div
                key={`${item.label}-${idx}`}
                className={`float-circle ${item.tone} ${item.jumpClass}`}
              >
                <span className="float-circle-sub">{item.sub}</span>
                <strong>{item.label}</strong>
              </div>
            ))}
          </div>
        </div>

        {/* 4-Column Compact Cards with Bottom-Right Expand Icon → Pop-up Modal */}
        <div className="webdev-four-grid">
          {webDevPillars.map((pillar, index) => {
            const Icon = iconMap[pillar.iconName]
            return (
              <ScrollReveal key={pillar.number} delay={index * 0.06}>
                <button
                  type="button"
                  className="webdev-compact-card"
                  onClick={() => setSelectedPillar(pillar)}
                  aria-label={`Expand details for ${pillar.title}`}
                >
                  <div className="webdev-card-top">
                    {/* <span className="webdev-card-num">{pillar.number}</span> */}
                    <div className="webdev-card-icon">
                      <Icon size={18} strokeWidth={1.7} />
                    </div>
                  </div>

                  <span className="webdev-card-sub">{pillar.subtitle}</span>
                  <h3>{pillar.title}</h3>

                  <span className="webdev-expand-btn" aria-hidden="true">
                    <Maximize2 size={14} />
                  </span>
                </button>
              </ScrollReveal>
            )
          })}
        </div>

        <ScrollReveal delay={0.12}>
          <div className="webdev-callout">
            <div className="webdev-callout-icon">
              <Code2 size={20} />
            </div>
            <div>
              <strong>From Client Brief to Production Release</strong>
              <p>
                Experience collaborating directly with clients on project
                analysis, breaking down business workflows across e-commerce,
                POS order systems, ERP dashboards, and financial portals, then
                delivering clean, reviewed, SEO-ready web builds.
              </p>
            </div>
            <a href="#projects" className="hero-btn primary-btn webdev-callout-btn">
              See Live Work
            </a>
          </div>
        </ScrollReveal>

      </div>

      {/* Pop-up Detail Modal */}
      <AnimatePresence>
        {selectedPillar && (() => {
          const ModalIcon = iconMap[selectedPillar.iconName]
          return (
            <motion.div
              className="webdev-modal-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPillar(null)}
            >
              <motion.div
                className="webdev-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="webdev-modal-title"
                initial={{ opacity: 0, scale: 0.92, y: 18 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: 14 }}
                transition={{ duration: 0.24, ease: 'easeOut' }}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="webdev-modal-top">
                  <div className="webdev-modal-title-wrap">
                    <div className="webdev-card-icon">
                      <ModalIcon size={20} strokeWidth={1.7} />
                    </div>
                    <div>
                      <span className="webdev-card-sub">
                        {selectedPillar.number} · {selectedPillar.subtitle}
                      </span>
                      <h3 id="webdev-modal-title">{selectedPillar.title}</h3>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="webdev-modal-close"
                    onClick={() => setSelectedPillar(null)}
                    aria-label="Close details pop-up"
                  >
                    <X size={18} />
                  </button>
                </div>

                <p className="webdev-modal-desc">{selectedPillar.description}</p>

                <div className="webdev-modal-points">
                  <span className="learning-sub-label">KEY HIGHLIGHTS</span>
                  <ul>
                    {selectedPillar.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </motion.div>
          )
        })()}
      </AnimatePresence>
    </section>
  )
}
