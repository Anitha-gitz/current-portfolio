import { useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'
import { profileMeta } from '../data/portfolio'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'

const quickTopics = [
  'Full-Time Role',
  'Freelance Web App',
  'Laravel / MERN Project',
  'General Inquiry',
]

interface FormState {
  name: string
  email: string
  subject: string
  message: string
}

const initialFormState: FormState = {
  name: '',
  email: '',
  subject: quickTopics[0],
  message: '',
}

export default function Contact() {
  const [formData, setFormData] = useState<FormState>(initialFormState)
  const [submitted, setSubmitted] = useState(false)
  const [copied, setCopied] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileMeta.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard API may be unavailable in non-HTTPS contexts
    }
  }


const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
  event.preventDefault()

  setLoading(true)
  setError('')

  try {
    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY ?? '61bf3699-1fd8-4e4a-af17-3be88d381f10';

    if (!accessKey) {
      throw new Error('Web3Forms access key is missing.')
    }

    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: accessKey,
        name: formData.name,
        email: formData.email,
        subject: formData.subject,
        message: formData.message,
      }),
    })

    const result = await response.json()

    if (!response.ok || !result.success) {
      throw new Error(
        result.message || 'Failed to send message. Please try again.'
      )
    }

    setSubmitted(true)
    setFormData(initialFormState)

  } catch (error) {
    console.error('Contact form error:', error)

    setError(
      error instanceof Error
        ? error.message
        : 'Something went wrong. Please try again.'
    )
  } finally {
    setLoading(false)
  }
}

  return (
    <section className="contact-section section-padding" id="contact">
      <div className="contact-container">

        <ScrollReveal>
          <div className="section-label">
            <span>07 / CONTACT</span>
            <span>GET IN TOUCH</span>
          </div>
        </ScrollReveal>

        <div className="contact-grid">
          <ScrollReveal>
            <div className="contact-info">
              <p className="contact-eyebrow">LET'S COLLABORATE</p>
              <h2>
                Let's build something <span>together.</span>
              </h2>
              <p className="contact-intro">
                Immediate joiner available for full-stack developer roles,
                business web applications, and collaborative engineering teams.
                Reach out directly or choose a topic to send a quick message.
              </p>

              <div className="contact-methods">
                <div className="contact-method-card">
                  <div className="contact-method-icon">
                    <Mail size={19} strokeWidth={1.7} />
                  </div>
                  <div className="contact-method-body">
                    <span>EMAIL</span>
                    <a href={`mailto:${profileMeta.email}`}>{profileMeta.email}</a>
                  </div>
                  <button
                    type="button"
                    className="contact-copy-btn"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                  >
                    {copied ? <Check size={15} /> : <Copy size={15} />}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                <div className="contact-method-card">
                  <div className="contact-method-icon">
                    <Phone size={19} strokeWidth={1.7} />
                  </div>
                  <div className="contact-method-body">
                    <span>PHONE</span>
                    <a href={`tel:+91${profileMeta.phone}`}>+91 {profileMeta.phone}</a>
                  </div>
                </div>

                <div className="contact-method-card">
                  <div className="contact-method-icon">
                    <MapPin size={19} strokeWidth={1.7} />
                  </div>
                  <div className="contact-method-body">
                    <span>LOCATION</span>
                    <p>{profileMeta.location}</p>
                  </div>
                </div>
              </div>

            <div className="contact-socials">
              <a
                href={profileMeta.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="contact-social-pill"
              >
                <FaGithub size={17} />
                <span>GitHub</span>
                <ArrowUpRight size={14} />
              </a>

              <a
                href={profileMeta.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="contact-social-pill"
              >
                <FaLinkedinIn size={17} />
                <span>LinkedIn</span>
                <ArrowUpRight size={14} />
              </a>
            </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div className="contact-form-card">
              <div className="contact-form-header">
                <span>SEND A MESSAGE</span>
                <span className="contact-status-badge">
                  <span className="availability-dot" />
                  IMMEDIATE JOINER
                </span>
              </div>

              {submitted ? (
                <motion.div
                  className="contact-success"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35 }}
                >
                  <div className="contact-success-icon">
                    <Check size={22} />
                  </div>
                  <h3>Message received!</h3>
                  <p>
                    Thank you for reaching out. I will review your message and
                    get back to you soon.
                  </p>
                  <button
                    type="button"
                    className="hero-btn primary-btn"
                    onClick={() => setSubmitted(false)}
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <form className="contact-form" onSubmit={handleSubmit}>
                  <div className="contact-topic-group">
                    <span className="contact-topic-label">INQUIRY TOPIC</span>
                    <div className="contact-topic-chips">
                      {quickTopics.map((topic) => (
                        <button
                          key={topic}
                          type="button"
                          className={`contact-topic-chip ${formData.subject === topic ? 'active' : ''}`}
                          onClick={() =>
                            setFormData((prev) => ({ ...prev, subject: topic }))
                          }
                        >
                          {topic}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="contact-form-row">
                    <div className="contact-field">
                      <label htmlFor="contact-name">YOUR NAME</label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        placeholder="Jane Doe"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                      />
                    </div>

                    <div className="contact-field">
                      <label htmlFor="contact-email">EMAIL ADDRESS</label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        placeholder="jane@example.com"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                      />
                    </div>
                  </div>

                  <div className="contact-field">
                    <label htmlFor="contact-subject">SUBJECT</label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      required
                      placeholder="Project inquiry or role opportunity"
                      value={formData.subject}
                      onChange={(e) =>
                        setFormData({ ...formData, subject: e.target.value })
                      }
                    />
                  </div>

                  <div className="contact-field">
                    <label htmlFor="contact-message">MESSAGE</label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      required
                      placeholder="Tell me about your project, timeline, or opportunity..."
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                    />
                  </div>
                  {error && (
                    <p className="contact-error" role="alert">
                      {error}
                    </p>
                  )}
                  <motion.button
                    type="submit"
                    className="hero-btn primary-btn contact-submit-btn"
                    whileHover={!loading ? { y: -3, scale: 1.01 } : {}}
                    whileTap={!loading ? { scale: 0.98 } : {}}
                    disabled={loading}
                  >
                    {loading ? 'Sending...' : 'Send Message'}
                    <Send size={15} />
                  </motion.button>
                </form>
              )}
            </div>
          </ScrollReveal>
        </div>

      </div>
    </section>
  )
}
