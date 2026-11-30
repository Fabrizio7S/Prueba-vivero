import { useEffect, useRef } from "react";
import { mapsUrl, redesSociales, vivero, whatsappUrl } from "../config/vivero.ts";
import { MapPinIcon, WhatsAppIcon } from "./icons.tsx";
import RedesSociales from "./RedesSociales.tsx";

export default function Visita() {
  const video = useRef<HTMLVideoElement>(null);

  // Toma del vivero en bucle, silenciada; quieta si el usuario prefiere menos movimiento.
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const obs = new IntersectionObserver(([e]) => (e.isIntersecting ? void v.play().catch(() => {}) : v.pause()));
    obs.observe(v);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="visitanos" className="bg-helecho text-papel">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:py-28">
        <div className="order-2 lg:order-1">
          <video
            ref={video}
            src="/vivero/cipreses.mp4"
            poster="/vivero/cipreses.webp"
            muted
            loop
            playsInline
            preload="none"
            aria-label="Pasillo de cipreses en Vivero Nativa"
            className="mx-auto aspect-[9/16] w-full max-w-sm rounded-3xl object-cover"
          />
        </div>

        <div className="order-1 lg:order-2">
          <h2 className="text-5xl font-bold leading-[0.95] tracking-[-0.03em] sm:text-6xl" style={{ fontStretch: "85%" }}>
            Ven a escoger tu planta
          </h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-liquen">{vivero.textos.lema}</p>

          <dl className="mt-10 grid gap-6 sm:grid-cols-2">
            <div>
              <dt className="text-liquen">Dirección</dt>
              <dd className="mt-1 text-xl font-semibold">{vivero.direccion.textoCompleto}</dd>
              <dd className="text-liquen">Antes Vivero Gutiérrez, mismo lugar de siempre</dd>
            </div>
            <div>
              <dt className="text-liquen">Horario</dt>
              <dd className="mt-1 text-xl font-semibold">{vivero.horario.texto}</dd>
            </div>
            <div>
              <dt className="text-liquen">WhatsApp y llamadas</dt>
              <dd className="mt-1 text-xl font-semibold">
                <a href={`tel:+${vivero.whatsapp}`} className="hover:text-sol">
                  {vivero.telefonoVisible}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-liquen">Redes</dt>
              <dd className="mt-2">
                <RedesSociales />
              </dd>
              <dd className="sr-only">{redesSociales.map((r) => r.usuario).join(", ")}</dd>
            </div>
          </dl>

          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-2 rounded-full bg-sol px-6 py-3.5 font-semibold text-helecho hover:bg-papel"
            >
              <MapPinIcon className="h-5 w-5" />
              Cómo llegar
            </a>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 font-semibold ring-1 ring-papel/30 hover:bg-papel/10"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Escribir por WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
