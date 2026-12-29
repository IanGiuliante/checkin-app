interface KpiItem {
  label: string;
  value: string;
  detail: string;
}

type BusinessStatus = "Activo" | "Por vencer" | "Pendiente";

interface RecentBusiness {
  id: string;
  name: string;
  adminName: string;
  contact: string;
  plan: string;
  operatorsUsed: number;
  operatorsLimit: number;
  status: BusinessStatus;
  expiration: string;
}

const kpis: KpiItem[] = [
  {
    label: "Negocios Afiliados",
    value: "24",
    detail: "+3 este mes",
  },
  {
    label: "Operarios totales",
    value: "186",
    detail: "De 240 cupos activos",
  },
  {
    label: "Ingreso último mes",
    value: "$1.450.000",
    detail: "+12% respecto al mes anterior",
  },
  {
    label: "Invitaciones pendientes",
    value: "5",
    detail: "2 vencen esta semana",
  },
];

const recentBusinesses: RecentBusiness[] = [
  {
    id: "1",
    name: "Distribuidora Norte",
    adminName: "Marcos Gómez",
    contact: "marcos@distnorte.com",
    plan: "Enterprise",
    operatorsUsed: 18,
    operatorsLimit: 25,
    status: "Activo",
    expiration: "15/01/2027",
  },
  {
    id: "2",
    name: "Koati Bar",
    adminName: "Lucía Fernández",
    contact: "lucia@koati.com.ar",
    plan: "Pro",
    operatorsUsed: 9,
    operatorsLimit: 10,
    status: "Por vencer",
    expiration: "24/12/2026",
  },
  {
    id: "3",
    name: "Castillo Baterías",
    adminName: "Diego Castillo",
    contact: "diego@castillobaterias.com.ar",
    plan: "Pro",
    operatorsUsed: 6,
    operatorsLimit: 10,
    status: "Activo",
    expiration: "10/02/2027",
  },
  {
    id: "4",
    name: "Ferretería Central",
    adminName: "Sofía Ruiz",
    contact: "sofia@ferrecentral.com",
    plan: "Inicial",
    operatorsUsed: 0,
    operatorsLimit: 5,
    status: "Pendiente",
    expiration: "—",
  },
];

const statusStyles: Record<BusinessStatus, string> = {
  Activo: "bg-emerald-50 text-emerald-700 border-emerald-200",
  "Por vencer": "bg-amber-50 text-amber-700 border-amber-200",
  Pendiente: "bg-accent-soft text-accent border-accent/25",
};

function MainMenuPage() {
  return (
    <div className="flex flex-col gap-6">
      {/* KPI Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {kpis.map((kpi) => (
          <div
            key={kpi.label}
            className="bg-card border border-border rounded-xl p-5 shadow-[0_1px_2px_rgba(14,22,41,0.04)] flex flex-col gap-1.5"
          >
            <span className="text-xs font-medium text-slate-500">
              {kpi.label}
            </span>
            <span className="text-2xl font-bold text-prussian tracking-tight">
              {kpi.value}
            </span>
            <span className="text-xs text-slate-400">{kpi.detail}</span>
          </div>
        ))}
      </section>

      {/* Tabla de últimos negocios */}
      <section className="bg-card border border-border rounded-xl shadow-[0_1px_2px_rgba(14,22,41,0.04)] overflow-hidden">
        <div className="px-5 py-4 border-b border-border flex items-center justify-between">
          <div>
            <h2 className="text-base font-semibold text-prussian">
              Últimos negocios registrados
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Vista rápida de los movimientos recientes
            </p>
          </div>
        </div>

        <div className="overflow-x-auto max-h-105 overflow-y-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-canvas text-xs font-semibold text-slate-500 uppercase tracking-wide sticky top-0 border-b border-border">
              <tr>
                <th className="px-5 py-3">Negocio</th>
                <th className="px-5 py-3">Admin / Contacto</th>
                <th className="px-5 py-3">Plan</th>
                <th className="px-5 py-3">Operarios</th>
                <th className="px-5 py-3">Estado</th>
                <th className="px-5 py-3">Vencimiento</th>
                <th className="px-5 py-3 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {recentBusinesses.map((b) => (
                <tr
                  key={b.id}
                  className="hover:bg-slate-50/80 transition-colors"
                >
                  <td className="px-5 py-3.5 font-medium text-prussian whitespace-nowrap">
                    {b.name}
                  </td>
                  <td className="px-5 py-3.5 whitespace-nowrap">
                    <div className="flex flex-col leading-tight">
                      <span className="text-prussian font-medium">
                        {b.adminName}
                      </span>
                      <span className="text-xs text-slate-500">
                        {b.contact}
                      </span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-slate-700 whitespace-nowrap">
                    {b.plan}
                  </td>
                  <td className="px-5 py-3.5 text-slate-700 whitespace-nowrap">
                    <span className="font-semibold text-prussian">
                      {b.operatorsUsed}
                    </span>{" "}
                    / {b.operatorsLimit}
                  </td>
                  <td className="px-5 py-3.5 whitespace-nowrap">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${statusStyles[b.status]}`}
                    >
                      {b.status}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-slate-600 whitespace-nowrap">
                    {b.expiration}
                  </td>
                  <td className="px-5 py-3.5 text-right whitespace-nowrap">
                    <button
                      type="button"
                      className="text-xs font-medium text-accent hover:text-accent-hover cursor-pointer"
                    >
                      Ver detalle
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default MainMenuPage;
