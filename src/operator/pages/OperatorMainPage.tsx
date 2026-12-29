import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Camera,
  CheckCircle2,
  ChevronDown,
  LogOut,
  MapPin,
  Sun,
  X,
} from "lucide-react";

interface Operator {
  id: string;
  firstName: string;
  lastName: string;
  branch: string;
  avatarUrl?: string;
}

type ModalStep = "pin" | "scanning" | "success";

const BRANCHES = ["Casa Central", "Sucursal Norte", "Sucursal Sur", "Depósito"];

const MOCK_OPERATORS: Operator[] = [
  { id: "1", firstName: "Juan", lastName: "Pérez", branch: "Casa Central" },
  { id: "2", firstName: "María", lastName: "Gómez", branch: "Casa Central" },
  {
    id: "3",
    firstName: "Lucas",
    lastName: "Fernández",
    branch: "Sucursal Norte",
  },
  {
    id: "4",
    firstName: "Sofía",
    lastName: "Rodríguez",
    branch: "Sucursal Norte",
  },
  { id: "5", firstName: "Mateo", lastName: "López", branch: "Depósito" },
  { id: "6", firstName: "Valentina", lastName: "Díaz", branch: "Casa Central" },
  { id: "7", firstName: "Tomás", lastName: "Ruiz", branch: "Depósito" },
  { id: "8", firstName: "Camila", lastName: "Silva", branch: "Sucursal Sur" },
  { id: "9", firstName: "Nicolás", lastName: "Torres", branch: "Sucursal Sur" },
];

function OperatorMainPage() {
  const navigate = useNavigate();

  // Sucursal fija asignada a esta tablet (donde queda guardado el check-in)
  const [tabletBranch] = useState(
    () => localStorage.getItem("laboro_branch") || "Sucursal Norte",
  );
  // Sucursal usada solo para buscar el perfil del operario
  const [selectedBranch, setSelectedBranch] = useState(tabletBranch);

  const [selectedOperator, setSelectedOperator] = useState<Operator | null>(
    null,
  );
  const [modalStep, setModalStep] = useState<ModalStep>("pin");
  const [pin, setPin] = useState("");
  const [now, setNow] = useState(() => new Date());

  // Reloj en vivo para el header y el comprobante
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(timer);
  }, []);

  const closeModal = () => {
    setSelectedOperator(null);
    setPin("");
    setModalStep("pin");
    setSelectedBranch(tabletBranch);
  };

  // Cierra el modal de éxito automáticamente después de unos segundos
  useEffect(() => {
    if (modalStep !== "success") return;
    const timeout = setTimeout(() => {
      setSelectedOperator(null);
      setPin("");
      setModalStep("pin");
      setSelectedBranch(tabletBranch);
    }, 3500);
    return () => clearTimeout(timeout);
  }, [modalStep, tabletBranch]);

  const formattedDate = now.toLocaleDateString("es-AR", {
    weekday: "long",
    day: "2-digit",
    month: "2-digit",
  });
  const capitalizedDate =
    formattedDate.charAt(0).toUpperCase() + formattedDate.slice(1);
  const formattedTime = now.toLocaleTimeString("es-AR", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  const filteredOperators = MOCK_OPERATORS.filter(
    (op) => op.branch === selectedBranch,
  );

  const openOperatorModal = (operator: Operator) => {
    setSelectedOperator(operator);
    setPin("");
    setModalStep("pin");
  };

  const handlePinChange = (value: string) => {
    const numeric = value.replace(/\D/g, "").slice(0, 4);
    setPin(numeric);

    if (numeric.length === 4 && selectedOperator) {
      setModalStep("scanning");

      // Payload real para enviar al backend
      const checkInPayload = {
        operatorId: selectedOperator.id,
        operatorHomeBranch: selectedOperator.branch, // origen del operario
        checkInBranch: tabletBranch, // donde se fichó realmente
        timestamp: new Date().toISOString(),
      };
      console.log("Check-in registrado:", checkInPayload);

      setTimeout(() => {
        setModalStep("success");
      }, 900);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("laboro_branch");
    navigate("/login");
  };

  const getInitials = (op: Operator) =>
    `${op.firstName.charAt(0)}${op.lastName.charAt(0)}`.toUpperCase();

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-prussian select-none">
      {/* Top Bar */}
      <header className="bg-prussian text-white px-6 sm:px-8 py-5 flex items-center justify-between gap-4 shadow-sm">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Registro
          </h1>
          <p className="text-xs text-slate-300 mt-0.5">
            Tablet asignada a{" "}
            <span className="font-semibold text-white">{tabletBranch}</span>
          </p>
        </div>

        <div className="flex items-center gap-4 text-right">
          <div>
            <p className="text-xs sm:text-sm text-slate-300 font-medium">
              {capitalizedDate}
            </p>
            <p className="text-2xl sm:text-3xl font-bold tabular-nums leading-tight">
              {formattedTime}
            </p>
          </div>
          <div className="w-11 h-11 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center">
            <Sun className="w-6 h-6 text-amber-300" />
          </div>
          <button
            type="button"
            onClick={handleLogout}
            aria-label="Cerrar sesión de tablet"
            title="Cerrar sesión"
            className="p-2.5 rounded-xl bg-white/10 border border-white/15 text-slate-300 hover:text-white hover:bg-white/20 transition cursor-pointer"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Selector de sucursal (solo filtro de búsqueda) */}
      <div className="px-6 sm:px-8 pt-6 pb-2 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3 w-full max-w-md">
          <div className="relative inline-flex items-center flex-1 max-w-xs">
            <MapPin className="w-4 h-4 text-slate-500 absolute left-3.5 pointer-events-none" />
            <select
              value={selectedBranch}
              onChange={(e) => setSelectedBranch(e.target.value)}
              aria-label="Buscar operarios por sucursal"
              className="w-full appearance-none bg-card border border-border rounded-xl pl-10 pr-10 py-3 text-sm font-medium text-prussian shadow-xs focus:outline-none focus:ring-2 focus:ring-accent/25 focus:border-accent cursor-pointer"
            >
              {BRANCHES.map((branch) => (
                <option key={branch} value={branch}>
                  {branch}
                </option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 text-slate-500 absolute right-3.5 pointer-events-none" />
          </div>

          {selectedBranch !== tabletBranch && (
            <span className="text-xs text-slate-500">
              Buscando en otra sucursal
            </span>
          )}
        </div>

        <span className="hidden sm:inline-block text-xs font-medium text-slate-500">
          {filteredOperators.length}{" "}
          {filteredOperators.length === 1 ? "operario" : "operarios"}
        </span>
      </div>

      {/* Grilla de operarios */}
      <main className="flex-1 px-6 sm:px-8 py-5 overflow-y-auto">
        {filteredOperators.length === 0 ? (
          <div className="max-w-md mx-auto mt-12 text-center bg-card border border-border rounded-2xl p-8">
            <p className="text-sm font-medium text-prussian">
              No hay operarios en {selectedBranch}
            </p>
            <p className="text-xs text-slate-500 mt-1">
              Probá seleccionando otra sucursal en el filtro superior.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5 max-w-6xl mx-auto">
            {filteredOperators.map((op) => (
              <button
                key={op.id}
                type="button"
                onClick={() => openOperatorModal(op)}
                className="group bg-card border border-border rounded-2xl p-5 flex flex-col items-center gap-3.5 shadow-[0_1px_3px_rgba(32,44,57,0.06)] hover:border-prussian/40 hover:shadow-md active:scale-[0.98] transition cursor-pointer"
              >
                {/* Foto / Avatar del operario */}
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-accent-soft border border-border flex items-center justify-center overflow-hidden group-hover:bg-prussian/10 transition">
                  {op.avatarUrl ? (
                    <img
                      src={op.avatarUrl}
                      alt={`${op.firstName} ${op.lastName}`}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-2xl sm:text-3xl font-bold text-prussian">
                      {getInitials(op)}
                    </span>
                  )}
                </div>

                <div className="text-center leading-tight">
                  <p className="text-base sm:text-lg font-semibold text-prussian">
                    {op.firstName} {op.lastName}
                  </p>
                  <p className="text-xs text-slate-500 mt-1">{op.branch}</p>
                </div>
              </button>
            ))}
          </div>
        )}
      </main>

      {/* Modal: Cámara + PIN / Confirmación */}
      {selectedOperator && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-prussian/70 backdrop-blur-[2px] p-4"
          onClick={closeModal}
        >
          <div
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-white border border-border rounded-3xl shadow-2xl overflow-hidden"
          >
            {modalStep !== "success" ? (
              <div className="p-6 sm:p-8 flex flex-col gap-5">
                {/* Header del modal */}
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold text-prussian uppercase tracking-wide">
                      {selectedOperator.firstName} {selectedOperator.lastName}
                    </h2>
                    {selectedOperator.branch !== tabletBranch && (
                      <p className="text-xs text-slate-500 mt-0.5">
                        Origen: {selectedOperator.branch} · Fichando en{" "}
                        {tabletBranch}
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={closeModal}
                    aria-label="Cerrar"
                    className="p-2 rounded-xl text-slate-400 hover:text-prussian hover:bg-slate-100 transition cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Visor simulado de cámara */}
                <div className="relative aspect-4/3 w-full rounded-2xl bg-prussian border border-prussian-light flex flex-col items-center justify-center overflow-hidden">
                  <div className="w-40 h-48 rounded-[50%] border-2 border-dashed border-white/40 flex items-center justify-center">
                    <Camera className="w-10 h-10 text-white/60" />
                  </div>

                  <p className="absolute bottom-3 text-xs font-medium text-white/80 bg-black/30 px-3 py-1 rounded-full">
                    {modalStep === "scanning"
                      ? "Escaneando foto..."
                      : "Cámara lista · Mirá al frente"}
                  </p>

                  {modalStep === "scanning" && (
                    <div className="absolute inset-0 bg-prussian/60 flex items-center justify-center">
                      <div className="w-10 h-10 rounded-full border-3 border-white/25 border-t-white animate-spin" />
                    </div>
                  )}
                </div>

                {/* Input de PIN numérico de 4 dígitos */}
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="operator-pin"
                    className="text-xs font-semibold text-slate-600 text-center uppercase tracking-wider"
                  >
                    Ingresá tu PIN de 4 dígitos
                  </label>
                  <input
                    id="operator-pin"
                    type="password"
                    inputMode="numeric"
                    maxLength={4}
                    autoFocus
                    disabled={modalStep === "scanning"}
                    value={pin}
                    onChange={(e) => handlePinChange(e.target.value)}
                    placeholder="••••"
                    className="w-full text-center text-3xl font-bold tracking-[0.75em] pl-[0.75em] py-3.5 rounded-xl bg-canvas border-2 border-border text-prussian placeholder-slate-300 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 disabled:opacity-60"
                  />
                </div>
              </div>
            ) : (
              /* Pantalla de éxito: Registrado */
              <div className="p-8 sm:p-12 flex flex-col items-center text-center gap-4">
                <p className="text-2xl font-bold text-prussian">
                  {selectedOperator.firstName} {selectedOperator.lastName}
                </p>

                <div className="w-20 h-20 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center my-2">
                  <CheckCircle2 className="w-12 h-12 text-emerald-600" />
                </div>

                <h3 className="text-3xl font-bold text-prussian tracking-tight">
                  Registrado
                </h3>

                <div className="mt-1 text-slate-600 flex flex-col gap-0.5">
                  <span className="text-base font-medium">
                    {capitalizedDate}
                  </span>
                  <span className="text-2xl font-bold text-prussian tabular-nums">
                    {formattedTime}
                  </span>
                </div>

                <div className="mt-1 px-3.5 py-2 rounded-xl bg-accent-soft border border-border text-xs text-prussian">
                  Registrado en{" "}
                  <span className="font-semibold">{tabletBranch}</span>
                  {selectedOperator.branch !== tabletBranch && (
                    <span className="text-slate-500">
                      {" "}
                      · (origen: {selectedOperator.branch})
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={closeModal}
                  className="mt-3 px-6 py-2.5 rounded-xl bg-prussian hover:bg-prussian-light text-white text-sm font-medium transition cursor-pointer"
                >
                  Listo
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default OperatorMainPage;
