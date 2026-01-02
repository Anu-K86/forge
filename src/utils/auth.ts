// Simple authentication utility
// In a real application, this would interact with a backend API

export interface User {
  id: string
  email: string
  name: string
}

const STORAGE_KEY = 'forge_client_auth'

export const authService = {
  login: (email: string, password: string): Promise<User> => {
    // Simulate API call
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Demo credentials - in production, this would be handled by backend
        if (
          (email === 'client@example.com' && password === 'password123') ||
          (email === 'demo@forge.com' && password === 'demo123')
        ) {
          const user: User = {
            id: '1',
            email,
            name: email.split('@')[0],
          }
          localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
          resolve(user)
        } else {
          reject(new Error('Invalid email or password'))
        }
      }, 1000)
    })
  },

  logout: (): void => {
    localStorage.removeItem(STORAGE_KEY)
  },

  getCurrentUser: (): User | null => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      try {
        return JSON.parse(stored) as User
      } catch {
        return null
      }
    }
    return null
  },

  isAuthenticated: (): boolean => {
    return authService.getCurrentUser() !== null
  },
}

