import { Award, GraduationCap, MapPin } from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'
import { educationList } from '../data/portfolio'

export default function Education() {
  return (
    <section className="education-section section-padding" id="education">
      <div className="education-container">

        <ScrollReveal>
          <div className="section-label">
            <span>03 / EDUCATION</span>
            <span>ACADEMIC CREDENTIALS</span>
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
              and Information Technology from Madurai, paired with 1.5+ years of
              production full-stack delivery.
            </p>
          </ScrollReveal>
        </div>

        <div className="education-grid">
          {educationList.map((item, index) => (
            <ScrollReveal key={item.number} delay={index * 0.08}>
              <article className="education-card">
                <div className="education-card-top">
                  <span className="education-type-badge">{item.type}</span>
                  <span className="education-score-badge">
                    <Award size={12} />
                    {item.score}
                  </span>
                </div>

                <span className="education-period">{item.period}</span>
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

                <div className="education-highlights">
                  {item.highlights.map((highlight) => (
                    <span key={highlight}>{highlight}</span>
                  ))}
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>

      </div>
    </section>
  )
}
