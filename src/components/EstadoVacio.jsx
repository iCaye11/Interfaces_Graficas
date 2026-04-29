import { Sparkles } from "lucide-react";

export default function EstadoVacio({ filtro, total }) {
  const mensaje =
    total === 0
      ? "Tu lista está vacía. ¡Añade tus productos!"
      : filtro === "pendientes"
      ? "No tienes productos pendientes"
      : "Aún no has comprado nada";

  return (
    <div className="py-16 text-center">
      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-bosque/5 mb-4">
        <Sparkles size={24} className="text-coral" />
      </div>
      <p className="text-texto font-sans text-sm">{mensaje}</p>
    </div>
  );
}
