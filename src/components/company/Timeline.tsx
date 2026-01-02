import { useEffect, useRef, useState } from 'react'
import './Timeline.css'

interface TimelineItem {
  year: number
  title: string
  description: string
  achievement: string
}

const Timeline = () => {
  const [visibleItems, setVisibleItems] = useState<Set<number>>(new Set())
  const itemRefs = useRef<(HTMLDivElement | null)[]>([])

  const milestones: TimelineItem[] = [
    {
      year: 2018,
      title: 'Company Founded',
      description: 'WEBFORGE was established with a vision to transform businesses.',
      achievement: 'Started with 5 team members',
    },
    {
      year: 2019,
      title: 'First Major Client',
      description: 'Secured partnership with Fortune 500 company.',
      achievement: '100+ projects completed',
    },
    {
      year: 2020,
      title: 'Expansion',
      description: 'Opened offices in 3 new cities and doubled our team.',
      achievement: '50+ team members',
    },
    {
      year: 2021,
      title: 'Industry Recognition',
      description: 'Received "Best Service Provider" award from industry association.',
      achievement: '500+ clients served',
    },
    {
      year: 2022,
      title: 'Innovation Lab',
      description: 'Launched innovation lab to develop cutting-edge solutions.',
      achievement: '10+ patents filed',
    },
    {
      year: 2023,
      title: 'Global Reach',
      description: 'Expanded services to international markets.',
      achievement: '1000+ projects delivered',
    },
    {
      year: 2024,
      title: 'Digital Transformation Leader',
      description: 'Recognized as a leader in digital transformation services.',
      achievement: '2000+ clients worldwide',
    },
  ]

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = itemRefs.current.indexOf(entry.target as HTMLDivElement)
            if (index !== -1) {
              setVisibleItems((prev) => new Set([...prev, index]))
            }
          }
        })
      },
      { threshold: 0.3 }
    )

    itemRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref)
    })

    return () => {
      itemRefs.current.forEach((ref) => {
        if (ref) observer.unobserve(ref)
      })
    }
  }, [])

  return (
    <section className="timeline-section section">
      <div className="container">
        <div className="section-header">
          <h2>Our Journey</h2>
          <p className="section-subtitle">
            Key milestones and achievements throughout our history
          </p>
        </div>
        <div className="timeline">
          {milestones.map((milestone, index) => (
            <div
              key={index}
              ref={(el) => {
                itemRefs.current[index] = el
              }}
              className={`timeline-item ${
                visibleItems.has(index) ? 'visible' : ''
              } ${index % 2 === 0 ? 'left' : 'right'}`}
            >
              <div className="timeline-marker">
                <div className="timeline-year">{milestone.year}</div>
              </div>
              <div className="timeline-content">
                <h3>{milestone.title}</h3>
                <p>{milestone.description}</p>
                <div className="timeline-achievement">
                  <strong>{milestone.achievement}</strong>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Timeline

