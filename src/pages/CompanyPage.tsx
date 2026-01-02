import AboutSection from '../components/company/AboutSection'
import MissionVision from '../components/company/MissionVision'
import Timeline from '../components/company/Timeline'
import AnimatedBackground from '../components/common/AnimatedBackground'
import './CompanyPage.css'

const CompanyPage = () => {
  return (
    <main className="company-page">
      <AnimatedBackground variant="company" />
      <div className="company-content">
        <AboutSection />
        <MissionVision />
        <Timeline />
      </div>
    </main>
  )
}

export default CompanyPage

