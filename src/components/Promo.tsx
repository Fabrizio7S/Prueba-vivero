import { useEffect, useRef, useState } from "react";
import { promoActiva, promoVincas } from "../data/medios.ts";
import { whatsappUrl } from "../config/vivero.ts";
import { WhatsAppIcon } from "./icons.tsx";

// Carrusel de los 7 videos del post de Instagram. Solo se reproduce la lámina
// que está a la vista; las demás muestran su último cuadro.
export default function Promo() {
  if (!promoActiva()) return null;
  return <PromoActiva />;
}

function PromoActiva() {
  const carril = useRef<HTMLDivElement>(null);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  const [actual, setActual] = useState(0);
  const [visible, setVisible] = useState(false);
  const total = promoVincas.laminas.length;

  // ¿La sección está en pantalla?
  useEffect(() => {
    const el = carril.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.4 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Lámina actual según el desplazamiento del carril.
  useEffect(() => {
    const el = carril.current;
    if (!el) return;
    const alMover = () => {
      const ancho = el.firstElementChild?.getBoundingClientRect().width ?? 1;
      setActual(Math.min(total - 1, Math.round(el.scrollLeft / (ancho + 16))));
    };
    el.addEventListener("scroll", alMover, { passive: true });
    return () => el.removeEventListener("scroll", alMover);
  }, [total]);

  // Reproduce solo la actual.
  useEffect(() => {
    const quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    videos.current.forEach((v, i) => {
      if (!v) return;
      if (i === actual && visible && !quieto) {
        v.currentTime = 0;
        void v.play().catch(() => {});
      } else {
        v.pause();
      }
    });
  }, [actual, visible]);

  const ir = (i: number) => {
    const el = carril.current;
    const hijo = el?.children[i] as HTMLElement | undefined;
    if (el && hijo) el.scrollTo({ left: hijo.offsetLeft - el.offsetLeft, behavior: "smooth" });
  };

  return (
    <section id="promo" className="bg-helecho text-papel">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-16 lg:py-28">
        <div>
          <p className="text-lg font-medium text-sol">Promo de Navidad</p>
          <h2 className="mt-2 text-5xl font-bold leading-[0.95] tracking-[-0.03em] sm:text-6xl" style={{ fontStretch: "85%" }}>
            {promoVincas.titulo}
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-liquen">{promoVincas.detalle}</p>

          <dl className="mt-8 grid max-w-sm grid-cols-2 gap-3">
            {promoVincas.precios.map((p) => (
              <div key={p.cantidad} className="rounded-2xl bg-papel/[0.07] p-4 ring-1 ring-papel/10">
                <dt className="text-liquen">{p.cantidad}</dt>
                <dd className="mt-1 text-4xl font-bold text-sol">S/ {p.precio}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-sm text-liquen">{promoVincas.hastaTexto}. Precio sin maceta.</p>

          <a
            href={whatsappUrl(promoVincas.mensaje)}
            target="_blank"
            rel="noopener"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-sol px-6 py-3.5 font-semibold text-helecho hover:bg-papel"
          >
            <WhatsAppIcon className="h-5 w-5" />
            Pedir vincas por WhatsApp
          </a>
        </div>

        <div className="min-w-0">
          <div
            ref={carril}
            className="carril -mx-5 flex gap-4 overflow-x-auto px-5 sm:mx-0 sm:px-0"
            aria-roledescription="carrusel"
            aria-label="Promo de vincas colgantes"
          >
            {promoVincas.laminas.map((texto, i) => (
              <figure
                key={i}
                className="relative w-[82%] shrink-0 overflow-hidden rounded-3xl bg-musgo sm:w-[62%]"
                aria-label={`Lámina ${i + 1} de ${total}: ${texto}`}
              >
                <video
                  ref={(v) => {
                    videos.current[i] = v;
                  }}
                  src={`/promo/lamina-${i + 1}.mp4`}
                  poster={`/promo/lamina-${i + 1}.webp`}
                  muted
                  playsInline
                  preload={i === 0 ? "auto" : "none"}
                  className="aspect-[4/5] w-full object-cover"
                  onEnded={() => i < total - 1 && actual === i && ir(i + 1)}
                />
                <figcaption className="sr-only">{texto}</figcaption>
              </figure>
            ))}
          </div>

          <div className="mt-5 flex items-center justify-between gap-4">
            <div className="flex gap-1.5" role="tablist" aria-label="Elegir lámina">
              {promoVincas.laminas.map((t, i) => (
                <button
                  key={i}
                  type="button"
                  role="tab"
                  aria-selected={i === actual}
                  aria-label={`Lámina ${i + 1}: ${t}`}
                  onClick={() => ir(i)}
                  className={`h-2 rounded-full transition-all ${i === actual ? "w-7 bg-sol" : "w-2 bg-papel/30 hover:bg-papel/60"}`}
                />
              ))}
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => ir(Math.max(0, actual - 1))}
                disabled={actual === 0}
                aria-label="Lámina anterior"
                className="grid h-11 w-11 place-items-center rounded-full ring-1 ring-papel/25 hover:bg-papel/10 disabled:opacity-30"
              >
                <Flecha atras />
              </button>
              <button
                type="button"
                onClick={() => ir(Math.min(total - 1, actual + 1))}
                disabled={actual === total - 1}
                aria-label="Lámina siguiente"
                className="grid h-11 w-11 place-items-center rounded-full ring-1 ring-papel/25 hover:bg-papel/10 disabled:opacity-30"
              >
                <Flecha />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Flecha({ atras = false }: { atras?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className={`h-5 w-5 ${atras ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}
