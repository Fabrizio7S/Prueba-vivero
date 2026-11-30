import { useEffect, useState } from "react";
import { findPlant } from "../lib/catalogo.ts";
import { masVendidos } from "../data/plantas.ts";
import { formatPriceLabel } from "../lib/formato.ts";
import { whatsappUrl } from "../config/vivero.ts";
import type { Plant } from "../types/plant.ts";
import { WhatsAppIcon } from "./icons.tsx";

// Plantas que pasan por la portada, en este orden. Solo van plantas cuya foto
// muestra la planta completa con su maceta sobre el fondo de estudio, y con
// hojas más oscuras que el fondo (las hojas blancas, como el caladium blanco,
// se confunden con el nombre NATIVA). Las más vendidas llevan "Más pedida".
// "foto" es opcional: elige otra foto de la planta en public/Web.
const DESTACADAS: { slug: string; foto?: string }[] = [
  { slug: "anturio-rojo", foto: "/Web/anturio-rojo-4-top.webp" },
  { slug: "caladium-rojo" },
  { slug: "monstera-adansonii" },
  { slug: "begonia-rex-fucsia" },
  { slug: "alocasia-frydek" },
  { slug: "orquidea-phalaenopsis-grande-fucsia" },
  { slug: "calathea-pavo-real" },
  { slug: "aglaonema-rosada-legacy" },
];

const DURACION = 5200; // ms que cada planta se queda en escena

export default function Hero({ onVerPlanta }: { onVerPlanta: (p: Plant) => void }) {
  const plantas = DESTACADAS.flatMap(({ slug, foto }) => {
    const p = findPlant(slug);
    return p ? [{ ...p, portada: foto ?? p.images[0] }] : [];
  });
  const [actual, setActual] = useState(-1); // -1: aún no entra la primera
  const [pausa, setPausa] = useState(false);
  const quieto = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Entrada de la primera planta.
  useEffect(() => {
    const t = setTimeout(() => setActual(0), quieto ? 0 : 150);
    return () => clearTimeout(t);
  }, [quieto]);

  // Cambio automático.
  useEffect(() => {
    if (actual < 0 || pausa || quieto) return;
    const t = setTimeout(() => setActual((i) => (i + 1) % plantas.length), DURACION + (actual === 0 ? 900 : 0));
    return () => clearTimeout(t);
  }, [actual, pausa, quieto, plantas.length]);

  // Pausa cuando la pestaña no está visible.
  useEffect(() => {
    const vis = () => setPausa(document.hidden);
    document.addEventListener("visibilitychange", vis);
    return () => document.removeEventListener("visibilitychange", vis);
  }, []);

  const planta = plantas[Math.max(actual, 0)];

  return (
    <section id="inicio" className="relative isolate overflow-hidden bg-estudio xl:min-h-[88svh]">
      {/* Escena: nombre detrás, planta delante */}
      <div
        className="relative h-[66svh] min-h-[420px] xl:absolute xl:inset-0 xl:h-auto"
        onMouseEnter={() => setPausa(true)}
        onMouseLeave={() => setPausa(false)}
      >
        <div className="absolute bottom-0 left-1/2 aspect-square h-[88%] -translate-x-1/2 sm:h-[92%] xl:bottom-0 xl:left-[52%] xl:h-[min(82svh,52vw)] 2xl:left-1/2">
          {plantas.map((p, i) => (
            <img
              key={p.slug}
              src={p.portada}
              alt={i === actual ? `${p.name} en maceta` : ""}
              aria-hidden={i !== actual}
              className={`escena-planta absolute inset-0 h-full w-full ${i === actual ? "activa" : ""}`}
              fetchPriority={i === 0 ? "high" : "low"}
              loading={i < 2 ? "eager" : "lazy"}
            />
          ))}
        </div>

        <p
          aria-hidden="true"
          className="nombre-fondo pointer-events-none absolute inset-x-0 top-[17%] z-10 select-none text-center text-[33vw] xl:top-[14svh] xl:text-[25vw]"
        >
          NATIVA
        </p>

        {/* Ficha de la planta en escena (celular y tablet) */}
        <div className="absolute inset-x-0 bottom-3 z-20 flex items-end justify-between gap-3 px-5 sm:px-8 xl:hidden">
          <InfoPlanta planta={planta} clave={actual} onVer={() => planta && onVerPlanta(planta)} />
        </div>
      </div>

      {/* Indicador: una miniatura por planta, con barra de tiempo */}
      <Miniaturas plantas={plantas} actual={actual} pausa={pausa || quieto} onElegir={setActual} className="relative z-20 px-5 pt-4 sm:px-8 xl:hidden" />

      {/* Texto */}
      <div className="relative z-20 mx-auto max-w-7xl px-5 pb-12 pt-8 sm:px-8 xl:pointer-events-none xl:flex xl:min-h-[88svh] xl:items-end xl:pb-12 xl:pt-24">
        <div className="grid w-full gap-8 xl:grid-cols-[1fr_auto] xl:items-end">
          <div className="xl:pointer-events-auto xl:max-w-md 2xl:max-w-xl">
            <h1 className="tras-crecer text-[2.7rem] font-bold leading-[0.95] tracking-[-0.03em] sm:text-6xl 2xl:text-7xl" style={{ fontStretch: "85%" }}>
              Plantas de vivero, directo a tu casa.
            </h1>
            <p className="tras-crecer mt-4 max-w-md text-lg leading-snug text-helecho/80" style={{ ["--i" as string]: 1 }}>
              Somos un vivero en Lurín. Elige tu planta, escríbenos por WhatsApp y te la enviamos a cualquier lugar del
              Perú.
            </p>
            <div className="tras-crecer mt-6 flex flex-wrap gap-3" style={{ ["--i" as string]: 2 }}>
              <a href="/#plantas" className="rounded-full bg-helecho px-6 py-3.5 font-semibold text-papel hover:bg-musgo">
                Ver catálogo
              </a>
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-2 rounded-full bg-papel px-6 py-3.5 font-semibold ring-1 ring-helecho/15 hover:ring-helecho/40"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Pedir por WhatsApp
              </a>
            </div>
          </div>

          {/* Escritorio: ficha y miniaturas a la derecha */}
          <div className="tras-crecer pointer-events-auto hidden w-[24rem] xl:block" style={{ ["--i" as string]: 3 }}>
            <div className="rounded-3xl bg-papel/80 p-5 shadow-[0_20px_50px_-24px_rgb(29_58_42/0.45)] backdrop-blur-md">
              <InfoPlanta planta={planta} clave={actual} onVer={() => planta && onVerPlanta(planta)} grande />
              <Miniaturas plantas={plantas} actual={actual} pausa={pausa || quieto} onElegir={setActual} className="mt-5" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoPlanta({
  planta,
  clave,
  onVer,
  grande = false,
}: {
  planta: Plant | undefined;
  clave: number;
  onVer: () => void;
  grande?: boolean;
}) {
  if (!planta) return null;
  return (
    <div className={`flex w-full items-end justify-between gap-4 ${grande ? "" : "rounded-2xl bg-papel/80 p-3 pl-4 backdrop-blur-md"}`}>
      <div key={clave} className="cambio-texto min-w-0" aria-live="polite">
        {masVendidos.includes(planta.slug) ? (
          <p className="inline-block rounded-full bg-sol px-2 py-0.5 text-xs font-semibold">Más pedida</p>
        ) : (
          <p className="text-sm text-helecho/60">En el vivero hoy</p>
        )}
        <p className={`truncate font-bold leading-tight tracking-[-0.01em] ${grande ? "text-xl 2xl:text-2xl" : "text-lg"}`}>{planta.name}</p>
        <p className="text-helecho/75">{formatPriceLabel(planta.prices)}</p>
      </div>
      <button
        type="button"
        onClick={onVer}
        className="shrink-0 rounded-full bg-helecho px-4 py-2.5 text-sm font-semibold text-papel hover:bg-musgo"
      >
        Ver planta
      </button>
    </div>
  );
}

function Miniaturas({
  plantas,
  actual,
  pausa,
  onElegir,
  className = "",
}: {
  plantas: Plant[];
  actual: number;
  pausa: boolean;
  onElegir: (i: number) => void;
  className?: string;
}) {
  return (
    <div className={className}>
      <div className="flex justify-between gap-1.5" role="tablist" aria-label="Plantas de la portada">
        {plantas.map((p, i) => (
          <button
            key={p.slug}
            type="button"
            role="tab"
            aria-selected={i === actual}
            aria-label={p.name}
            onClick={() => onElegir(i)}
            className="group flex flex-1 flex-col items-center gap-2"
          >
            <img
              src={(p as Plant & { portada?: string }).portada ?? p.images[0]}
              alt=""
              loading="lazy"
              className={`aspect-square w-full max-w-11 rounded-full object-cover ring-2 transition ${
                i === actual ? "ring-helecho" : "opacity-70 ring-transparent group-hover:opacity-100"
              }`}
            />
            <span className="block h-[3px] w-full overflow-hidden rounded-full bg-helecho/12">
              {i === actual && (
                <span
                  key={actual}
                  className="barra-tiempo block h-full bg-helecho"
                  style={{ animationPlayState: pausa ? "paused" : "running" }}
                />
              )}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
