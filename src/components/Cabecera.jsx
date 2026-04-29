import { Leaf } from "lucide-react";

export default function Cabecera() {
  return (
    <header className="mb-10 text-center">
      <div className="inline-flex items-center gap-2 mb-4 px-4 py-1.5 rounded-full bg-bosque text-crema text-xs tracking-[0.2em] uppercase font-sans">
        <Leaf size={12} />
        <span>DAM 2 · 2026</span>
      </div>
      <h1 className="font-serif text-6xl md:text-7xl font-bold tracking-tight leading-none mb-3 text-bosque">
        LaLista
        <span className="italic text-coral font-light"> de la compra</span>
      </h1>
      <p className="text-texto text-sm tracking-wide font-sans">
        La organización es la clave para comprar sin perder el tiempo
      </p>
    </header>
  );
}
