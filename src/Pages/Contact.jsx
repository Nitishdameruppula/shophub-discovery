import { useState } from 'react'
import './Contact.css'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    setSubmitted(true)
    setFormData({ name: '', email: '', subject: '', message: '' })
    setTimeout(() => setSubmitted(false), 5000)
  }

  return (
    <main className="page-container">
      <section className="contact-section">
        <div className="section-container">
          <h1>Contact Us</h1>
          <p className="intro-text">
            Have questions or need assistance? We're here to help! Reach out to us using any of the methods below.
          </p>

          <div className="contact-wrapper">
            <div className="contact-info">
              <div className="info-item">
                <div className="info-icon">📧</div>
                <h3>Email</h3>
                <p>support@shophub.com</p>
                <p className="info-detail">We'll respond within 24 hours</p>
              </div>

              <div className="info-item">
                <div className="info-icon">📞</div>
                <h3>Phone</h3>
                <p>+1 (555) 123-4567</p>
                <p className="info-detail">Monday - Friday: 9 AM - 6 PM EST</p>
              </div>

              <div className="info-item">
                <div className="info-icon">📍</div>
                <h3>Address</h3>
                <p>123 Commerce Street</p>
                <p>Business City, BC 12345</p>
                <p className="info-detail">United States</p>
              </div>

              <div className="info-item">
                <div className="info-icon">⏰</div>
                <h3>Business Hours</h3>
                <p>Monday - Friday: 9 AM - 6 PM</p>
                <p>Saturday: 10 AM - 4 PM</p>
                <p>Sunday: Closed</p>
              </div>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Full Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address *</label>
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
                <label htmlFor="subject">Subject *</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What is this about?"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Your message..."
                  rows="6"
                  required
                ></textarea>
              </div>

              <button type="submit" className="submit-btn">Send Message</button>

              {submitted && (
                <div className="success-message">
                  ✓ Thank you! Your message has been sent successfully. We'll get back to you soon.
                </div>
              )}
            </form>
          </div>

          <div className="faq-preview">
            <h2>Quick Answers</h2>
            <div className="faq-items">
              <div className="faq-item">
                <h3>How quickly will I receive a response?</h3>
                <p>We typically respond to inquiries within 24 hours during business hours.</p>
              </div>
              <div className="faq-item">
                <h3>What's the best way to contact you?</h3>
                <p>Email is the fastest way to reach us. For urgent matters, call our phone line.</p>
              </div>
              <div className="faq-item">
                <h3>Do you offer technical support?</h3>
                <p>Yes! Our technical support team is available to help with any platform-related issues.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Contact
