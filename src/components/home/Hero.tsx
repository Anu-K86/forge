import { Link } from 'react-router-dom'
import { lazy, Suspense, useEffect, useState } from 'react'
import Button from '../common/Button'
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver'
import { useScrollPosition, useSpringScrollPosition } from '../../hooks/useScrollPosition'
import { Reveal } from './Reveal'
import { FadeOut } from './FadeOut'
import './Hero.css'

// Lazy load Three.js scene for better performance - only when needed
const ThreeScene = lazy(() => import('./ThreeScene'))

const Hero = () => {
  const [isThreeLoaded, setIsThreeLoaded] = useState(false)
  const scrollPos = useScrollPosition()
  const springScrollPos = useSpringScrollPosition(scrollPos)
  const { elementRef, isVisible } = useIntersectionObserver({
    threshold: 0.1,
    triggerOnce: true,
  })

  useEffect(() => {
    // Load Three.js immediately for animation
    if (isVisible) {
      setIsThreeLoaded(true)
    }
  }, [isVisible])

  // Hero should be fixed during animation phase (0-2.5), then fade out
  // Start fading at 1.5, fully faded at 2.0
  const fadeStart = 1.5
  const fadeEnd = 2.0
  const heroOpacity = springScrollPos < fadeStart 
    ? 1 
    : springScrollPos > fadeEnd 
    ? 0 
    : 1 - ((springScrollPos - fadeStart) / (fadeEnd - fadeStart))
  
  // Hero becomes relative (not fixed) when it starts fading so services can appear behind/under it
  const isFixed = springScrollPos < fadeEnd
  const pointerEvents = springScrollPos < fadeEnd ? 'auto' : 'none'
  
  // Three.js scene opacity - fade out smoothly
  const threeOpacity = springScrollPos < 1.2 
    ? 1 
    : springScrollPos > 1.8 
    ? 0 
    : 1 - ((springScrollPos - 1.2) / (1.8 - 1.2))

  return (
    <section 
      ref={elementRef as React.RefObject<HTMLElement>} 
      className={`hero ${isFixed ? 'hero-fixed' : 'hero-scrolling'}`}
      style={{ opacity: heroOpacity, pointerEvents }}
    >
      {/* Three.js canvas - shows animation first, fades out smoothly */}
      {isThreeLoaded && springScrollPos < fadeEnd && (
        <Suspense fallback={null}>
          <div style={{ opacity: threeOpacity, transition: 'opacity 0.5s cubic-bezier(0.4, 0, 0.2, 1)' }}>
            <ThreeScene isVisible={isVisible} scrollProgress={springScrollPos} />
          </div>
        </Suspense>
      )}
      
      <div className="container">
        {/* Company Name - appears when animation completes (scroll 0.5-1), fades out before hero content */}
        <Reveal progress={springScrollPos} from={0.5} to={1}>
          <FadeOut progress={springScrollPos} from={1} to={1.2}>
            <div className="company-name-reveal">
              <h1 className="company-name">WEBFORGE</h1>
            </div>
          </FadeOut>
        </Reveal>

        {/* Hero content - appears after company name fades out (scroll 1.2-1.7), stays visible longer */}
        <Reveal progress={springScrollPos} from={1.2} to={1.7}>
          <FadeOut progress={springScrollPos} from={1.8} to={2.0}>
            <div className="hero-content">
              <h1 className="hero-headline">
                Transform Your Business with
                <span className="hero-highlight"> Professional Solutions</span>
              </h1>
              <p className="hero-subtitle">
                We deliver innovative services and cutting-edge solutions that drive
                growth and success for your organization.
              </p>
              <div className="hero-cta">
                <Link to="/contact">
                  <Button size="lg">Get Started</Button>
                </Link>
                <Link to="/company">
                  <Button variant="outline" size="lg">
                    Learn More
                  </Button>
                </Link>
              </div>
            </div>
          </FadeOut>
        </Reveal>
      </div>
    </section>
  )
}

export default Hero

