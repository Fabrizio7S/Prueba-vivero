import { useMemo, useState } from "react";
import { bestSellers, catalogo, categories } from "../lib/catalogo.ts";
import { formatPriceLabel, normalize } from "../lib/formato.ts";
import { PlusIcon, SearchIcon } from "./icons.tsx";
import { useCart } from "../lib/carrito.tsx";
import { rutaPlanta } from "../lib/ruta.ts";

const INICIAL = 12;
const masVendidas = new Set(bestSellers.map((p) => p.slug));

export default function Catalogo() {
  const { add } = useCart();
  const [categoria, setCategoria] = useState("Todas");
  const [busqueda, setBusqueda] = useState("");
  const [todas, setTodas] = useState(false);

  const filtradas = useMemo(() => {
    const q = normalize(busqueda.trim());
    // Las más vendidas primero; el resto en el orden del catálogo.
    const orden = [...bestSellers, ...catalogo.filter((p) => !masVendidas.has(p.slug))];
    return orden.filter(
      (p) =>
        (categoria === "Todas" || p.category === categoria) &&
        (!q || normalize(`${p.name} ${p.scientificName ?? ""}`).includes(q)),
    );
  }, [categoria, busqueda]);

  // Con foto: tarjetas. Sin foto (macetas, sustratos, parantes): lista de precios.
  const conFoto = filtradas.filter((p) => p.images.length > 0);
  const sinFoto = filtradas.filter((p) => p.images.length === 0);
  const visibles = todas || busqueda ? conFoto : conFoto.slice(0, INICIAL);
  const verTodas = !todas && !busqueda && conFoto.length > INICIAL;

  return (
    <section id="plantas" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <h2 className="text-5xl font-bold leading-[0.95] tracking-[-0.03em] sm:text-6xl" style={{ fontStretch: "85%" }}>
            Catálogo
          </h2>
          <p className="mt-3 max-w-lg text-lg text-helecho/75">
            {catalogo.length} productos con precio, por categoría. Primero van las plantas que fotografiamos en el
            vivero. Toca uno para ver tamaños, cuidados y agregarlo al carrito.
          </p>
        </div>
        <label className="relative w-full sm:w-72">
          <span className="sr-only">Buscar planta</span>
          <SearchIcon className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-helecho/50" />
          <input
            type="search"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            placeholder="Buscar: anturio, maceta, humus…"
            className="w-full rounded-full bg-estudio py-3 pl-11 pr-4 text-base placeholder:text-helecho/45 focus:bg-white focus:outline-none focus-visible:outline-2"
          />
        </label>
      </div>

      <div className="carril -mx-5 mt-8 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0" role="group" aria-label="Filtrar por categoría">
        {["Todas", ...categories].map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={categoria === c}
            onClick={() => {
              setCategoria(c);
              setTodas(false);
            }}
            className={`shrink-0 rounded-full px-4 py-2 text-[15px] font-medium ${
              categoria === c ? "bg-helecho text-papel" : "bg-estudio hover:bg-[#dcd8d0]"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {filtradas.length === 0 ? (
        <p className="mt-12 text-lg">
          No encontramos “{busqueda}”. Prueba con otro nombre o escríbenos: puede que la tengamos en el vivero.
        </p>
      ) : (
        <ul key={categoria} className="mt-10 grid empty:hidden grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
          {visibles.map((p, i) => (
            <li key={p.slug} className="tarjeta-entra relative" style={{ ["--i" as string]: Math.min(i, 11) }}>
              <a href={rutaPlanta(p.slug)} className="group block rounded-2xl">
                <span className="relative block overflow-hidden rounded-2xl bg-estudio">
                  <img
                    src={p.images[0]}
                    alt={p.name}
                    loading="lazy"
                    className="aspect-square w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  {p.images[1] && (
                    <img
                      src={p.images[1]}
                      alt=""
                      loading="lazy"
                      className="absolute inset-0 aspect-square w-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100 [@media(hover:none)]:hidden"
                    />
                  )}
                  {(p.referencial || p.esProducto) && (
                    <span className="absolute bottom-2.5 left-2.5 z-10 rounded-full bg-black/45 px-2 py-0.5 text-[11px] font-medium text-white backdrop-blur">
                      {p.esProducto ? "Foto de la categoría" : "Foto referencial"}
                    </span>
                  )}
                  {masVendidas.has(p.slug) && (
                    <span className="absolute left-3 top-3 z-10 rounded-full bg-sol px-2.5 py-1 text-xs font-semibold">
                      Más vendida
                    </span>
                  )}
                </span>
                <span className="mt-3 block pr-2 text-lg font-semibold leading-tight">{p.name}</span>
                <span className="mt-0.5 block whitespace-nowrap text-helecho/70">
                  {formatPriceLabel(p.prices)}
                  {p.sizes.length > 1 && <span className="text-sm"> · {p.sizes.length} tamaños</span>}
                </span>
              </a>
              {/* Agregar rápido: solo si tiene un único precio; con tamaños, se elige en su página */}
              {p.sizes.length <= 1 && p.prices.length > 0 && (
                <div className="pointer-events-none absolute inset-x-0 top-0 aspect-square">
                  <button
                    type="button"
                    onClick={() => add(p)}
                    aria-label={`Agregar ${p.name} al carrito`}
                    className="pointer-events-auto absolute bottom-2.5 right-2.5 grid h-11 w-11 place-items-center rounded-full bg-papel/90 shadow-[0_6px_16px_-6px_rgb(29_58_42/0.45)] backdrop-blur transition hover:bg-helecho hover:text-papel active:scale-90"
                  >
                    <PlusIcon className="h-5 w-5" />
                  </button>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}

      {verTodas && (
        <div className="mt-12 text-center">
          <button
            type="button"
            onClick={() => setTodas(true)}
            className="rounded-full px-7 py-3.5 font-semibold ring-1 ring-helecho/25 hover:bg-helecho hover:text-papel"
          >
            Ver los {conFoto.length} productos con foto
          </button>
        </div>
      )}

      {sinFoto.length > 0 && (categoria !== "Todas" || busqueda || todas || !verTodas) && (
        <div className={conFoto.length ? "mt-16" : "mt-10"}>
          {conFoto.length > 0 && <h3 className="mb-2 text-2xl font-bold">Sin foto por ahora</h3>}
          <ul key={categoria} className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {sinFoto.map((p, i) => (
              <li
                key={p.slug}
                className="tarjeta-entra flex items-center justify-between gap-3 border-b border-helecho/10 py-3"
                style={{ ["--i" as string]: Math.min(i, 11) }}
              >
                <a href={rutaPlanta(p.slug)} className="min-w-0 flex-1 hover:text-musgo">
                  <span className="block font-medium leading-tight">{p.name}</span>
                  <span className="block text-sm text-helecho/60">
                    {categoria === "Todas" ? `${p.category} · ` : ""}
                    {formatPriceLabel(p.prices)}
                    {p.sizes.length > 1 ? ` · ${p.sizes.length} tamaños` : ""}
                  </span>
                </a>
                {p.sizes.length <= 1 && p.prices.length > 0 ? (
                  <button
                    type="button"
                    onClick={() => add(p)}
                    aria-label={`Agregar ${p.name} al carrito`}
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-estudio transition hover:bg-helecho hover:text-papel active:scale-90"
                  >
                    <PlusIcon className="h-5 w-5" />
                  </button>
                ) : (
                  <a href={rutaPlanta(p.slug)} className="shrink-0 text-sm font-semibold underline underline-offset-4">
                    Elegir
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
