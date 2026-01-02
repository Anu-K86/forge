import { useEffect, useRef, useState } from 'react'
import { useIntersectionObserver } from './useIntersectionObserver'

/**
 * Hook for scroll-up animation
 * Element animates from bottom to top when it enters viewport
 */
export const useScrollUpAnimation = (
  options: {
    threshold?: number
    delay?: number
    distance?: number
  } = {}
) => {
  const { threshold = 0.1, delay = 0, distance = 50 } = options
  const { elementRef, isVisible } = useIntersectionObserver({
    threshold,
    triggerOnce: true,
  })
  const [isAnimated, setIsAnimated] = useState(false)

  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        setIsAnimated(true)
      }, delay)
      return () => clearTimeout(timer)
    }
  }, [isVisible, delay])

  return {
    elementRef,
    isAnimated,
    style: {
      opacity: isAnimated ? 1 : 0,
      transform: isAnimated
        ? 'translateY(0)'
        : `translateY(${distance}px)`,
      transition: 'opacity 0.6s ease-out, transform 0.6s ease-out',
    },
  }
}

