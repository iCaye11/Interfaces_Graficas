import { useState } from "react";
import { Plus, X } from "lucide-react";

export default function FormularioAñadir({ onAñadir }) {
  const [valor, setValor] = useState("");

  const enviar = () => {
    const exito = onAñadir(valor);
    if (exito) setValor("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") enviar();
  };

  return (
    <div className="flex gap-2">
      <div className="flex-1 relative">
        <input
          type="text"
          value={valor}
          onChange={(e) => setValor(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Añadir un producto…"
          maxLength={50}
          className="w-full px-5 py-4 rounded-xl bg-white border border-bosque/15 focus:border-coral focus:outline-none focus:ring-2 focus:ring-coral/20 text-bosque placeholder:text-bosque/40 transition-all text-lg font-serif"
        />
        {valor && (
          <button
            onClick={() => setValor("")}
            aria-label="Limpiar"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-bosque/40 hover:text-bosque transition-colors"
          >
            <X size={18} />
          </button>
        )}
      </div>
      <button
        onClick={enviar}
        className="px-5 py-4 rounded-xl bg-bosque text-crema hover:bg-bosqueClaro active:scale-95 transition-all flex items-center gap-2 font-sans text-sm font-medium tracking-wide shadow-lg shadow-bosque/20"
      >
        <Plus size={18} />
        <span className="hidden sm:inline">Añadir</span>
      </button>
    </div>
  );
}
