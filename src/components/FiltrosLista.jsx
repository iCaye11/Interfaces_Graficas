export default function FiltrosLista({ filtro, onCambiar, stats }) {
  const opciones = [
    { k: "todos", label: `Todos · ${stats.total}` },
    { k: "pendientes", label: `Pendientes · ${stats.pendientes}` },
    { k: "comprados", label: `Comprados · ${stats.comprados}` },
  ];

  return (
    <div className="px-6 py-3 border-b border-bosque/10 flex gap-2 font-sans text-xs">
      {opciones.map(({ k, label }) => (
        <button
          key={k}
          onClick={() => onCambiar(k)}
          className={`px-3 py-1.5 rounded-full transition-all ${
            filtro === k
              ? "bg-bosque text-crema"
              : "bg-transparent text-texto hover:bg-bosque/5"
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
