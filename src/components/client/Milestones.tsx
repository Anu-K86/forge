import './Milestones.css'

interface Milestone {
  id: string
  title: string
  status: 'completed' | 'in-progress' | 'pending'
  date: string
}

interface MilestonesProps {
  milestones: Milestone[]
}

const Milestones = ({ milestones }: MilestonesProps) => {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return '✓'
      case 'in-progress':
        return '⟳'
      case 'pending':
        return '○'
      default:
        return '○'
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    })
  }

  return (
    <div className="milestones-section">
      <h2>Milestones</h2>
      <div className="milestones-list">
        {milestones.map((milestone, index) => (
          <div
            key={milestone.id}
            className={`milestone-item milestone-${milestone.status}`}
          >
            <div className="milestone-indicator">
              <span className="milestone-icon">{getStatusIcon(milestone.status)}</span>
            </div>
            <div className="milestone-content">
              <div className="milestone-header">
                <h3>{milestone.title}</h3>
                <span className="milestone-date">{formatDate(milestone.date)}</span>
              </div>
              <span className="milestone-status-text">
                {milestone.status === 'completed'
                  ? 'Completed'
                  : milestone.status === 'in-progress'
                  ? 'In Progress'
                  : 'Pending'}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Milestones

