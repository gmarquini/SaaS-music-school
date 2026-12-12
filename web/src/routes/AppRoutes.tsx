import { Routes, Route, Outlet } from "react-router-dom";
import { Home } from "../pages/HomePage";
import { NotFoundPage } from "../pages/NotFoundPage";
import { HeaderComponent } from "../components/HeaderComponent";
import { LoginPage } from "../pages/LoginPage";
import { DashboardPage } from "../pages/DashboardPage";
import { CoursePage } from "../pages/CoursePage";
import { NewCoursePage } from "../pages/NewCoursePage";
import { ExplorerPage } from "../pages/ExplorerPage";
import { FindSchoolPage } from "../pages/FindSchoolPage";
import { NewSchoolPage } from "../pages/newSchoolPage";
import { RequireAuth } from "../context/RequireAuth";
import { SideMenu } from "../components/SideMenu";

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
          <Route element={<SideMenu />}>
            <Route path="dashboard" element={<DashboardPage />} />
            <Route path="course" element={<CoursePage />} />
            <Route path="newCoursePage" element={<NewCoursePage />} />
            <Route path="explorer" element={<ExplorerPage />} />
            <Route path="findSchool" element={<FindSchoolPage />} />
            <Route path="newSchool" element={<NewSchoolPage />} />
          </Route>
        </Route>
      </Route>
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
