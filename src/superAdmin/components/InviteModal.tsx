import { useState, type FormEvent } from "react";
import Modal from "../../shared/components/Modal";
import Button from "../../shared/components/Button";

interface InviteModalProps {
  isOpen: boolean;
  onClose: () => void;
}

function InviteModal({ isOpen, onClose }: InviteModalProps) {
  const [businessName, setBusinessName] = useState("");
  const [email, setEmail] = useState("");
  const [plan, setPlan] = useState("Pro");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // TODO: conectar con el endpoint real de invitaciones
    console.log({ businessName, email, plan });
    setBusinessName("");
    setEmail("");
    setPlan("Pro");
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Crear Invitación">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-medium text-slate-700">
            Nombre del negocio
          </label>
          <input
            type="text"
            required
            placeholder="Ej: Distribuidora Norte"
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
            className="w-full border border-border rounded-lg px-3.5 py-2.5 text-sm text-prussian focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-medium text-slate-700">
            Email del administrador
          </label>
          <input
            type="email"
            required
            placeholder="admin@empresa.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-border rounded-lg px-3.5 py-2.5 text-sm text-prussian focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-medium text-slate-700">Plan</label>
          <select
            value={plan}
            onChange={(e) => setPlan(e.target.value)}
            className="w-full border border-border rounded-lg px-3.5 py-2.5 text-sm bg-white text-prussian focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent"
          >
            <option value="Inicial">Inicial</option>
            <option value="Pro">Pro</option>
            <option value="Enterprise">Enterprise</option>
          </select>
        </div>

        <div className="flex justify-end gap-2 mt-2">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancelar
          </Button>
          <Button
            type="submit"
            className="bg-accent hover:bg-accent-hover text-white"
          >
            Generar enlace
          </Button>
        </div>
      </form>
    </Modal>
  );
}

export default InviteModal;
