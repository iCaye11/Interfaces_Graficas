export default function MensajeFeedback({ mensaje }) {
  if (!mensaje) return null;

  const estilos = {
    error: "bg-[#f4a896]/30 text-coralOscuro border border-coralOscuro/20",
    exito: "bg-salvia/40 text-hoja border border-hoja/20",
    info: "bg-bosque/5 text-bosque/70 border border-bosque/10",
  };

  return (
    <div
      className={`mt-3 px-4 py-2 rounded-lg text-sm font-sans anim-fade ${estilos[mensaje.tipo] || estilos.info}`}
    >
      {mensaje.texto}
    </div>
  );
}
