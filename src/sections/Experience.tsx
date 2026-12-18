import { CalendarDays, MapPin } from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'
import { developmentProcess, experienceList } from '../data/portfolio'

function Experience() {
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
              Leading frontend quality, engineering backend workflows, and
              shipping client-ready business applications across multiple sectors.
            </p>
          </ScrollReveal>
        </div>

        {experienceList.map((exp) => (
          <ScrollReveal delay={0.1} key={exp.company}>
            <div className="experience-card">
              <div className="experience-timeline">
                <div className="timeline-dot"></div>
                <div className="timeline-line"></div>
              </div>

              <div className="experience-details">
                <div className="experience-top">
                  <div>
                    <span className="experience-status">
                      <span></span> {exp.status}
                    </span>

                    <h3>{exp.role}</h3>
                    <h4>{exp.company}</h4>
                  </div>

                  <div className="experience-date">
                    <CalendarDays size={15} />
                    <span>{exp.period}</span>
                  </div>
                </div>

                <div className="experience-location">
                  <MapPin size={15} />
                  {exp.location}
                </div>

                <p className="experience-description">{exp.description}</p>

                <div className="experience-responsibilities">
                  <h5>KEY RESPONSIBILITIES & IMPACT</h5>

                  <ul>
                    {exp.responsibilities.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="experience-highlights">
                  {exp.highlights.map((highlight) => (
                    <div key={highlight.label}>
                      <strong>{highlight.value}</strong>
                      <span>{highlight.label}</span>
                    </div>
                  ))}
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

        {/* Full-stack web development process */}
        <ScrollReveal delay={0.15}>
          <div className="process-wrapper">
            <div className="process-header">
              <span>HOW I WORK · FULL-STACK DEVELOPMENT PROCESS</span>
              <p>From business requirements to tested, SEO-ready deployment</p>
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
