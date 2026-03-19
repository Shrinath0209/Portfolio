import { useState } from 'react'
import { FaPaperPlane, FaEnvelope, FaPhone, FaMapMarkerAlt, FaCheck, FaExclamationTriangle } from 'react-icons/fa'
import './Contact.css'

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState(null) // null | 'loading' | 'success' | 'error'
  const [errorMsg, setErrorMsg] = useState('')

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('loading')
    setErrorMsg('')

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      const data = await res.json()

      if (res.ok && data.success) {
        setStatus('success')
        setFormData({ name: '', email: '', message: '' })
        setTimeout(() => setStatus(null), 5000)
      } else {
        setStatus('error')
        setErrorMsg(data.error || 'Something went wrong.')
      }
    } catch {
      setStatus('error')
      setErrorMsg('Network error. Please check your connection and try again.')
    }
  }

  return (
    <section id="contact" className="section section-alt reveal">
      <div className="container">
        <div className="section-header">
          <h2>Get In Touch</h2>
          <p>Have a question or want to work together? Drop me a message!</p>
        </div>

        <div className="contact-grid">
          {/* Contact Info */}
          <div className="contact-info">
            <h3>Contact Information</h3>
            <p className="contact-info-desc">
              Feel free to reach out through the form or contact me directly via email or phone.
            </p>

            <div className="contact-details">
              <a href="mailto:shri02092005@gmail.com" className="contact-detail-item">
                <div className="contact-detail-icon">
                  <FaEnvelope />
                </div>
                <div>
                  <span className="contact-detail-label">Email</span>
                  <span className="contact-detail-value">shri02092005@gmail.com</span>
                </div>
              </a>

              <a href="tel:+918544868672" className="contact-detail-item">
                <div className="contact-detail-icon">
                  <FaPhone />
                </div>
                <div>
                  <span className="contact-detail-label">Phone</span>
                  <span className="contact-detail-value">+91-8544868672</span>
                </div>
              </a>

              <div className="contact-detail-item">
                <div className="contact-detail-icon">
                  <FaMapMarkerAlt />
                </div>
                <div>
                  <span className="contact-detail-label">Location</span>
                  <span className="contact-detail-value">Punjab, India</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your full name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your.email@example.com"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message here..."
                rows="5"
                required
              />
            </div>

            {status === 'success' && (
              <div className="form-alert success">
                <FaCheck /> Message sent successfully! I&apos;ll get back to you soon.
              </div>
            )}

            {status === 'error' && (
              <div className="form-alert error">
                <FaExclamationTriangle /> {errorMsg}
              </div>
            )}

            <button
              type="submit"
              className="btn btn-primary contact-submit"
              disabled={status === 'loading'}
            >
              {status === 'loading' ? (
                <>
                  <span className="spinner" /> Sending...
                </>
              ) : (
                <>
                  Send Message <FaPaperPlane />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact
