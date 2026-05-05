import { Routes, Route } from 'react-router-dom'
import { Home } from '../pages/HomePage'
import { NotFoundPage } from '../pages/NotFoundPage'
import { HeaderComponent } from '../components/HeaderComponent'
import { LoginPage } from '../pages/loginPage'

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HeaderComponent />}>
        <Route path="/" index element={<Home />} />
        <Route path="/login" element={<LoginPage />} />
      </Route>
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}
