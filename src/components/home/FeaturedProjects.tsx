import './FeaturedProjects.css'

const FeaturedProjects = () => {
  const projects = [
    {
      title: 'Enterprise Platform',
      description:
        'Scalable platform solution for large organizations with complex requirements.',
      category: 'Development',
    },
    {
      title: 'Digital Transformation',
      description:
        'Complete modernization of legacy systems with cutting-edge technology.',
      category: 'Consulting',
    },
    {
      title: 'Cloud Migration',
      description:
        'Seamless migration to cloud infrastructure with zero downtime.',
      category: 'Strategy',
    },
  ]

  return (
    <section className="featured-projects section">
      <div className="container">
        <div className="section-header">
          <h2>Featured Projects</h2>
          <p className="section-subtitle">
            Showcasing our recent work and successful implementations
          </p>
        </div>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <div className="project-category">{project.category}</div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FeaturedProjects

