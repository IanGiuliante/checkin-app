import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff, ShieldCheck } from "lucide-react";
import Button from "../../shared/components/Button";

interface SuperAdminFormData {
  email: string;
  password: string;
}

function SuperAdminLoginPage() {
  const [errorMessage, setErrorMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SuperAdminFormData>({
    defaultValues: { email: "", password: "" },
  });

  const navigate = useNavigate();

  const onValid = async (formData: SuperAdminFormData) => {
    setErrorMessage("");
    setIsSubmitting(true);

    try {
      // TODO: reemplazar por POST /api/super-admin/auth/login
      const email = formData.email.trim().toLowerCase();
      if (email === "super@laboro.com" && formData.password === "123456") {
        navigate("/super-admin");
        return;
      }

      setErrorMessage("Credenciales inválidas");
    } catch {
      setErrorMessage("Error al conectar con el servidor");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-prussian px-4">
      <div className="w-full max-w-sm bg-prussian-light border border-white/10 rounded-2xl p-6 sm:p-8 shadow-2xl">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-white">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div className="leading-tight">
            <h1 className="text-base font-bold text-white tracking-wide">
              Acceso restringido
            </h1>
            <p className="text-xs text-slate-400">Consola interna</p>
          </div>
        </div>

        <form onSubmit={handleSubmit(onValid)} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <label htmlFor="sa-email" className="text-xs text-slate-300">
              Correo
            </label>
            <input
              id="sa-email"
              type="email"
              autoComplete="username"
              className="w-full rounded-lg px-3.5 py-2.5 text-sm bg-prussian border border-white/15 text-white placeholder-slate-500 focus:outline-none focus:border-white/40"
              {...register("email", { required: "Obligatorio" })}
            />
            {errors.email && (
              <p className="text-xs text-red-400">{errors.email.message}</p>
            )}
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="sa-password" className="text-xs text-slate-300">
              Contraseña
            </label>
            <div className="relative">
              <input
                id="sa-password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                className="w-full rounded-lg pl-3.5 pr-10 py-2.5 text-sm bg-prussian border border-white/15 text-white placeholder-slate-500 focus:outline-none focus:border-white/40"
                {...register("password", { required: "Obligatorio" })}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 hover:text-white cursor-pointer"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
            {errors.password && (
              <p className="text-xs text-red-400">{errors.password.message}</p>
            )}
          </div>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full mt-1 bg-white text-prussian hover:bg-slate-200"
          >
            {isSubmitting ? "Verificando..." : "Entrar"}
          </Button>

          {errorMessage && (
            <p className="text-xs text-red-400 text-center">{errorMessage}</p>
          )}
          <div className="mt-2 p-3 rounded-lg bg-prussian border border-white/10 text-xs text-slate-300 flex flex-col gap-1">
            <p className="font-semibold text-white">Credenciales de prueba:</p>
            <p>
              <span className="font-medium text-slate-200">Super Admin:</span>{" "}
              <code>super@laboro.com</code> · Clave: <code>123456</code>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}

export default SuperAdminLoginPage;
