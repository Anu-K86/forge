import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import Button from '../common/Button'
import { submitContactForm, ContactFormData } from '../../utils/api'
import { loadRecaptcha, executeRecaptcha } from '../../utils/recaptcha'
import './ContactForm.css'

interface FormData {
  name: string
  email: string
  subject: string
  message: string
}

const ContactForm = () => {
  const [submitStatus, setSubmitStatus] = useState<
    'idle' | 'success' | 'error'
  >('idle')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [recaptchaLoaded, setRecaptchaLoaded] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>()

  // Load reCAPTCHA v3 on mount (runs in background)
  useEffect(() => {
    const initRecaptcha = async () => {
      try {
        await loadRecaptcha()
        setRecaptchaLoaded(true)
      } catch (error) {
        console.error('Failed to load reCAPTCHA:', error)
        // Continue without reCAPTCHA in development
        setRecaptchaLoaded(true)
      }
    }
    initRecaptcha()
  }, [])

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true)

    try {
      // Execute reCAPTCHA v3 (runs in background, no user interaction needed)
      let recaptchaToken = ''
      if (recaptchaLoaded) {
        try {
          recaptchaToken = await executeRecaptcha('contact_form')
        } catch (error) {
          console.warn('reCAPTCHA execution failed:', error)
          // Continue without token in development
        }
      }

      // Prepare form data with reCAPTCHA token
      const formData: ContactFormData = {
        ...data,
        recaptchaToken,
      }

      // Submit to API
      // In production, backend will:
      // 1. Verify reCAPTCHA v3 token and score (server-side)
      // 2. Send email notification via SMTP/transactional service
      // 3. Store in database
      const response = await submitContactForm(formData)

      if (response.success) {
        setSubmitStatus('success')
        reset()

        // Reset status after 5 seconds
        setTimeout(() => setSubmitStatus('idle'), 5000)
      } else {
        setSubmitStatus('error')
        setTimeout(() => setSubmitStatus('idle'), 5000)
      }
    } catch (error) {
      console.error('Form submission error:', error)
      setSubmitStatus('error')
      setTimeout(() => setSubmitStatus('idle'), 5000)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="contact-form-container">
      <h2>Send us a Message</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="contact-form" noValidate>
        <div className="form-group">
          <label htmlFor="name">
            Name <span className="required">*</span>
          </label>
          <input
            id="name"
            type="text"
            {...register('name', {
              required: 'Name is required',
              minLength: {
                value: 2,
                message: 'Name must be at least 2 characters',
              },
            })}
            className={errors.name ? 'error' : ''}
            aria-invalid={errors.name ? 'true' : 'false'}
            aria-describedby={errors.name ? 'name-error' : undefined}
          />
          {errors.name && (
            <span id="name-error" className="error-message" role="alert">
              {errors.name.message}
            </span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="email">
            Email <span className="required">*</span>
          </label>
          <input
            id="email"
            type="email"
            {...register('email', {
              required: 'Email is required',
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: 'Invalid email address',
              },
            })}
            className={errors.email ? 'error' : ''}
            aria-invalid={errors.email ? 'true' : 'false'}
            aria-describedby={errors.email ? 'email-error' : undefined}
          />
          {errors.email && (
            <span id="email-error" className="error-message" role="alert">
              {errors.email.message}
            </span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="subject">
            Subject <span className="required">*</span>
          </label>
          <input
            id="subject"
            type="text"
            {...register('subject', {
              required: 'Subject is required',
              minLength: {
                value: 3,
                message: 'Subject must be at least 3 characters',
              },
            })}
            className={errors.subject ? 'error' : ''}
            aria-invalid={errors.subject ? 'true' : 'false'}
            aria-describedby={errors.subject ? 'subject-error' : undefined}
          />
          {errors.subject && (
            <span id="subject-error" className="error-message" role="alert">
              {errors.subject.message}
            </span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="message">
            Message <span className="required">*</span>
          </label>
          <textarea
            id="message"
            rows={6}
            {...register('message', {
              required: 'Message is required',
              minLength: {
                value: 10,
                message: 'Message must be at least 10 characters',
              },
            })}
            className={errors.message ? 'error' : ''}
            aria-invalid={errors.message ? 'true' : 'false'}
            aria-describedby={errors.message ? 'message-error' : undefined}
          />
          {errors.message && (
            <span id="message-error" className="error-message" role="alert">
              {errors.message.message}
            </span>
          )}
        </div>

        {/* Basic spam protection - honeypot field */}
        <input
          type="text"
          name="website"
          style={{ display: 'none' }}
          tabIndex={-1}
          autoComplete="off"
        />

        {/* reCAPTCHA v3 runs in background - no UI needed */}
        {!recaptchaLoaded && (
          <div className="recaptcha-loading">
            <small>Loading security verification...</small>
          </div>
        )}

        {submitStatus === 'success' && (
          <div className="form-status success" role="alert">
            Thank you! Your message has been sent successfully. We'll get back
            to you soon.
          </div>
        )}

        {submitStatus === 'error' && (
          <div className="form-status error" role="alert">
            Something went wrong. Please try again later.
          </div>
        )}

        <Button type="submit" size="lg" fullWidth disabled={isSubmitting}>
          {isSubmitting ? 'Sending...' : 'Send Message'}
        </Button>
      </form>
    </div>
  )
}

export default ContactForm

