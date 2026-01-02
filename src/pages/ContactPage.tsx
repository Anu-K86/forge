import ContactForm from '../components/contact/ContactForm'
import ContactDetails from '../components/contact/ContactDetails'
import AnimatedBackground from '../components/common/AnimatedBackground'
import './ContactPage.css'

const ContactPage = () => {
  return (
    <main className="contact-page">
      <AnimatedBackground variant="contact" />
      <div className="contact-content-wrapper">
        <div className="contact-hero section-sm">
          <div className="container">
            <div className="section-header">
              <h1>Get in Touch</h1>
              <p className="section-subtitle">
                Have a question or want to work together? We'd love to hear from
                you.
              </p>
            </div>
          </div>
        </div>
        <div className="contact-content section">
          <div className="container">
            <div className="contact-grid">
              <ContactForm />
              <ContactDetails />
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

export default ContactPage

