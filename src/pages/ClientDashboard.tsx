import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { authService, User } from '../utils/auth'
import ProjectOverview from '../components/client/ProjectOverview'
import ProjectDetails from '../components/client/ProjectDetails'
import './ClientDashboard.css'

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

const ClientDashboard = () => {
  const [user, setUser] = useState<User | null>(null)
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const navigate = useNavigate()

  // Mock project data - in production, this would come from an API
  const mockProjects: Project[] = [
    {
      id: '1',
      name: 'Website Redesign',
      status: 'in-progress',
      progress: 65,
      milestones: [
        {
          id: 'm1',
          title: 'Design Phase',
          status: 'completed',
          date: '2024-01-15',
        },
        {
          id: 'm2',
          title: 'Development Phase',
          status: 'in-progress',
          date: '2024-02-20',
        },
        {
          id: 'm3',
          title: 'Testing & QA',
          status: 'pending',
          date: '2024-03-15',
        },
        {
          id: 'm4',
          title: 'Launch',
          status: 'pending',
          date: '2024-04-01',
        },
      ],
      deliverables: [
        {
          id: 'd1',
          name: 'Design Mockups',
          type: 'document',
          date: '2024-01-20',
        },
        {
          id: 'd2',
          name: 'Style Guide',
          type: 'document',
          date: '2024-01-25',
        },
        {
          id: 'd3',
          name: 'Progress Report Q1',
          type: 'report',
          date: '2024-02-28',
        },
      ],
    },
    {
      id: '2',
      name: 'Mobile App Development',
      status: 'in-progress',
      progress: 40,
      milestones: [
        {
          id: 'm5',
          title: 'Requirements Gathering',
          status: 'completed',
          date: '2024-01-10',
        },
        {
          id: 'm6',
          title: 'UI/UX Design',
          status: 'completed',
          date: '2024-02-05',
        },
        {
          id: 'm7',
          title: 'Development',
          status: 'in-progress',
          date: '2024-03-01',
        },
        {
          id: 'm8',
          title: 'Beta Testing',
          status: 'pending',
          date: '2024-04-15',
        },
      ],
      deliverables: [
        {
          id: 'd4',
          name: 'Requirements Document',
          type: 'document',
          date: '2024-01-15',
        },
        {
          id: 'd5',
          name: 'Design Prototypes',
          type: 'file',
          date: '2024-02-10',
        },
      ],
    },
  ]

  useEffect(() => {
    const currentUser = authService.getCurrentUser()
    if (!currentUser) {
      navigate('/client/login')
    } else {
      setUser(currentUser)
      // Set first project as selected by default
      if (mockProjects.length > 0) {
        setSelectedProject(mockProjects[0])
      }
    }
  }, [navigate])

  const handleLogout = () => {
    authService.logout()
    navigate('/client/login')
  }

  if (!user) {
    return null
  }

  return (
    <div className="client-dashboard">
      <header className="dashboard-header">
        <div className="container">
          <div className="header-content">
            <div>
              <h1>Client Dashboard</h1>
              <p className="welcome-text">Welcome back, {user.name}!</p>
            </div>
            <button onClick={handleLogout} className="logout-btn">
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="dashboard-content">
        <div className="container">
          <div className="dashboard-grid">
            <div className="projects-sidebar">
              <ProjectOverview
                projects={mockProjects}
                selectedProject={selectedProject}
                onSelectProject={setSelectedProject}
              />
            </div>
            <div className="project-details">
              {selectedProject ? (
                <ProjectDetails project={selectedProject} />
              ) : (
                <div className="no-selection">
                  <p>Select a project to view details</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default ClientDashboard

