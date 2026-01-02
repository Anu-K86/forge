import { useEffect, useRef, useState } from 'react'
import './AboutSection.css'

const AboutSection = () => {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
          }
        })
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current)
      }
    }
  }, [])

  return (
    <section ref={sectionRef} className="about-section section">
      <div className="container">
        <div className={`about-content ${isVisible ? 'visible' : ''}`}>
          <h1>About WEBFORGE</h1>
          <div className="about-text">
            <p>
              WEBFORGE is a leading provider of professional services and
              innovative solutions. With years of experience and a team of
              dedicated experts, we help businesses transform, grow, and succeed
              in today's competitive landscape.
            </p>
            <p>
              Our commitment to excellence, combined with cutting-edge
              technology and strategic thinking, enables us to deliver results
              that exceed expectations. We pride ourselves on building lasting
              partnerships with our clients.
            </p>
            <p>
              From startups to enterprise organizations, we've helped countless
              businesses achieve their goals through our comprehensive range of
              services and solutions.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutSection

