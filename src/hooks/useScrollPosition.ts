import { useState, useEffect } from 'react'

/**
 * Hook to track scroll position normalized by viewport height
 * Similar to Threlte's scrollPos system
 */
export const useScrollPosition = () => {
  const [scrollPos, setScrollPos] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      // Normalize scroll position by viewport height
      // 0 = top of page, 1 = 1 viewport height scrolled, etc.
      const newScrollPos = Math.max(window.scrollY / window.innerHeight, 0)
      setScrollPos(newScrollPos)
    }

    // Set initial position
    handleScroll()

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return scrollPos
}

/**
 * Spring-based scroll position for smooth animations
 */
export const useSpringScrollPosition = (scrollPos: number, damping = 0.95, stiffness = 0.1) => {
  const [springPos, setSpringPos] = useState(scrollPos)

  useEffect(() => {
    let animationFrameId: number
    let currentPos = springPos
    let velocity = 0

    const animate = () => {
      const target = scrollPos
      const diff = target - currentPos
      
      // Spring physics
      velocity += diff * stiffness
      velocity *= damping
      currentPos += velocity

      // Clamp to prevent overshooting
      if (Math.abs(diff) < 0.0001 && Math.abs(velocity) < 0.0001) {
        currentPos = target
        velocity = 0
      }

      setSpringPos(Math.max(0, currentPos))
      animationFrameId = requestAnimationFrame(animate)
    }

    animate()
    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId)
      }
    }
  }, [scrollPos, damping, stiffness])

  return springPos
}

