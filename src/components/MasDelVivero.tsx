import { useMemo, useState } from "react";
import { inventario } from "../data/inventario.ts";
import { whatsappUrl } from "../config/vivero.ts";
import { formatPrice, normalize } from "../lib/formato.ts";

// Todo lo demás que vende el vivero (sale del Excel): flores, frutales, macetas,
// sustratos… Cada categoría tiene su foto en public/categorias/<categoria>.webp.
// Fotos propias del vivero, salvo frutales, aromáticas y parantes (Wikimedia
// Commons, CC BY-SA 4.0; créditos en el pie de página). Para cambiarlas,
// reemplaza el archivo con el mismo nombre.
const ORDEN = ["Flores y exterior", "Frutales", "Aromáticas", "Macetas", "Sustratos y abonos", "Líquidos", "Parantes", "Otros"];

const archivo = (cat: string) => `/categorias/${normalize(cat).replace(/\s+/g, "-")}.webp`;

const precio = (precios: number[]) =>
  precios.length === 0
    ? "Consultar"
    : precios.length === 1
      ? formatPrice(precios[0])
      : `${formatPrice(precios[0])} a ${formatPrice(precios[precios.length - 1])}`;

const LIMITE = 12;

export default function MasDelVivero() {
  const grupos = useMemo(
    () =>
      ORDEN.map((cat) => ({
        cat,
        items: inventario
          .filter((i) => i.categoria === cat)
          .sort((a, b) => a.nombre.localeCompare(b.nombre, "es")),
      })).filter((g) => g.items.length > 0),
    [],
  );
  const [abierto, setAbierto] = useState(grupos[0]?.cat ?? "");
  const [todos, setTodos] = useState(false);
  const grupo = grupos.find((g) => g.cat === abierto);

  return (
    <section id="mas" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className="text-5xl font-bold leading-[0.95] tracking-[-0.03em] sm:text-6xl" style={{ fontStretch: "85%" }}>
              Más en el vivero
            </h2>
            <p className="mt-3 max-w-lg text-lg text-helecho/75">
              Flores, frutales, macetas, sustratos y todo para cuidar tus plantas. Elige una categoría para ver sus
              precios de hoy.
            </p>
          </div>
        </div>
      </div>

      <div
        className="carril mt-10 flex gap-3 overflow-x-auto px-5 py-1.5 sm:px-8 lg:mx-auto lg:grid lg:max-w-7xl lg:grid-cols-4 lg:gap-4"
        role="tablist"
        aria-label="Categorías"
      >
        {grupos.map((g) => {
          const activo = g.cat === abierto;
          return (
            <button
              key={g.cat}
              type="button"
              role="tab"
              aria-selected={activo}
              aria-controls="mas-lista"
              onClick={() => {
                setAbierto(g.cat);
                setTodos(false);
              }}
              className={`group relative w-40 shrink-0 overflow-hidden rounded-2xl text-left ring-offset-2 ring-offset-papel sm:w-48 lg:w-auto ${
                activo ? "ring-[3px] ring-helecho" : ""
              }`}
            >
              <img
                src={archivo(g.cat)}
                alt=""
                loading="lazy"
                className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-105 lg:aspect-[16/11]"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              <span className="absolute inset-x-0 bottom-0 p-4 text-papel">
                <span className="block text-lg font-semibold leading-tight">{g.cat}</span>
                <span className="block text-sm text-papel/80">{g.items.length} productos</span>
              </span>
            </button>
          );
        })}
      </div>

      {grupo && (
        <div id="mas-lista" role="tabpanel" aria-label={grupo.cat} className="mx-auto mt-10 max-w-7xl px-5 sm:px-8">
          <h3 className="text-2xl font-bold">{grupo.cat}</h3>
          <ul key={grupo.cat} className="mt-4 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {(todos ? grupo.items : grupo.items.slice(0, LIMITE)).map((i, n) => (
              <li
                key={i.nombre + i.precios.join()}
                className="tarjeta-entra flex items-baseline justify-between gap-4 border-b border-helecho/10 py-3"
                style={{ ["--i" as string]: Math.min(n, 11) }}
              >
                <span>
                  <span className="font-medium">{i.nombre}</span>
                  {i.tamanos && i.tamanos.length > 0 && (
                    <span className="block text-sm text-helecho/55">{i.tamanos.join(", ")}</span>
                  )}
                </span>
                <span className="shrink-0 tabular-nums text-helecho/80">{precio(i.precios)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            {!todos && grupo.items.length > LIMITE && (
              <button
                type="button"
                onClick={() => setTodos(true)}
                className="rounded-full px-6 py-3 font-semibold ring-1 ring-helecho/25 hover:bg-helecho hover:text-papel"
              >
                Ver los {grupo.items.length} productos
              </button>
            )}
            <a
              href={whatsappUrl(`Hola, Vivero Nativa. Quisiera consultar por sus productos de ${grupo.cat.toLowerCase()}.`)}
              target="_blank"
              rel="noopener"
              className="font-semibold underline decoration-sol decoration-2 underline-offset-4 hover:text-musgo"
            >
              Consultar {grupo.cat.toLowerCase()} por WhatsApp
            </a>
          </div>
        </div>
      )}
    </section>
  );
}
