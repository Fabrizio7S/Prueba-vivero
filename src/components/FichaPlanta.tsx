import { useEffect, useRef, useState } from "react";
import { vivero } from "../config/vivero.ts";
import { formatPrice, formatPriceLabel, productWhatsAppUrl } from "../lib/formato.ts";
import type { Plant } from "../types/plant.ts";
import { CloseIcon, DropIcon, SunIcon, TruckIcon, WhatsAppIcon } from "./icons.tsx";

export default function FichaPlanta({ planta, onCerrar }: { planta: Plant | null; onCerrar: () => void }) {
  const dialogo = useRef<HTMLDialogElement>(null);
  const [foto, setFoto] = useState(0);
  const [tamano, setTamano] = useState(0);

  useEffect(() => {
    const d = dialogo.current;
    if (!d) return;
    if (planta) {
      setFoto(0);
      setTamano(0);
      if (!d.open) d.showModal();
    } else if (d.open) {
      d.close();
    }
  }, [planta]);

  const talla = planta?.sizes[tamano];

  return (
    <dialog
      ref={dialogo}
      onClose={onCerrar}
      onClick={(e) => e.target === dialogo.current && onCerrar()}
      aria-labelledby="ficha-titulo"
      className="m-auto max-h-[100dvh] w-full max-w-5xl overflow-y-auto bg-papel p-0 text-helecho sm:max-h-[92dvh] sm:rounded-3xl"
    >
      {planta && (
        <div className="grid md:grid-cols-2">
          <div className="bg-estudio p-4 sm:p-6">
            <img
              src={planta.images[foto]}
              alt={planta.name}
              className="aspect-square w-full rounded-2xl object-cover"
            />
            {planta.images.length > 1 && (
              <div className="mt-3 flex gap-2">
                {planta.images.map((src, i) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setFoto(i)}
                    aria-label={`Ver foto ${i + 1}`}
                    aria-pressed={i === foto}
                    className={`overflow-hidden rounded-xl ring-2 ${i === foto ? "ring-helecho" : "ring-transparent hover:ring-helecho/30"}`}
                  >
                    <img src={src} alt="" loading="lazy" className="h-16 w-16 object-cover sm:h-20 sm:w-20" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="relative p-6 sm:p-8">
            <button
              type="button"
              onClick={onCerrar}
              aria-label="Cerrar"
              className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-estudio hover:bg-[#dcd8d0]"
            >
              <CloseIcon className="h-5 w-5" />
            </button>

            <p className="text-helecho/60">{planta.category}</p>
            <h2 id="ficha-titulo" className="mt-1 pr-12 text-4xl font-bold leading-none tracking-[-0.02em]" style={{ fontStretch: "85%" }}>
              {planta.name}
            </h2>
            {planta.scientificName && <p className="mt-2 italic text-helecho/60">{planta.scientificName}</p>}

            <p className="mt-5 text-3xl font-bold">
              {talla ? formatPrice(talla.price) : formatPriceLabel(planta.prices)}
            </p>
            <p className="text-sm text-helecho/60">{vivero.textos.notaPrecio}</p>

            {planta.sizes.length > 1 && (
              <fieldset className="mt-5">
                <legend className="mb-2 font-medium">Tamaño</legend>
                <div className="flex flex-wrap gap-2">
                  {planta.sizes.map((s, i) => (
                    <button
                      key={s.label}
                      type="button"
                      aria-pressed={i === tamano}
                      onClick={() => setTamano(i)}
                      className={`rounded-full px-4 py-2 text-[15px] ${i === tamano ? "bg-helecho text-papel" : "bg-estudio hover:bg-[#dcd8d0]"}`}
                    >
                      {s.label}: {formatPrice(s.price)}
                    </button>
                  ))}
                </div>
              </fieldset>
            )}

            <a
              href={productWhatsAppUrl(planta.name, talla)}
              target="_blank"
              rel="noopener"
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-helecho px-6 py-4 font-semibold text-papel hover:bg-musgo"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Pedir por WhatsApp
            </a>
            {planta.shipsNationwide && (
              <p className="mt-3 flex items-center gap-2 text-[15px] text-musgo">
                <TruckIcon className="h-5 w-5" />
                Envío a todo el Perú
              </p>
            )}

            <p className="mt-6 leading-relaxed text-helecho/85">{planta.description}</p>

            <dl className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl bg-estudio p-4">
                <dt className="flex items-center gap-2 font-semibold">
                  <SunIcon className="h-5 w-5" /> Luz
                </dt>
                <dd className="mt-1 text-[15px] leading-snug text-helecho/80">{planta.light}</dd>
              </div>
              <div className="rounded-2xl bg-estudio p-4">
                <dt className="flex items-center gap-2 font-semibold">
                  <DropIcon className="h-5 w-5" /> Riego
                </dt>
                <dd className="mt-1 text-[15px] leading-snug text-helecho/80">{planta.watering}</dd>
              </div>
            </dl>

            {(planta.height || planta.careTips.length > 0) && (
              <div className="mt-6">
                {planta.height && (
                  <p className="text-[15px]">
                    <span className="font-semibold">Altura:</span> {planta.height}
                  </p>
                )}
                {planta.careTips.length > 0 && (
                  <>
                    <h3 className="mt-3 font-semibold">Cuidados</h3>
                    <ul className="mt-2 space-y-1.5 text-[15px] text-helecho/80">
                      {planta.careTips.map((t) => (
                        <li key={t} className="flex gap-2">
                          <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-musgo" />
                          {t}
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
