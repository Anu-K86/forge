import { Link } from 'react-router-dom'
import Button from '../common/Button'
import './CallToAction.css'

const CallToAction = () => {
  return (
    <section className="cta section">
      <div className="container">
        <div className="cta-content">
          <h2>Ready to Get Started?</h2>
          <p>
            Let's discuss how we can help transform your business and achieve
            your goals.
          </p>
          <div className="cta-buttons">
            <Link to="/contact">
              <Button size="lg">Contact Us</Button>
            </Link>
            <Link to="/company">
              <Button variant="outline" size="lg">
                Learn More
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CallToAction

