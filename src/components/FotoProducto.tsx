import type { Plant } from "../types/plant.ts";

// Primera foto del producto; si aún no tiene (macetas, sustratos, parantes),
// un recuadro neutro con la hoja de la marca.
export default function FotoProducto({ p, className = "" }: { p: Plant; className?: string }) {
  if (p.images[0]) return <img src={p.images[0]} alt="" loading="lazy" className={`object-cover ${className}`} />;
  return (
    <span className={`grid place-items-center bg-estudio ${className}`} aria-hidden="true">
      <svg viewBox="0 0 24 24" className="h-1/3 w-1/3 max-h-12 max-w-12 text-helecho/25" fill="currentColor">
        <path d="M6 3c3 2 4.5 5.5 4.5 9.5 0 2.6-.6 5-1.7 7.5C6 17.2 4 13.6 4 10c0-2.7.7-5 2-7Zm12 0c1.3 2 2 4.3 2 7 0 3.6-2 7.2-4.8 10-1.1-2.5-1.7-4.9-1.7-7.5C13.5 8.5 15 5 18 3Z" />
      </svg>
    </span>
  );
}
