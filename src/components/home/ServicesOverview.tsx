import { useRef, useEffect, useState } from 'react'
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver'
import './ServicesOverview.css'

const ServicesOverview = () => {
  const [visibleCards, setVisibleCards] = useState<Set<number>>(new Set())
  const cardsRef = useRef<(HTMLDivElement | null)[]>([])

  const services = [
    {
      title: 'Consulting',
      description:
        'Expert guidance to help you make informed decisions and achieve your business goals.',
      icon: '💼',
    },
    {
      title: 'Development',
      description:
        'Custom software solutions tailored to your specific needs and requirements.',
      icon: '💻',
    },
    {
      title: 'Support',
      description:
        'Ongoing maintenance and support to keep your systems running smoothly.',
      icon: '🛠️',
    },
    {
      title: 'Strategy',
      description:
        'Strategic planning and execution to drive growth and innovation.',
      icon: '📊',
    },
  ]

  useEffect(() => {
    const observers: IntersectionObserver[] = []

    cardsRef.current.forEach((card, index) => {
      if (!card) return

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              // Staggered animation delay
              setTimeout(() => {
                setVisibleCards((prev) => new Set([...prev, index]))
              }, index * 100)
              observer.unobserve(entry.target)
            }
          })
        },
        { threshold: 0.2 }
      )

      observer.observe(card)
      observers.push(observer)
    })

    return () => {
      observers.forEach((observer) => observer.disconnect())
    }
  }, [])

  return (
    <section className="services-overview section">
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
  )
}

export default ServicesOverview

