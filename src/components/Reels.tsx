import { useEffect, useState } from "react";
import { redesSociales } from "../config/vivero.ts";
import RedesSociales from "./RedesSociales.tsx";

interface Video {
  id: string;
  titulo: string;
  fecha: string;
  url: string;
}

// Respaldo por si YouTube no responde: los últimos videos al 24/11/2026.
// Normalmente la lista llega sola desde /api/youtube (canal @ViveroNativa).
const RESPALDO: Video[] = [
  ["QnsB0EOu4-E", "¿Una planta que come insectos? Así se cuida 🪰"],
  ["Iw_UOmk-cA0", "Cómo regar tu vinca colgante 💧"],
  ["bKy1GyMUhz0", "Delivery de plantas: así enviamos tu pedido 📦"],
  ["LBBwyHQ29Cc", "Plantas seguras para mascotas: 3 opciones 🐾"],
  ["IiAsd_-LWSk", "Plantas para poca luz: 3 que sí aguantan 🌿"],
  ["aockaMVdE7E", "¿Bichos en tu planta? Así controlas la plaga 🐛"],
  ["nH6qQoXVdUk", "Tu primera planta de interior: 3 opciones 🌿"],
  ["Zjt1vi0nIYE", "Vivero Gutiérrez ahora es Vivero Nativa 🌱"],
].map(([id, titulo]) => ({ id, titulo, fecha: "", url: `https://www.youtube.com/shorts/${id}` }));

const fechaCorta = new Intl.DateTimeFormat("es-PE", { day: "numeric", month: "short" });

export default function Reels() {
  const [videos, setVideos] = useState<Video[]>(RESPALDO);

  useEffect(() => {
    let vivo = true;
    fetch("/api/youtube")
      .then((r) => (r.ok ? r.json() : []))
      .then((lista: Video[]) => {
        if (vivo && Array.isArray(lista) && lista.length) setVideos(lista);
      })
      .catch(() => {});
    return () => {
      vivo = false;
    };
  }, []);

  const youtube = redesSociales.find((r) => r.nombre === "YouTube");

  return (
    <section id="videos" className="overflow-hidden bg-helecho py-20 text-papel lg:py-28">
      <div className="mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-6 px-5 sm:px-8">
        <div>
          <h2 className="text-5xl font-bold leading-[0.95] tracking-[-0.03em] sm:text-6xl" style={{ fontStretch: "85%" }}>
            Grabado en el vivero
          </h2>
          <p className="mt-3 max-w-lg text-lg text-liquen">
            Consejos de cuidado y pedidos que salen. Cada video nuevo que subimos a YouTube aparece aquí solo.
          </p>
        </div>
        <div className="flex flex-col gap-2 sm:items-end">
          <span className="text-sm text-liquen">Síguenos en todas nuestras redes</span>
          <RedesSociales />
        </div>
      </div>

      <ul className="carril mt-10 flex gap-4 overflow-x-auto px-5 pb-2 sm:px-8 xl:px-[max(2rem,calc((100vw-80rem)/2+2rem))]">
        {videos.map((v) => (
          <li key={v.id} className="w-[58vw] max-w-[240px] shrink-0">
            <a href={v.url} target="_blank" rel="noopener" className="group block">
              <span className="relative block overflow-hidden rounded-3xl bg-musgo">
                <Miniatura id={v.id} />
                <span className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-[#ff0033] px-3 py-1.5 text-xs font-semibold text-white">
                  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true">
                    <path d="M7 4.5v15l13-7.5z" />
                  </svg>
                  Ver en YouTube
                </span>
              </span>
              <span className="mt-3 block font-medium leading-snug group-hover:text-sol">{v.titulo}</span>
              {v.fecha && <span className="mt-1 block text-sm text-liquen">{fechaCorta.format(new Date(v.fecha))}</span>}
            </a>
          </li>
        ))}
        {youtube && (
          <li className="w-[58vw] max-w-[240px] shrink-0">
            <a
              href={youtube.url}
              target="_blank"
              rel="noopener"
              className="grid aspect-[9/16] place-items-center rounded-3xl p-6 text-center ring-1 ring-papel/20 hover:bg-papel/5"
            >
              <span>
                <span className="block text-2xl font-bold leading-tight">Ver todos en YouTube</span>
                <span className="mt-2 block text-liquen">{youtube.usuario}</span>
              </span>
            </a>
          </li>
        )}
      </ul>
    </section>
  );
}

// Portada vertical del Short; si YouTube no la tiene, usa la normal recortada.
function Miniatura({ id }: { id: string }) {
  const [src, setSrc] = useState(`https://i.ytimg.com/vi/${id}/oar2.jpg`);
  return (
    <img
      src={src}
      alt=""
      loading="lazy"
      onError={() => setSrc(`https://i.ytimg.com/vi/${id}/hqdefault.jpg`)}
      className="aspect-[9/16] w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
    />
  );
}
