import { useEffect, useState } from 'react'
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import './CompanyMetrics.css'

interface Metric {
  value: string
  label: string
  suffix?: string
}

const CompanyMetrics = () => {
  const [animatedValues, setAnimatedValues] = useState<{ [key: string]: number }>({})
  const { elementRef, isVisible } = useIntersectionObserver({
    threshold: 0.3,
    triggerOnce: true,
  })
  const prefersReducedMotion = useReducedMotion()

  const metrics: Metric[] = [
    { value: '2000', label: 'Clients Served', suffix: '+' },
    { value: '500', label: 'Projects Completed', suffix: '+' },
    { value: '15', label: 'Years Experience', suffix: '+' },
    { value: '98', label: 'Client Satisfaction', suffix: '%' },
  ]

  useEffect(() => {
    if (!isVisible) return

    // Skip animation if reduced motion is preferred
    if (prefersReducedMotion) {
      const finalValues: { [key: string]: number } = {}
      metrics.forEach((metric) => {
        finalValues[metric.label] = parseInt(metric.value.replace(/\D/g, ''))
      })
      setAnimatedValues(finalValues)
      return
    }

    const animations: { [key: string]: number } = {}
    const timers: NodeJS.Timeout[] = []
    
    metrics.forEach((metric) => {
      const numericValue = parseInt(metric.value.replace(/\D/g, ''))
      let current = 0
      const increment = numericValue / 60
      const timer = setInterval(() => {
        current += increment
        if (current >= numericValue) {
          current = numericValue
          clearInterval(timer)
        }
        animations[metric.label] = Math.floor(current)
        setAnimatedValues({ ...animations })
      }, 16)
      timers.push(timer)
    })

    return () => {
      timers.forEach((timer) => clearInterval(timer))
    }
  }, [isVisible, prefersReducedMotion])

  return (
    <section ref={elementRef as React.RefObject<HTMLElement>} className="company-metrics section">
      <div className="container">
        <div className="section-header">
          <h2>Our Impact</h2>
          <p className="section-subtitle">
            Numbers that reflect our commitment to excellence
          </p>
        </div>
        <div className={`metrics-grid ${isVisible ? 'visible' : ''}`}>
          {metrics.map((metric, index) => {
            const numericValue = parseInt(metric.value.replace(/\D/g, ''))
            const displayValue = animatedValues[metric.label] ?? 0
            
            return (
              <div key={index} className="metric-card">
                <div className="metric-value">
                  {displayValue}
                  {metric.suffix}
                </div>
                <div className="metric-label">{metric.label}</div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default CompanyMetrics
