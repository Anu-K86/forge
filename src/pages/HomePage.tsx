import Hero from '../components/home/Hero'
import ServicesOverview from '../components/home/ServicesOverview'
import CompanyMetrics from '../components/home/CompanyMetrics'
import FeaturedProjects from '../components/home/FeaturedProjects'
import Testimonials from '../components/home/Testimonials'
import CallToAction from '../components/home/CallToAction'
import './HomePage.css'

const HomePage = () => {
  return (
    <main className="home-page">
      <Hero />
      <ServicesOverview />
      <CompanyMetrics />
      <FeaturedProjects />
      <Testimonials />
      <CallToAction />
    </main>
  )
}

export default HomePage

