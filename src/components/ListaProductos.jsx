import ItemProducto from "./ItemProducto.jsx";
import EstadoVacio from "./EstadoVacio.jsx";

export default function ListaProductos({
  productos,
  filtro,
  total,
  onToggle,
  onEliminar,
}) {
  if (productos.length === 0) {
    return (
      <div className="min-h-[200px]">
        <EstadoVacio filtro={filtro} total={total} />
      </div>
    );
  }

  return (
    <ul className="min-h-[200px] divide-y divide-bosque/10">
      {productos.map((p, idx) => (
        <ItemProducto
          key={p.id}
          producto={p}
          index={idx}
          onToggle={onToggle}
          onEliminar={onEliminar}
        />
      ))}
    </ul>
  );
}
