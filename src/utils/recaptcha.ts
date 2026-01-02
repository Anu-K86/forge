/**
 * reCAPTCHA v3 utility
 * reCAPTCHA v3 runs in the background and provides a score-based verification
 */

declare global {
  interface Window {
    grecaptcha: {
      ready: (callback: () => void) => void
      execute: (
        siteKey: string,
        options: { action: string }
      ) => Promise<string>
    }
  }
}

const RECAPTCHA_SITE_KEY = import.meta.env.VITE_RECAPTCHA_SITE_KEY || ''

/**
 * Load reCAPTCHA v3 script
 */
export const loadRecaptcha = (): Promise<void> => {
  return new Promise((resolve, reject) => {
    if (window.grecaptcha) {
      window.grecaptcha.ready(() => resolve())
      return
    }

    const script = document.createElement('script')
    script.src = `https://www.google.com/recaptcha/api.js?render=${RECAPTCHA_SITE_KEY}`
    script.async = true
    script.defer = true
    script.onload = () => {
      window.grecaptcha.ready(() => resolve())
    }
    script.onerror = () => reject(new Error('Failed to load reCAPTCHA'))
    document.head.appendChild(script)
  })
}

/**
 * Execute reCAPTCHA v3 and get token
 * @param action - Action name (e.g., 'submit', 'contact_form')
 */
export const executeRecaptcha = async (action: string): Promise<string> => {
  if (!RECAPTCHA_SITE_KEY) {
    throw new Error('reCAPTCHA site key not configured')
  }

  if (!window.grecaptcha) {
    await loadRecaptcha()
  }

  return window.grecaptcha.execute(RECAPTCHA_SITE_KEY, { action })
}

