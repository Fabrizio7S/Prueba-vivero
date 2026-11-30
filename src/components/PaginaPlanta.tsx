import { useEffect, useState } from "react";
import { vivero } from "../config/vivero.ts";
import { bestSellers, catalogo, findPlant } from "../lib/catalogo.ts";
import { formatPrice, formatPriceLabel, productWhatsAppUrl } from "../lib/formato.ts";
import { useCart } from "../lib/carrito.tsx";
import { rutaPlanta } from "../lib/ruta.ts";
import { Cantidad } from "./Carrito.tsx";
import FotoProducto from "./FotoProducto.tsx";
import { CartIcon, DropIcon, SunIcon, TruckIcon, WhatsAppIcon } from "./icons.tsx";

const masVendidas = new Set(bestSellers.map((p) => p.slug));

// Página de una planta: /planta/<slug>
export default function PaginaPlanta({ slug }: { slug: string }) {
  const planta = findPlant(slug);
  const { add } = useCart();
  const [foto, setFoto] = useState(0);
  const [tamano, setTamano] = useState(0);
  const [cantidad, setCantidad] = useState(1);

  // Al cambiar de planta: volver a la primera foto y al primer tamaño.
  useEffect(() => {
    setFoto(0);
    setTamano(0);
    setCantidad(1);
    document.title = planta ? `${planta.name} | ${vivero.nombre}` : `Planta no encontrada | ${vivero.nombre}`;
    return () => {
      document.title = "Vivero Nativa | Vivero en Lurín con envío a todo el Perú";
    };
  }, [slug, planta]);

  if (!planta) {
    return (
      <section className="mx-auto max-w-3xl px-5 pb-24 pt-32 text-center sm:px-8">
        <h1 className="text-5xl font-bold tracking-[-0.03em]" style={{ fontStretch: "85%" }}>
          No encontramos esa planta
        </h1>
        <p className="mt-4 text-lg text-helecho/75">Puede que el enlace haya cambiado. Mira el catálogo completo o escríbenos.</p>
        <a href="/#plantas" className="mt-8 inline-block rounded-full bg-helecho px-6 py-3.5 font-semibold text-papel hover:bg-musgo">
          Ver catálogo
        </a>
      </section>
    );
  }

  const talla = planta.sizes[tamano];
  const relacionadas = catalogo.filter((p) => p.category === planta.category && p.slug !== planta.slug).slice(0, 4);

  return (
    <>
      <section className="mx-auto max-w-7xl px-5 pb-16 pt-24 sm:px-8 lg:pt-28">
        <nav aria-label="Ruta" className="text-[15px] text-helecho/65">
          <a href="/#plantas" className="font-medium text-helecho hover:text-musgo">
            ← Volver al catálogo
          </a>
          <span className="mx-2" aria-hidden="true">
            /
          </span>
          {planta.category}
        </nav>

        <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-14">
          {/* Galería */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="relative overflow-hidden rounded-3xl bg-estudio">
              {planta.images.length === 0 && <FotoProducto p={planta} className="aspect-square w-full" />}
              {planta.images.map((src, i) => (
                <img
                  key={src}
                  src={src}
                  alt={i === foto ? planta.name : ""}
                  aria-hidden={i !== foto}
                  className={`aspect-square w-full object-cover transition-opacity duration-500 ${
                    i === 0 ? "" : "absolute inset-0"
                  } ${i === foto ? "opacity-100" : "opacity-0"}`}
                />
              ))}
              {masVendidas.has(planta.slug) && (
                <span className="absolute left-4 top-4 rounded-full bg-sol px-3 py-1 text-sm font-semibold">Más vendida</span>
              )}
            </div>
            {planta.esProducto && (
              <p className="mt-3 rounded-2xl bg-estudio p-4 text-[15px] leading-snug text-helecho/75">
                <span className="font-semibold text-helecho">
                  {planta.images.length ? "Foto de la categoría." : "Aún sin foto."}
                </span> Pregúntanos por WhatsApp por
                medidas, colores y modelos disponibles.
              </p>
            )}
            {planta.referencial && (
              <p className="mt-3 rounded-2xl bg-estudio p-4 text-[15px] leading-snug text-helecho/75">
                {planta.credito ? (
                  <>
                    <span className="font-semibold text-helecho">Foto referencial:</span> así luce esta especie. La planta
                    que recibes es del vivero y puede variar en tamaño y forma. Foto de{" "}
                    <a href={planta.credito.fuente} target="_blank" rel="noopener" className="underline underline-offset-2">
                      {planta.credito.autor || "Wikimedia Commons"}
                    </a>{" "}
                    ({planta.credito.licencia}).
                  </>
                ) : (
                  <>
                    <span className="font-semibold text-helecho">Aún no tenemos foto de esta planta.</span> Escríbenos y
                    te enviamos una por WhatsApp.
                  </>
                )}
              </p>
            )}
            {planta.images.length > 1 && (
              <div className="mt-3 grid grid-cols-4 gap-3">
                {planta.images.length === 0 && <FotoProducto p={planta} className="aspect-square w-full" />}
              {planta.images.map((src, i) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setFoto(i)}
                    aria-label={`Ver foto ${i + 1} de ${planta.images.length}`}
                    aria-pressed={i === foto}
                    className={`overflow-hidden rounded-2xl ring-2 transition ${i === foto ? "ring-helecho" : "ring-transparent hover:ring-helecho/30"}`}
                  >
                    <img src={src} alt="" loading="lazy" className="aspect-square w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Datos y compra */}
          <div>
            <p className="text-helecho/60">{planta.category}</p>
            <h1 className="mt-1 text-5xl font-bold leading-[0.95] tracking-[-0.03em] sm:text-6xl" style={{ fontStretch: "85%" }}>
              {planta.name}
            </h1>
            {planta.scientificName && <p className="mt-2 text-lg italic text-helecho/60">{planta.scientificName}</p>}

            <p className="mt-6 text-4xl font-bold tracking-[-0.02em]">
              {talla ? formatPrice(talla.price) : formatPriceLabel(planta.prices)}
            </p>
            <p className="text-sm text-helecho/60">{vivero.textos.notaPrecio}</p>

            {planta.sizes.length > 1 && (
              <fieldset className="mt-6">
                <legend className="mb-2 font-semibold">Tamaño</legend>
                <div className="flex flex-wrap gap-2">
                  {planta.sizes.map((s, i) => (
                    <button
                      key={s.label}
                      type="button"
                      aria-pressed={i === tamano}
                      onClick={() => setTamano(i)}
                      className={`rounded-2xl px-4 py-2.5 text-left ${i === tamano ? "bg-helecho text-papel" : "bg-estudio hover:bg-[#dcd8d0]"}`}
                    >
                      <span className="block text-[15px] font-semibold">{s.label}</span>
                      <span className="block text-sm opacity-75">{formatPrice(s.price)}</span>
                    </button>
                  ))}
                </div>
              </fieldset>
            )}

            <div className="mt-6">
              <p className="mb-2 font-semibold">Cantidad</p>
              <Cantidad valor={cantidad} nombre={planta.name} onCambiar={setCantidad} min={1} grande />
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => add(planta, talla?.label, cantidad)}
                className="flex items-center justify-center gap-2 rounded-full bg-helecho px-6 py-4 font-semibold text-papel transition hover:bg-musgo active:scale-[0.98]"
              >
                <CartIcon className="h-5 w-5" />
                Agregar al carrito
              </button>
              <a
                href={productWhatsAppUrl(planta.name, talla)}
                target="_blank"
                rel="noopener"
                className="flex items-center justify-center gap-2 rounded-full px-6 py-4 font-semibold ring-1 ring-helecho/25 hover:ring-helecho/50"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Consultar
              </a>
            </div>
            {planta.shipsNationwide && (
              <p className="mt-4 flex items-center gap-2 text-musgo">
                <TruckIcon className="h-5 w-5" />
                Envío a todo el Perú
              </p>
            )}

            <p className="mt-8 text-lg leading-relaxed text-helecho/85">{planta.description}</p>

            {!planta.esProducto && (planta.light || planta.watering) && (
            <dl className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl bg-estudio p-4">
                <dt className="flex items-center gap-2 font-semibold">
                  <SunIcon className="h-5 w-5" /> Luz
                </dt>
                <dd className="mt-1 leading-snug text-helecho/80">{planta.light}</dd>
              </div>
              <div className="rounded-2xl bg-estudio p-4">
                <dt className="flex items-center gap-2 font-semibold">
                  <DropIcon className="h-5 w-5" /> Riego
                </dt>
                <dd className="mt-1 leading-snug text-helecho/80">{planta.watering}</dd>
              </div>
            </dl>
            )}

            {planta.height && (
              <p className="mt-5">
                <span className="font-semibold">Altura:</span> {planta.height}
              </p>
            )}
            {planta.careTips.length > 0 && (
              <>
                <h2 className="mt-6 text-xl font-semibold">Cuidados</h2>
                <ul className="mt-2 space-y-2 text-helecho/80">
                  {planta.careTips.map((t) => (
                    <li key={t} className="flex gap-2.5">
                      <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-musgo" />
                      {t}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>
      </section>

      {relacionadas.length > 0 && (
        <section className="border-t border-helecho/10">
          <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
            <h2 className="text-3xl font-bold tracking-[-0.02em] sm:text-4xl" style={{ fontStretch: "85%" }}>
              Más de {planta.category.toLowerCase()}
            </h2>
            <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4">
              {relacionadas.map((p) => (
                <li key={p.slug}>
                  <a href={rutaPlanta(p.slug)} className="group block">
                    <span className="block overflow-hidden rounded-2xl bg-estudio">
                      <FotoProducto p={p} className="aspect-square w-full transition-transform duration-700 group-hover:scale-[1.04]" />
                    </span>
                    <span className="mt-3 block text-lg font-semibold leading-tight">{p.name}</span>
                    <span className="block text-helecho/70">{formatPriceLabel(p.prices)}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Celular: precio y botón siempre a la mano */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-3 border-t border-helecho/10 bg-papel/95 px-4 py-3 backdrop-blur sm:hidden">
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm text-helecho/65">
            {planta.name}
            {talla ? ` (${talla.label})` : ""}
          </p>
          <p className="text-xl font-bold">{talla ? formatPrice(talla.price) : formatPriceLabel(planta.prices)}</p>
        </div>
        <button
          type="button"
          onClick={() => add(planta, talla?.label, cantidad)}
          className="flex items-center gap-2 rounded-full bg-helecho px-5 py-3.5 font-semibold text-papel active:scale-[0.97]"
        >
          <CartIcon className="h-5 w-5" />
          Agregar
        </button>
      </div>
      <div className="h-20 sm:hidden" />
    </>
  );
}
