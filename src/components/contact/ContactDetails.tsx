import { useMemo, lazy, Suspense, useState, useEffect, useRef } from 'react'
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver'
import './ContactDetails.css'

// Lazy load Google Maps to avoid blocking LCP
const GoogleMapComponent = lazy(() => import('./GoogleMapComponent'))

// Google Maps API key - replace with your actual key
// Get your key from: https://console.cloud.google.com/google/maps-apis
const GOOGLE_MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || ''

// Default location coordinates (San Francisco, CA)
const DEFAULT_CENTER = {
  lat: 37.7749,
  lng: -122.4194,
}

const ContactDetails = () => {
  const [shouldLoadMap, setShouldLoadMap] = useState(false)
  const { elementRef, isVisible } = useIntersectionObserver({
    threshold: 0.1,
    triggerOnce: true,
  })

  useEffect(() => {
    // Load map only when section is visible
    if (isVisible && GOOGLE_MAPS_API_KEY) {
      // Small delay to ensure page LCP is not affected
      const timer = setTimeout(() => {
        setShouldLoadMap(true)
      }, 500)
      return () => clearTimeout(timer)
    }
  }, [isVisible])

  return (
    <div className="contact-details">
      <h2>Contact Information</h2>
      <div className="contact-info">
        <div className="contact-item">
          <div className="contact-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M20 4H4C2.9 4 2 4.9 2 6V18C2 19.1 2.9 20 4 20H20C21.1 20 22 19.1 22 18V6C22 4.9 21.1 4 20 4ZM20 8L12 13L4 8V6L12 11L20 6V8Z" fill="white"/>
            </svg>
          </div>
          <div>
            <h3>Email</h3>
            <a href="mailto:info@WEBFORGE.com">info@WEBFORGE.com</a>
          </div>
        </div>

        <div className="contact-item">
          <div className="contact-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M6.62 10.79C8.06 13.62 10.38 15.94 13.21 17.38L15.41 15.18C15.69 14.9 16.08 14.82 16.43 14.93C17.55 15.3 18.75 15.5 20 15.5C20.55 15.5 21 15.95 21 16.5V20C21 20.55 20.55 21 20 21C10.61 21 3 13.39 3 4C3 3.45 3.45 3 4 3H7.5C8.05 3 8.5 3.45 8.5 4C8.5 5.25 8.7 6.45 9.07 7.57C9.18 7.92 9.1 8.31 8.82 8.59L6.62 10.79Z" fill="white"/>
            </svg>
          </div>
          <div>
            <h3>Phone</h3>
            <a href="tel:+1234567890">+1 (234) 567-890</a>
          </div>
        </div>

        <div className="contact-item">
          <div className="contact-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2C8.13 2 5 5.13 5 9C5 14.25 12 22 12 22C12 22 19 14.25 19 9C19 5.13 15.87 2 12 2ZM12 11.5C10.62 11.5 9.5 10.38 9.5 9C9.5 7.62 10.62 6.5 12 6.5C13.38 6.5 14.5 7.62 14.5 9C14.5 10.38 13.38 11.5 12 11.5Z" fill="white"/>
            </svg>
          </div>
          <div>
            <h3>Address</h3>
            <address>
              123 Business Street
              <br />
              City, State 12345
              <br />
              United States
            </address>
          </div>
        </div>
      </div>

      <div className="social-section">
        <h3>Follow Us</h3>
        <div className="social-links">
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            LinkedIn
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Twitter"
          >
            Twitter
          </a>
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
          >
            Facebook
          </a>
        </div>
      </div>

      <div ref={elementRef as React.RefObject<HTMLDivElement>} className="map-section">
        <h3>Find Us</h3>
        {GOOGLE_MAPS_API_KEY && shouldLoadMap ? (
          <Suspense
            fallback={
              <div className="map-loading">
                <p>Loading map...</p>
              </div>
            }
          >
            <GoogleMapComponent
              apiKey={GOOGLE_MAPS_API_KEY}
              center={DEFAULT_CENTER}
            />
          </Suspense>
        ) : GOOGLE_MAPS_API_KEY ? (
          <div className="map-loading">
            <p>Loading map...</p>
          </div>
        ) : (
          <div className="map-placeholder">
            <p>Google Maps integration</p>
            <p className="map-note">
              Add your Google Maps API key to the environment variables:
              <br />
              <code>VITE_GOOGLE_MAPS_API_KEY=your_api_key</code>
            </p>
            <p className="map-note">
              <a
                href="https://console.cloud.google.com/google/maps-apis"
                target="_blank"
                rel="noopener noreferrer"
              >
                Get your API key here
              </a>
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default ContactDetails

