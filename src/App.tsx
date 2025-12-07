import { Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuthContext } from '@contexts/AuthContext'
import { ProtectedRoute } from '@organisms/ProtectedRoute'
import { LoginPage } from '@pages/LoginPage'
import { DashboardPage } from '@pages/DashboardPage'
import { Layout } from '@templates/Layout'

/**
 * Component to handle root path redirect
 * Redirects to dashboard if authenticated, otherwise to login
 */
function RootRedirect() {
  const { isAuthenticated } = useAuthContext()
  return <Navigate to={isAuthenticated ? '/dashboard' : '/login'} replace />
}

/**
 * Component to prevent authenticated users from accessing login page
 */
function LoginRoute() {
  const { isAuthenticated } = useAuthContext()
  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />
  }
  return <LoginPage />
}

function App() {
  return (
    <AuthProvider>
      <Layout>
        <Routes>
          <Route path="/" element={<RootRedirect />} />
          <Route path="/login" element={<LoginRoute />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardPage />
              </ProtectedRoute>
            }
          />
        </Routes>
      </Layout>
    </AuthProvider>
  )
}

export default App

