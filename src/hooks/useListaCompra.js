import { useState, useMemo, useEffect } from "react";

/**
 * Hook personalizado que encapsula toda la lógica
 * de la lista de la compra. Separa la lógica de la vista.
 */
export function useListaCompra(iniciales = []) {
  const [productos, setProductos] = useState(iniciales);
  const [mensaje, setMensaje] = useState(null);
  const [filtro, setFiltro] = useState("todos"); // todos | pendientes | comprados

  // Auto-ocultar mensajes tras 2.5s
  useEffect(() => {
    if (!mensaje) return;
    const t = setTimeout(() => setMensaje(null), 2500);
    return () => clearTimeout(t);
  }, [mensaje]);

  const mostrarMensaje = (texto, tipo = "info") => {
    setMensaje({ texto, tipo });
  };

  /**
   * Añade un producto validando:
   *  - que no esté vacío
   *  - que no esté repetido (sin distinguir mayúsculas)
   */
  const añadirProducto = (nombreRaw) => {
    const nombre = (nombreRaw || "").trim();
    if (!nombre) {
      mostrarMensaje("No puedes añadir un producto vacío", "error");
      return false;
    }
    const yaExiste = productos.some(
      (p) => p.nombre.toLowerCase() === nombre.toLowerCase()
    );
    if (yaExiste) {
      mostrarMensaje(`"${nombre}" ya está en la lista`, "error");
      return false;
    }
    const nuevo = { id: Date.now(), nombre, comprado: false };
    setProductos((prev) => [nuevo, ...prev]);
    mostrarMensaje(`"${nombre}" añadido`, "exito");
    return true;
  };

  const eliminarProducto = (id) => {
    const producto = productos.find((p) => p.id === id);
    setProductos((prev) => prev.filter((p) => p.id !== id));
    if (producto) mostrarMensaje(`"${producto.nombre}" eliminado`, "info");
  };

  const toggleComprado = (id) => {
    setProductos((prev) =>
      prev.map((p) => (p.id === id ? { ...p, comprado: !p.comprado } : p))
    );
  };

  const vaciarLista = () => {
    if (productos.length === 0) return;
    if (window.confirm("¿Seguro que quieres vaciar toda la lista?")) {
      setProductos([]);
      mostrarMensaje("Lista vaciada", "info");
    }
  };

  // Estadísticas (memoizadas)
  const stats = useMemo(() => {
    const total = productos.length;
    const comprados = productos.filter((p) => p.comprado).length;
    const pendientes = total - comprados;
    const progreso = total > 0 ? Math.round((comprados / total) * 100) : 0;
    return { total, comprados, pendientes, progreso };
  }, [productos]);

  // Productos filtrados según el filtro activo
  const productosFiltrados = useMemo(() => {
    if (filtro === "pendientes") return productos.filter((p) => !p.comprado);
    if (filtro === "comprados") return productos.filter((p) => p.comprado);
    return productos;
  }, [productos, filtro]);

  return {
    productos,
    productosFiltrados,
    stats,
    mensaje,
    filtro,
    setFiltro,
    añadirProducto,
    eliminarProducto,
    toggleComprado,
    vaciarLista,
  };
}
