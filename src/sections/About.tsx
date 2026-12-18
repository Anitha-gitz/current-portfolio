import {
  Code2,
  Database,
  PanelsTopLeft,
  Workflow,
} from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'
import { aboutExpertise } from '../data/portfolio'

const iconMap = {
  code: Code2,
  panels: PanelsTopLeft,
  database: Database,
  workflow: Workflow,
}

function About() {
  return (
    <section className="about section-padding" id="about">
      <div className="about-container">

        <ScrollReveal>
          <div className="section-label">
            <span>01 / ABOUT ME</span>
            <span>GET TO KNOW ME</span>
          </div>
        </ScrollReveal>

        <div className="about-intro">
          <ScrollReveal>
            <div className="about-heading">
              <h2>
                Turning ideas into
                <span> functional solutions.</span>
              </h2>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div className="about-description">
              <p>
                I'm Anitha Subburaj, a Full Stack Developer with 1.5+ years of
                professional experience owning features across the complete web
                development lifecycle—from requirement analysis and UI design to
                backend logic and database persistence.
              </p>

              <p>
                My hands-on stack spans PHP, Laravel, React.js, TypeScript, and
                the MERN ecosystem, backed by practical experience in relational
                schema design (MySQL), NoSQL modeling (MongoDB), REST API
                development, and dynamic admin panel integration.
              </p>

              <p>
                Across hospitality, financial, POS, and ERP software projects, I
                focus on maintainable architecture, responsive user interfaces,
                cross-team collaboration, and dependable production workflows.
              </p>
            </div>
          </ScrollReveal>
        </div>

        <div className="about-divider" />

        <div className="about-expertise">
          <ScrollReveal>
            <div className="expertise-heading">
              <span>WHAT I BRING</span>
              <p>End-to-end engineering focus areas</p>
            </div>
          </ScrollReveal>

          <div className="expertise-grid">
            {aboutExpertise.map((item) => {
              const Icon = iconMap[item.iconName]

              return (
                <article className="expertise-card" key={item.number}>
                  <div className="expertise-card-top">
                    <span>{item.number}</span>
                    <Icon size={21} strokeWidth={1.6} />
                  </div>

                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <span className="expertise-tag">{item.tag}</span>
                </article>
              )
            })}
          </div>
        </div>

      </div>
    </section>
  )
}

export default About
