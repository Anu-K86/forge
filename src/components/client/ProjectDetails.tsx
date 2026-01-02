import Milestones from './Milestones'
import Deliverables from './Deliverables'
import './ProjectDetails.css'

interface Milestone {
  id: string
  title: string
  status: 'completed' | 'in-progress' | 'pending'
  date: string
}

interface Deliverable {
  id: string
  name: string
  type: 'file' | 'document' | 'report'
  date: string
}

interface Project {
  id: string
  name: string
  status: 'in-progress' | 'completed'
  progress: number
  milestones: Milestone[]
  deliverables: Deliverable[]
}

interface ProjectDetailsProps {
  project: Project
}

const ProjectDetails = ({ project }: ProjectDetailsProps) => {
  return (
    <div className="project-details">
      <div className="project-header-section">
        <div>
          <h1>{project.name}</h1>
          <span className={`status-badge status-${project.status}`}>
            {project.status === 'in-progress' ? 'In Progress' : 'Completed'}
          </span>
        </div>
        <div className="progress-overview">
          <div className="progress-label">
            <span>Overall Progress</span>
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

      <div className="details-sections">
        <Milestones milestones={project.milestones} />
        <Deliverables deliverables={project.deliverables} />
      </div>
    </div>
  )
}

export default ProjectDetails

