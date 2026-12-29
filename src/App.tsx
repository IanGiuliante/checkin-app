import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './shared/components/ToastProvider';
import { ProtectedRoute } from './shared/components/ProtectedRoute';
import { ROLES } from './domain/constants';

// Auth
import LoginPage from './auth/pages/LoginPage';
import SuperAdminLoginPage from './auth/pages/SuperAdminLoginPage';
import OnboardingPage from './auth/pages/OnboardingPage';

// Super Admin
import SuperAdminLayout from './superAdmin/layouts/SuperAdminLayout';
import MainMenuPage from './superAdmin/pages/MainMenuPage';
import TenantsClientsPage from './superAdmin/pages/TenantsClientsPage';
import PlansPage from './superAdmin/pages/PlansPage';
import ServerStatusPage from './superAdmin/pages/ServerStatusPage';
import SettingsPage from './superAdmin/pages/SettingsPage';

// Admin
import AdminLayout from './admin/layouts/AdminLayout';
import DashboardPage from './admin/pages/DashboardPage';
import EmployeesPage from './admin/pages/EmployeesPage';
import AlertsPunchesPage from './admin/pages/AlertsPunchesPage';
import HolidaysPage from './admin/pages/HolidaysPage';
import PayrollPage from './admin/pages/PayrollPage';

// Operario / Tablet
import OperatorMainPage from './operator/pages/OperatorMainPage';

const SUPER_ADMIN_LOGIN_PATH =
  import.meta.env.VITE_SUPER_ADMIN_LOGIN_PATH || '/sa-login-privado';

export default function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <AuthProvider>
          <Routes>
            {/* Rutas públicas */}
            <Route path="/login" element={<LoginPage />} />
            <Route
              path={SUPER_ADMIN_LOGIN_PATH}
              element={<SuperAdminLoginPage />}
            />
            <Route path="/onboarding/:token" element={<OnboardingPage />} />

            {/* Super Admin */}
            <Route
              path="/super-admin"
              element={
                <ProtectedRoute allowedRoles={[ROLES.SUPERADMIN]}>
                  <SuperAdminLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<MainMenuPage />} />
              <Route path="tenants" element={<TenantsClientsPage />} />
              <Route path="plans" element={<PlansPage />} />
              <Route path="server-status" element={<ServerStatusPage />} />
              <Route path="settings" element={<SettingsPage />} />
            </Route>

            {/* Admin */}
            <Route
              path="/admin"
              element={
                <ProtectedRoute allowedRoles={[ROLES.ADMIN]}>
                  <AdminLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<DashboardPage />} />
              <Route path="empleados" element={<EmployeesPage />} />
              <Route path="alertas" element={<AlertsPunchesPage />} />
              <Route path="feriados" element={<HolidaysPage />} />
              <Route path="liquidacion" element={<PayrollPage />} />
            </Route>

            {/* Tablet / Operario */}
            <Route
              path="/operario"
              element={
                <ProtectedRoute allowedRoles={[ROLES.KIOSK]}>
                  <OperatorMainPage />
                </ProtectedRoute>
              }
            />

            {/* Compatibilidad con rutas viejas */}
            <Route
              path="/superadmin"
              element={<Navigate to="/super-admin" replace />}
            />
            <Route path="/kiosk" element={<Navigate to="/operario" replace />} />

            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </AuthProvider>
      </ToastProvider>
    </BrowserRouter>
  );
}