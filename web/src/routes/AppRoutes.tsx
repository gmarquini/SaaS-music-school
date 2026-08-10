import { Routes, Route, Navigate, useLocation, Outlet } from "react-router-dom";
import { useContext, type ReactNode } from "react";
import { Home } from "../pages/HomePage";
import { NotFoundPage } from "../pages/NotFoundPage";
import { HeaderComponent } from "../components/HeaderComponent";
import { LoginPage } from "../pages/LoginPage";
import { DashboardPage } from "../pages/DashboardPage";
import { AuthContext } from "../context/AuthContext";
import { CoursePage } from "../pages/CoursePage";
import { NewCoursePage } from "../pages/NewCoursePage";
import { ExplorerPage } from "../pages/ExplorerPage";
import { FindSchoolPage } from "../pages/FindSchoolPage";
import { NewSchoolPage } from "../pages/newSchoolPage";

function RequireAuth({ children }: { children: ReactNode }) {
  const authContext = useContext(AuthContext);
  const location = useLocation();

  if (!authContext?.isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <>{children}</>;
}

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HeaderComponent />}>
        {/* Rotas públicas */}
        <Route index element={<Home />} />
        <Route path="login" element={<LoginPage defaultPage="login" />} />

        {/* Rotas protegidas */}
        <Route
          element={
            <RequireAuth>
              <Outlet />
            </RequireAuth>
          }
        >
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="course" element={<CoursePage />} />
          <Route path="newCoursePage" element={<NewCoursePage />} />
          <Route path="explorer" element={<ExplorerPage />} />
          <Route path="findSchool" element={<FindSchoolPage />} />
          <Route path="newSchool" element={<NewSchoolPage />} />
        </Route>
      </Route>
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
