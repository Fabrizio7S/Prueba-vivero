import { useEffect } from "react";
import { catalogo } from "../lib/catalogo.ts";
import { rutaPlanta } from "../lib/ruta.ts";

// /creditos — autores y licencias de las fotos que no son del vivero.
// Las licencias Creative Commons piden nombrar al autor y enlazar la licencia.
export default function Creditos() {
  useEffect(() => {
    document.title = "Créditos de fotos | Vivero Nativa";
  }, []);
  const conCredito = catalogo.filter((p) => p.credito);

  return (
    <section className="mx-auto max-w-4xl px-5 pb-24 pt-28 sm:px-8">
      <a href="/" className="font-medium hover:text-musgo">
        ← Volver al inicio
      </a>
      <h1 className="mt-6 text-5xl font-bold tracking-[-0.03em]" style={{ fontStretch: "85%" }}>
        Créditos de fotos
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-helecho/75">
        Las fotos y videos de las plantas fotografiadas en el vivero son de Vivero Nativa. Las plantas marcadas como
        &ldquo;Foto referencial&rdquo; usan fotos de Wikimedia Commons, publicadas por sus autores con licencias libres.
        Gracias a cada uno de ellos.
      </p>

      <ul className="mt-10 divide-y divide-helecho/10 border-y border-helecho/10">
        {conCredito.map((p) => (
          <li key={p.slug} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-3">
            <a href={rutaPlanta(p.slug)} className="font-medium hover:text-musgo">
              {p.name}
            </a>
            <span className="text-sm text-helecho/70">
              <a href={p.credito!.fuente} target="_blank" rel="noopener" className="underline underline-offset-2">
                {p.credito!.autor || "Autor en Wikimedia Commons"}
              </a>
              , {p.credito!.licencia}
            </span>
          </li>
        ))}
        <li className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-3">
          <span className="font-medium">Categoría Parantes (Más en el vivero)</span>
          <span className="text-sm text-helecho/70">
            <a
              href="https://commons.wikimedia.org/wiki/File:Monstera_growing_into_coir_pole.jpg"
              target="_blank"
              rel="noopener"
              className="underline underline-offset-2"
            >
              Secretlondon
            </a>
            , CC BY-SA 4.0
          </span>
        </li>
      </ul>
    </section>
  );
}
