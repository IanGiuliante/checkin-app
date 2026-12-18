import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff, Lock, Mail } from "lucide-react";
import Button from "../../shared/components/Button";

interface LoginFormData {
  email: string;
  password: string;
}

// Simulación temporal de cuentas de empresa y sucursales
const MOCK_ACCOUNTS: Record<
  string,
  { role: "admin" | "branch"; branch?: string }
> = {
  "admin@distribuidoranorte.com": { role: "admin" },
  "sucursalnorte@distribuidoranorte.com": {
    role: "branch",
    branch: "Sucursal Norte",
  },
  "sucursalsur@distribuidoranorte.com": {
    role: "branch",
    branch: "Sucursal Sur",
  },
};

function LoginPage() {
  const [errorMessage, setErrorMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    defaultValues: { email: "", password: "" },
  });

  const navigate = useNavigate();

  const onValid = async (formData: LoginFormData) => {
    setErrorMessage("");
    setIsSubmitting(true);

    try {
      // TODO: reemplazar por POST /api/auth/login
      const email = formData.email.trim().toLowerCase();
      const account = MOCK_ACCOUNTS[email];

      if (!account || formData.password.length < 6) {
        setErrorMessage("Correo o contraseña incorrectos");
        return;
      }

      if (account.role === "admin") {
        navigate("/admin");
        return;
      }

      // Cuenta de sucursal (tablet): pasamos su sucursal activa
      localStorage.setItem("laboro_branch", account.branch ?? "");
      navigate("/operario");
    } catch {
      setErrorMessage("Error al conectar con el servidor");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-prussian px-4 py-8 sm:p-6">
      <div className="flex flex-col items-center mb-8">
        <div className="w-12 h-12 bg-white/10 border border-white/15 rounded-2xl mb-3" />
        <h1 className="text-3xl font-bold tracking-wide text-white">LABORO</h1>
        <p className="text-xs text-slate-400 mt-1">
          Acceso para empresas y sucursales
        </p>
      </div>

      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl border border-border p-6 sm:p-8">
        <div className="mb-6">
          <h2 className="text-xl font-bold text-prussian">Iniciar sesión</h2>
          <p className="text-xs text-slate-500 mt-1">
            Ingresá con tu cuenta de administrador o de sucursal (tablet)
          </p>
        </div>

        <form onSubmit={handleSubmit(onValid)} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="email"
              className="text-xs font-semibold text-prussian"
            >
              Correo Electrónico
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="email"
                type="email"
                placeholder="admin@distribuidoranorte.com"
                autoComplete="email"
                className={`w-full border rounded-lg pl-10 pr-3.5 py-2.5 text-sm bg-white text-prussian placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent ${
                  errors.email ? "border-red-400" : "border-border"
                }`}
                {...register("email", {
                  required: "El correo electrónico es obligatorio",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Ingresá un correo válido",
                  },
                })}
              />
            </div>
            {errors.email && (
              <p className="text-xs text-red-500">{errors.email.message}</p>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="password"
              className="text-xs font-semibold text-prussian"
            >
              Contraseña
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                autoComplete="current-password"
                className={`w-full border rounded-lg pl-10 pr-10 py-2.5 text-sm bg-white text-prussian placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent ${
                  errors.password ? "border-red-400" : "border-border"
                }`}
                {...register("password", {
                  required: "La contraseña es obligatoria",
                  minLength: {
                    value: 6,
                    message: "Debe tener al menos 6 caracteres",
                  },
                })}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={
                  showPassword ? "Ocultar contraseña" : "Mostrar contraseña"
                }
                className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 hover:text-prussian cursor-pointer"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
            {errors.password && (
              <p className="text-xs text-red-500">{errors.password.message}</p>
            )}
          </div>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full mt-1 bg-accent hover:bg-accent-hover text-white"
          >
            {isSubmitting ? "Ingresando..." : "Ingresar"}
          </Button>

          {errorMessage && (
            <div className="p-2.5 bg-red-50 border border-red-200 rounded-lg text-xs text-red-600 text-center">
              {errorMessage}
            </div>
          )}
          <div className="mt-2 p-3 rounded-lg bg-accent-soft border border-border text-xs text-prussian flex flex-col gap-1.5">
            <p className="font-semibold text-prussian">
              Credenciales de prueba:
            </p>
            <p>
              <span className="font-medium">Admin:</span>{" "}
              <code>admin@distribuidoranorte.com</code> · Clave:{" "}
              <code>123456</code>
            </p>
            <p>
              <span className="font-medium">Operario (Norte):</span>{" "}
              <code>sucursalnorte@distribuidoranorte.com</code> · Clave:{" "}
              <code>123456</code>
            </p>
            <p>
              <span className="font-medium">Operario (Sur):</span>{" "}
              <code>sucursalsur@distribuidoranorte.com</code> · Clave:{" "}
              <code>123456</code>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}

export default LoginPage;
