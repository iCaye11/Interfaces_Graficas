import { useListaCompra } from "./hooks/useListaCompra.js";
import Cabecera from "./components/Cabecera.jsx";
import FormularioAnadir from "./components/FormularioAnadir.jsx";
import MensajeFeedback from "./components/MensajeFeedback.jsx";
import BarraEstadisticas from "./components/BarraEstadisticas.jsx";
import FiltrosLista from "./components/FiltrosLista.jsx";
import ListaProductos from "./components/ListaProductos.jsx";

const PRODUCTOS_INICIALES = [
  { id: 1, nombre: "Tomates", comprado: false },
  { id: 2, nombre: "Pan integral", comprado: true },
  { id: 3, nombre: "Aceite de oliva", comprado: false },
];

export default function App() {
  const {
    productosFiltrados,
    stats,
    mensaje,
    filtro,
    setFiltro,
    añadirProducto,
    eliminarProducto,
    toggleComprado,
    vaciarLista,
  } = useListaCompra(PRODUCTOS_INICIALES);

  return (
    <div className="min-h-screen w-full bg-crema font-sans text-bosque">
      <div className="max-w-2xl mx-auto px-6 py-12">
        <Cabecera />

        <main className="bg-cremaClaro rounded-2xl border border-bosque/10 shadow-[0_20px_60px_-20px_rgba(45,58,46,0.15)] overflow-hidden">
          <section className="p-6 border-b border-bosque/10">
            <FormularioAnadir onAñadir={añadirProducto} />
            <MensajeFeedback mensaje={mensaje} />
          </section>

          <BarraEstadisticas stats={stats} onVaciar={vaciarLista} />

          {stats.total > 0 && (
            <FiltrosLista filtro={filtro} onCambiar={setFiltro} stats={stats} />
          )}

          <ListaProductos
            productos={productosFiltrados}
            filtro={filtro}
            total={stats.total}
            onToggle={toggleComprado}
            onEliminar={eliminarProducto}
          />
        </main>

        <footer className="mt-8 text-center font-sans text-xs text-texto/70 tracking-wide">
          Cayetano González Arroyo · DAM 2 · Proyecto de interfaces gráficas
        </footer>
      </div>
    </div>
  );
}
