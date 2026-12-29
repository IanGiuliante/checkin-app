import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import LoginPage from "./auth/pages/LoginPage";
import SuperAdminLoginPage from "./auth/pages/SuperAdminLoginPage";
import OnboardingPage from "./auth/pages/OnboardingPage";
import SuperAdminLayout from "./superAdmin/layouts/SuperAdminLayout";
import MainMenuPage from "./superAdmin/pages/MainMenuPage";
import TenantsClientsPage from "./superAdmin/pages/TenantsClientsPage";
import PlansPage from "./superAdmin/pages/PlansPage";
import ServerStatusPage from "./superAdmin/pages/ServerStatusPage";
import SettingsPage from "./superAdmin/pages/SettingsPage";
import AdminLayout from "./admin/layouts/AdminLayout";
import OperatorMainPage from "./operator/pages/OperatorMainPage";

const SUPER_ADMIN_LOGIN_PATH =
  import.meta.env.VITE_SUPER_ADMIN_LOGIN_PATH || "/sa-login-privado";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<LoginPage />} />
        <Route
          path={SUPER_ADMIN_LOGIN_PATH}
          element={<SuperAdminLoginPage />}
        />
        <Route path="/onboarding/:token" element={<OnboardingPage />} />

        {/* Super Admin */}
        <Route path="/super-admin" element={<SuperAdminLayout />}>
          <Route index element={<MainMenuPage />} />
          <Route path="tenants" element={<TenantsClientsPage />} />
          <Route path="plans" element={<PlansPage />} />
          <Route path="server-status" element={<ServerStatusPage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>

        {/* Admin */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route
            index
            element={<h1 className="text-2xl font-bold">Inicio Admin</h1>}
          />
        </Route>

        {/* Tablet de sucursal / Operario */}
        <Route path="/operario" element={<OperatorMainPage />} />

        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
