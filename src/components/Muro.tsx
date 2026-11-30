import { catalogo } from "../lib/catalogo.ts";
import type { Plant } from "../types/plant.ts";

// Todas las plantas con foto, en dos filas que avanzan en sentidos opuestos.
// Al pasar el mouse (o enfocar con teclado) se detienen; al tocar una se abre su ficha.
export default function Muro({ onVerPlanta }: { onVerPlanta: (p: Plant) => void }) {
  const mitad = Math.ceil(catalogo.length / 2);
  const filas = [catalogo.slice(0, mitad), catalogo.slice(mitad)];

  return (
    <section aria-labelledby="muro-titulo" className="overflow-hidden bg-papel py-20 lg:py-28">
      <div className="mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-6 px-5 sm:px-8">
        <h2
          id="muro-titulo"
          className="max-w-3xl text-4xl font-bold leading-[0.95] tracking-[-0.03em] sm:text-5xl lg:text-6xl"
          style={{ fontStretch: "85%" }}
        >
          {catalogo.length} plantas, todas fotografiadas en nuestro vivero.
        </h2>
        <a
          href="#plantas"
          className="font-semibold underline decoration-sol decoration-2 underline-offset-4 hover:text-musgo"
        >
          Ver el catálogo con precios
        </a>
      </div>

      <div className="muro mt-12 space-y-4">
        {filas.map((fila, f) => (
          <div key={f} className="flex w-max">
            <ul
              className={`muro-fila flex gap-4 pr-4 ${f === 1 ? "reversa" : ""}`}
              style={{ ["--t" as string]: `${fila.length * 3.2}s` }}
            >
              {[...fila, ...fila].map((p, i) => {
                const copia = i >= fila.length;
                return (
                  <li key={`${p.slug}-${i}`} aria-hidden={copia || undefined}>
                    <button
                      type="button"
                      tabIndex={copia ? -1 : 0}
                      onClick={() => onVerPlanta(p)}
                      className="group block w-36 text-left sm:w-48 lg:w-56"
                    >
                      <span className="block overflow-hidden rounded-2xl bg-estudio">
                        <img
                          src={p.images[0]}
                          alt={copia ? "" : p.name}
                          loading="lazy"
                          className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </span>
                      <span className="mt-2 block truncate text-[15px] font-medium">{p.name}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
