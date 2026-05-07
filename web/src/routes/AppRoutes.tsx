import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { useContext, type ReactNode } from 'react'
import { Home } from '../pages/HomePage'
import { NotFoundPage } from '../pages/NotFoundPage'
import { HeaderComponent } from '../components/HeaderComponent'
import { LoginPage } from '../pages/LoginPage'
import { DashboardPage } from '../pages/DashboardPage'
import { AuthContext } from '../context/AuthContext'

function RequireAuth({ children }: { children: ReactNode }) {
  const authContext = useContext(AuthContext)
  const location = useLocation()

  if (!authContext?.isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  return children
}

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HeaderComponent />}>
        <Route path="/" index element={<Home />} />
        <Route path="/login" element={<LoginPage defaultPage="login" />} />
        <Route
          path="/dashboard"
          element={
            <RequireAuth>
              <DashboardPage />
            </RequireAuth>
          }
        />
      </Route>
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}
