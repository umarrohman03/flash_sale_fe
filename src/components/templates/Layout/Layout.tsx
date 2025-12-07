import { ReactNode } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuthContext } from '@contexts/AuthContext'
import { Button } from '@atoms/Button'
import './Layout.css'

/**
 * Layout Template Component
 * Defines the overall page structure
 * UI Layer
 */
export interface LayoutProps {
  children: ReactNode
}

export function Layout({ children }: LayoutProps) {
  const navigate = useNavigate()
  const { isAuthenticated, user, logout } = useAuthContext()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="layout">
      <header className="layout__header">
        <nav className="layout__nav">
          <Link to={isAuthenticated ? "/dashboard" : "/login"} className="layout__logo">
            Flash Sale
          </Link>
          <div className="layout__nav-links">
            {isAuthenticated ? (
              <>
                <div className="layout__user-info">
                  <span className="layout__username">{user?.username}</span>
                  <Button variant="outline" size="small" onClick={handleLogout}>
                    Logout
                  </Button>
                </div>
              </>
            ) : (
              <Link to="/login" className="layout__nav-link">Login</Link>
            )}
          </div>
        </nav>
      </header>
      <main className="layout__main">
        {children}
      </main>
      <footer className="layout__footer">
        <p>&copy; 2024 Flash Sale. All rights reserved.</p>
      </footer>
    </div>
  )
}

