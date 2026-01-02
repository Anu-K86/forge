import { useEffect, useRef, useState } from 'react'
import './MissionVision.css'

const MissionVision = () => {
  const [visibleCards, setVisibleCards] = useState<Set<number>>(new Set())
  const cardsRef = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = cardsRef.current.indexOf(entry.target as HTMLDivElement)
            if (index !== -1) {
              setVisibleCards((prev) => new Set([...prev, index]))
            }
          }
        })
      },
      { threshold: 0.2 }
    )

    cardsRef.current.forEach((ref) => {
      if (ref) observer.observe(ref)
    })

    return () => {
      cardsRef.current.forEach((ref) => {
        if (ref) observer.unobserve(ref)
      })
    }
  }, [])
  const values = [
    {
      title: 'Excellence',
      description:
        'We strive for excellence in everything we do, setting high standards and exceeding expectations.',
    },
    {
      title: 'Innovation',
      description:
        'We embrace innovation and continuously seek new ways to solve problems and create value.',
    },
    {
      title: 'Integrity',
      description:
        'We conduct business with honesty, transparency, and ethical practices.',
    },
    {
      title: 'Partnership',
      description:
        'We build strong, collaborative relationships with our clients based on trust and mutual respect.',
    },
  ]

  return (
    <section className="mission-vision section">
      <div className="container">
        <div className="mission-vision-grid">
          <div
            ref={(el) => {
              cardsRef.current[0] = el
            }}
            className={`mission-card ${visibleCards.has(0) ? 'visible' : ''}`}
          >
            <h2>Our Mission</h2>
            <p>
              To empower businesses with innovative solutions and expert
              guidance that drive growth, efficiency, and long-term success. We
              are committed to delivering exceptional value and building lasting
              partnerships with our clients.
            </p>
          </div>
          <div
            ref={(el) => {
              cardsRef.current[1] = el
            }}
            className={`vision-card ${visibleCards.has(1) ? 'visible' : ''}`}
          >
            <h2>Our Vision</h2>
            <p>
              To be the trusted partner of choice for organizations seeking
              transformation and excellence. We envision a future where every
              business we serve achieves its full potential through our
              innovative solutions and unwavering commitment to their success.
            </p>
          </div>
        </div>

        <div className="values-section">
          <h2 className="values-title">Our Values</h2>
          <div className="values-grid">
            {values.map((value, index) => (
              <div
                key={index}
                ref={(el) => {
                  cardsRef.current[index + 2] = el
                }}
                className={`value-card ${visibleCards.has(index + 2) ? 'visible' : ''}`}
              >
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default MissionVision

