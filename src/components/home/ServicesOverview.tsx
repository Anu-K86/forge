import { useRef, useEffect, useState } from 'react'
import { useScrollPosition, useSpringScrollPosition } from '../../hooks/useScrollPosition'
import { Reveal } from './Reveal'
import './ServicesOverview.css'

const ServicesOverview = () => {
  const [visibleCards, setVisibleCards] = useState<Set<number>>(new Set())
  const cardsRef = useRef<(HTMLDivElement | null)[]>([])
  const sectionRef = useRef<HTMLElement>(null)
  const scrollPos = useScrollPosition()
  const springScrollPos = useSpringScrollPosition(scrollPos)

  const services = [
    {
      title: 'Consulting',
      description:
        'Expert guidance to help you make informed decisions and achieve your business goals.',
      icon: (
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M20 6H16V4C16 2.89 15.11 2 14 2H10C8.89 2 8 2.89 8 4V6H4C2.89 6 2 6.89 2 8V19C2 20.11 2.89 21 4 21H20C21.11 21 22 20.11 22 19V8C22 6.89 21.11 6 20 6ZM10 4H14V6H10V4ZM20 19H4V8H20V19Z" fill="white"/>
        </svg>
      ),
    },
    {
      title: 'Development',
      description:
        'Custom software solutions tailored to your specific needs and requirements.',
      icon: (
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M20 18H4C2.9 18 2 17.1 2 16V6C2 4.9 2.9 4 4 4H20C21.1 4 22 4.9 22 6V16C22 17.1 21.1 18 20 18ZM4 6V16H20V6H4Z" fill="white"/>
          <path d="M0 20H24V22H0V20Z" fill="white"/>
        </svg>
      ),
    },
    {
      title: 'Support',
      description:
        'Ongoing maintenance and support to keep your systems running smoothly.',
      icon: (
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M22.7 19L13.6 9.9C14.5 7.6 14 4.9 12.1 2.9C10.1 0.9 7.1 0.5 4.7 1.4L9 5.7L4.7 10L1.4 6.7C0.5 9.1 0.9 12.1 2.9 14.1C4.9 16.1 7.6 16.6 9.9 15.7L19 22.7C19.3 23 19.7 23.1 20 23.1C20.3 23.1 20.7 23 21 22.7L22.6 21.1C23.1 20.6 23.1 19.8 22.7 19Z" fill="white"/>
        </svg>
      ),
    },
    {
      title: 'Strategy',
      description:
        'Strategic planning and execution to drive growth and innovation.',
      icon: (
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M3 3V21H21V3H3ZM19 19H5V5H19V19Z" fill="white"/>
          <path d="M7 17H9V10H7V17ZM11 17H13V7H11V17ZM15 17H17V13H15V17Z" fill="white"/>
        </svg>
      ),
    },
  ]

  // Reveal services section as transform line fades out
  // Start revealing at 1.85 (as transform line starts fading), fully visible at 2.0 (when transform line is gone)
  const sectionRevealStart = 1.85
  const sectionRevealEnd = 2.0
  
  // Show cards with staggered animation as section reveals
  useEffect(() => {
    if (springScrollPos >= sectionRevealStart) {
      cardsRef.current.forEach((card, index) => {
        if (!card) return
        
        // Cards appear almost immediately with the section
        // Use a very small delay based on section reveal progress
        const sectionProgress = Math.min((springScrollPos - sectionRevealStart) / (sectionRevealEnd - sectionRevealStart), 1)
        const cardThreshold = index * 0.1 // Each card appears after 10% of section reveal progress
        
        if (sectionProgress >= cardThreshold) {
          setVisibleCards((prev) => {
            const newSet = new Set(prev)
            newSet.add(index)
            return newSet
          })
        }
      })
    } else {
      // Reset cards when scrolled back up
      setVisibleCards(new Set())
    }
  }, [springScrollPos, sectionRevealStart, sectionRevealEnd])

  return (
    <Reveal progress={springScrollPos} from={sectionRevealStart} to={sectionRevealEnd}>
      <section 
        ref={sectionRef as React.RefObject<HTMLElement>}
        className="services-overview section"
      >
        <div className="container">
          <div className="section-header">
            <h2>Our Services</h2>
            <p className="section-subtitle">
              Comprehensive solutions to meet all your business needs
            </p>
          </div>
          <div className="services-grid">
            {services.map((service, index) => (
              <div
                key={index}
                ref={(el) => {
                  cardsRef.current[index] = el
                }}
                className={`service-card ${visibleCards.has(index) ? 'visible' : ''}`}
              >
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Reveal>
  )
}

export default ServicesOverview

