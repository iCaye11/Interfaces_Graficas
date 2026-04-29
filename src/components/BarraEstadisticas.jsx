import { ShoppingBasket, Trash2 } from "lucide-react";

export default function BarraEstadisticas({ stats, onVaciar }) {
  return (
    <div className="px-6 py-4 border-b border-bosque/10 flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <ShoppingBasket size={18} className="text-coral" />
          <span className="font-sans text-sm">
            <span className="font-bold text-lg text-bosque">{stats.total}</span>
            <span className="text-texto ml-1">
              {stats.total === 1 ? "producto" : "productos"}
            </span>
          </span>
        </div>
        {stats.total > 0 && (
          <div className="flex items-center gap-2 text-xs font-sans text-texto">
            <div className="w-24 h-2 bg-bosque/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-hoja transition-all duration-500 rounded-full"
                style={{ width: `${stats.progreso}%` }}
              />
            </div>
            <span>{stats.progreso}%</span>
          </div>
        )}
      </div>

      {stats.total > 0 && (
        <button
          onClick={onVaciar}
          className="text-xs font-sans text-coralOscuro hover:text-[#7a3a2c] hover:underline transition-colors flex items-center gap-1"
        >
          <Trash2 size={12} />
          Vaciar lista
        </button>
      )}
    </div>
  );
}
