import { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import InviteModal from "../components/InviteModal";

interface NavItem {
  to: string;
  label: string;
  end?: boolean;
}

const navItems: NavItem[] = [
  { to: "/super-admin", label: "Menú Principal", end: true },
  { to: "/super-admin/tenants", label: "Negocios y Clientes" },
  { to: "/super-admin/plans", label: "Planes y Tarifas" },
  { to: "/super-admin/server-status", label: "Estado de Servidor" },
];

function SuperAdminLayout() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isInviteOpen, setIsInviteOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="min-h-screen flex bg-canvas text-prussian">
      {/* Overlay mobile */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-prussian/60 md:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-prussian text-white flex flex-col transform transition-transform duration-200 md:static md:translate-x-0 ${
          isMobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Brand Header */}
        <div className="h-20 px-5 flex items-center justify-between border-b border-white/10">
          <div className="flex items-center gap-3">
            {/* Espacio vacío reservado para el logo */}
            <div className="w-10 h-10 rounded-lg bg-white/10 border border-white/15 shrink-0" />
            <div className="flex flex-col leading-tight">
              <span className="text-xl font-bold tracking-wide text-white">
                LABORO
              </span>
              <span className="text-[11px] font-medium text-slate-400">
                Super Admin
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsMobileOpen(false)}
            aria-label="Cerrar menú"
            className="md:hidden text-slate-400 hover:text-white text-lg"
          >
            ✕
          </button>
        </div>

        {/* Navegación principal */}
        <nav className="flex-1 p-4 flex flex-col gap-1.5 overflow-y-auto">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setIsMobileOpen(false)}
              className={({ isActive }) =>
                `px-3.5 py-2.5 rounded-lg text-sm font-medium transition ${
                  isActive
                    ? "bg-accent text-white shadow-sm"
                    : "text-slate-300 hover:bg-prussian-light hover:text-white"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Footer: Settings + Perfil */}
        <div className="p-4 border-t border-white/10 flex flex-col gap-3">
          <NavLink
            to="/super-admin/settings"
            onClick={() => setIsMobileOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-2.5 px-3.5 py-2 rounded-lg text-sm font-medium transition ${
                isActive
                  ? "bg-accent text-white"
                  : "text-slate-300 hover:bg-prussian-light hover:text-white"
              }`
            }
          >
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
            Settings
          </NavLink>

          <div className="flex items-center gap-3 px-2 pt-2 border-t border-white/10">
            <div className="w-9 h-9 rounded-full bg-accent/20 border border-accent/40 text-accent-soft flex items-center justify-center text-sm font-semibold shrink-0">
              I
            </div>
            <div className="flex flex-col min-w-0 leading-tight">
              <span className="text-sm font-semibold text-white truncate">
                Ian
              </span>
              <span className="text-[11px] text-slate-400">Super Admin</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Contenedor derecho */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="h-16 px-4 sm:px-6 bg-white border-b border-border flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1 max-w-md">
            <button
              type="button"
              onClick={() => setIsMobileOpen(true)}
              aria-label="Abrir menú"
              className="md:hidden p-2 rounded-lg text-prussian hover:bg-slate-100"
            >
              ☰
            </button>

            <div className="relative w-full">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z"
                  />
                </svg>
              </span>
              <input
                type="search"
                placeholder="Buscar negocio, admin o plan..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3.5 py-2 text-sm bg-canvas border border-border rounded-lg text-prussian placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-accent/25 focus:border-accent"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsInviteOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-accent hover:bg-accent-hover text-white text-sm font-medium shadow-sm transition cursor-pointer whitespace-nowrap"
          >
            <span>+</span>
            <span className="hidden sm:inline">Crear Invitaciones</span>
          </button>
        </header>

        {/* Contenido dinámico */}
        <main className="flex-1 p-4 sm:p-6 overflow-y-auto">
          <Outlet context={{ searchQuery }} />
        </main>
      </div>

      <InviteModal
        isOpen={isInviteOpen}
        onClose={() => setIsInviteOpen(false)}
      />
    </div>
  );
}

export default SuperAdminLayout;
