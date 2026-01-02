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
          <div className="contact-icon">📧</div>
          <div>
            <h3>Email</h3>
            <a href="mailto:info@forge.com">info@forge.com</a>
          </div>
        </div>

        <div className="contact-item">
          <div className="contact-icon">📞</div>
          <div>
            <h3>Phone</h3>
            <a href="tel:+1234567890">+1 (234) 567-890</a>
          </div>
        </div>

        <div className="contact-item">
          <div className="contact-icon">📍</div>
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

