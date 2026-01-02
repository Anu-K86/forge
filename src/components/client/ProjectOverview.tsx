import './ProjectOverview.css'

interface Project {
  id: string
  name: string
  status: 'in-progress' | 'completed'
  progress: number
}

interface ProjectOverviewProps {
  projects: Project[]
  selectedProject: Project | null
  onSelectProject: (project: Project) => void
}

const ProjectOverview = ({
  projects,
  selectedProject,
  onSelectProject,
}: ProjectOverviewProps) => {
  return (
    <div className="project-overview">
      <h2>Your Projects</h2>
      <div className="projects-list">
        {projects.map((project) => (
          <div
            key={project.id}
            className={`project-card ${
              selectedProject?.id === project.id ? 'selected' : ''
            }`}
            onClick={() => onSelectProject(project)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                onSelectProject(project)
              }
            }}
          >
            <div className="project-header">
              <h3>{project.name}</h3>
              <span
                className={`status-badge status-${project.status}`}
              >
                {project.status === 'in-progress' ? 'In Progress' : 'Completed'}
              </span>
            </div>
            <div className="progress-section">
              <div className="progress-label">
                <span>Progress</span>
                <span className="progress-percentage">{project.progress}%</span>
              </div>
              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{ width: `${project.progress}%` }}
                ></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ProjectOverview

