import { Check, Trash2 } from "lucide-react";

export default function ItemProducto({ producto, onToggle, onEliminar, index = 0 }) {
  return (
    <li
      className="group px-6 py-4 flex items-center gap-4 hover:bg-crema/50 transition-colors anim-slide"
      style={{ animationDelay: `${index * 30}ms` }}
    >
      <button
        onClick={() => onToggle(producto.id)}
        aria-label={producto.comprado ? "Desmarcar" : "Marcar como comprado"}
        className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
          producto.comprado
            ? "bg-hoja border-hoja"
            : "border-bosque/30 hover:border-hoja"
        }`}
      >
        {producto.comprado && <Check size={14} className="text-white" strokeWidth={3} />}
      </button>

      <span
        className={`flex-1 text-lg font-serif transition-all ${
          producto.comprado
            ? "line-through text-texto/60 italic"
            : "text-bosque"
        }`}
      >
        {producto.nombre}
      </span>

      <button
        onClick={() => onEliminar(producto.id)}
        aria-label="Eliminar producto"
        className="opacity-0 group-hover:opacity-100 text-coralOscuro hover:bg-coralOscuro/10 p-2 rounded-lg transition-all"
      >
        <Trash2 size={16} />
      </button>
    </li>
  );
}
