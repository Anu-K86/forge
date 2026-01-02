import './Deliverables.css'

interface Deliverable {
  id: string
  name: string
  type: 'file' | 'document' | 'report'
  date: string
}

interface DeliverablesProps {
  deliverables: Deliverable[]
}

const Deliverables = ({ deliverables }: DeliverablesProps) => {
  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'file':
        return '📄'
      case 'document':
        return '📋'
      case 'report':
        return '📊'
      default:
        return '📄'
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

  if (deliverables.length === 0) {
    return (
      <div className="deliverables-section">
        <h2>Deliverables</h2>
        <p className="no-deliverables">No deliverables available yet.</p>
      </div>
    )
  }

  return (
    <div className="deliverables-section">
      <h2>Deliverables</h2>
      <div className="deliverables-list">
        {deliverables.map((deliverable) => (
          <div key={deliverable.id} className="deliverable-item">
            <div className="deliverable-icon">{getTypeIcon(deliverable.type)}</div>
            <div className="deliverable-content">
              <div className="deliverable-header">
                <h3>{deliverable.name}</h3>
                <span className="deliverable-type">{deliverable.type}</span>
              </div>
              <span className="deliverable-date">
                Delivered: {formatDate(deliverable.date)}
              </span>
            </div>
            <div className="deliverable-action">
              <button className="view-btn" disabled title="View-only access">
                View
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Deliverables

