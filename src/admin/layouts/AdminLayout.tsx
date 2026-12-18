import MainLayout, { type NavItem } from "../../shared/layouts/MainLayout";

const adminNavItems: NavItem[] = [
  { to: "/admin", label: "Inicio", end: true },
  { to: "/admin/operadores", label: "Operadores" },
  { to: "/admin/configuracion", label: "Configuración" },
];

function AdminLayout() {
  return (
    <MainLayout
      title="laboro · Admin"
      navItems={adminNavItems}
      footer="Sesión de empresa"
    />
  );
}

export default AdminLayout;
