// Navegación entre la portada (/) y la página de cada planta (/planta/<slug>)
// sin recargar la web. Los enlaces normales <a href="/planta/..."> funcionan solos:
// abrir en otra pestaña, copiar el enlace o compartirlo por WhatsApp también sirve.
import { useEffect, useState } from "react";

const EVENTO = "vivero:ruta";

export function ir(destino: string) {
  const url = new URL(destino, location.href);
  if (url.pathname + url.hash === location.pathname + location.hash) return;
  const cambiaPagina = url.pathname !== location.pathname;
  history.pushState(null, "", url.pathname + url.search + url.hash);
  window.dispatchEvent(new Event(EVENTO));
  if (cambiaPagina && !url.hash) window.scrollTo({ top: 0 });
}

// Lleva a la sección del #hash cuando la página ya está dibujada.
function irAlHash() {
  if (!location.hash) return;
  requestAnimationFrame(() => document.querySelector(location.hash)?.scrollIntoView());
}

export function useRuta(): string {
  const [ruta, setRuta] = useState(() => location.pathname);

  useEffect(() => {
    const actualizar = () => {
      setRuta(location.pathname);
      irAlHash();
    };
    // Clic en enlaces internos: navegar sin recargar.
    const alHacerClic = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element).closest("a");
      if (!a || a.target || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname.startsWith("/api/")) return;
      // Ancla dentro de la misma página: deja que el navegador haga el scroll.
      if (url.pathname === location.pathname && url.hash) return;
      e.preventDefault();
      ir(url.pathname + url.hash);
    };
    window.addEventListener(EVENTO, actualizar);
    window.addEventListener("popstate", actualizar);
    document.addEventListener("click", alHacerClic);
    return () => {
      window.removeEventListener(EVENTO, actualizar);
      window.removeEventListener("popstate", actualizar);
      document.removeEventListener("click", alHacerClic);
    };
  }, []);

  return ruta;
}

export const rutaPlanta = (slug: string) => `/planta/${slug}`;
