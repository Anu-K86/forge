import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * ScrollToTop component - smoothly scrolls to top on route change
 */
const ScrollToTop = () => {
  const { pathname } = useLocation()

  useEffect(() => {
    // Instantly scroll to top when route changes for professional navigation
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

export default ScrollToTop

