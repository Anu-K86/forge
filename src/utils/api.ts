// API utility for form submissions and email notifications

export interface ContactFormData {
  name: string
  email: string
  subject: string
  message: string
  recaptchaToken?: string
}

export interface ApiResponse {
  success: boolean
  message: string
  data?: unknown
}

// API endpoint configuration
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api'

/**
 * Submit contact form to backend API
 * In production, this would send to your backend which handles:
 * - reCAPTCHA verification
 * - Email notifications (SMTP/transactional email service)
 * - Database storage
 */
export const submitContactForm = async (
  data: ContactFormData
): Promise<ApiResponse> => {
  try {
    const response = await fetch(`${API_BASE_URL}/contact`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const result = await response.json()
    return result
  } catch (error) {
    console.error('Error submitting contact form:', error)
    throw error
  }
}

/**
 * Verify reCAPTCHA token with backend
 * This should be done server-side for security
 */
export const verifyRecaptcha = async (token: string): Promise<boolean> => {
  try {
    const response = await fetch(`${API_BASE_URL}/verify-recaptcha`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ token }),
    })

    if (!response.ok) {
      return false
    }

    const result = await response.json()
    return result.success === true
  } catch (error) {
    console.error('Error verifying reCAPTCHA:', error)
    return false
  }
}

