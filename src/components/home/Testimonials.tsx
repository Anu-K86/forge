import './Testimonials.css'

const Testimonials = () => {
  const testimonials = [
    {
      quote:
        'Forge transformed our business operations with their innovative solutions. The results exceeded our expectations.',
      author: 'Sarah Johnson',
      role: 'CEO, TechCorp',
      company: 'TechCorp',
    },
    {
      quote:
        'Professional, reliable, and results-driven. Working with Forge was one of the best decisions we made.',
      author: 'Michael Chen',
      role: 'CTO, InnovateLabs',
      company: 'InnovateLabs',
    },
    {
      quote:
        'Their expertise and attention to detail helped us achieve our goals faster than we anticipated.',
      author: 'Emily Rodriguez',
      role: 'Director, GrowthCo',
      company: 'GrowthCo',
    },
  ]

  return (
    <section className="testimonials section">
      <div className="container">
        <div className="section-header">
          <h2>What Our Clients Say</h2>
          <p className="section-subtitle">
            Trusted by leading organizations worldwide
          </p>
        </div>
        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="testimonial-card">
              <div className="testimonial-quote">
                <svg
                  width="40"
                  height="40"
                  viewBox="0 0 40 40"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M10 20C10 14.477 14.477 10 20 10C25.523 10 30 14.477 30 20C30 25.523 25.523 30 20 30C14.477 30 10 25.523 10 20Z"
                    fill="var(--primary)"
                    fillOpacity="0.1"
                  />
                  <path
                    d="M15 18C15 16.343 16.343 15 18 15C19.657 15 21 16.343 21 18C21 19.657 19.657 21 18 21C16.343 21 15 19.657 15 18Z"
                    fill="var(--primary)"
                  />
                </svg>
                <p>"{testimonial.quote}"</p>
              </div>
              <div className="testimonial-author">
                <div className="author-name">{testimonial.author}</div>
                <div className="author-role">{testimonial.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials

