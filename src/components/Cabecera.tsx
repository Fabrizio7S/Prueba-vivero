import { useEffect, useState } from "react";
import { whatsappUrl } from "../config/vivero.ts";
import { WhatsAppIcon } from "./icons.tsx";
import { promoActiva } from "../data/medios.ts";
import { BotonCarrito } from "./Carrito.tsx";

const enlaces = [
  { href: "/#plantas", texto: "Catálogo" },
  ...(promoActiva() ? [{ href: "/#promo", texto: "Promo Navidad" }] : []),
  { href: "/#videos", texto: "Videos" },
  { href: "/#envios", texto: "Envíos" },
  { href: "/#visitanos", texto: "Visítanos" },
];

export default function Cabecera() {
  const [conFondo, setConFondo] = useState(false);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const revisar = () => setConFondo(window.scrollY > 40);
    revisar();
    window.addEventListener("scroll", revisar, { passive: true });
    return () => window.removeEventListener("scroll", revisar);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        conFondo || menu ? "bg-papel/95 shadow-[0_1px_0_rgb(29_58_42/0.08)] backdrop-blur" : ""
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        <a href="/" className="shrink-0" aria-label="Vivero Nativa, ir al inicio">
          <img src="/marca/logo-color.webp" alt="Vivero Nativa" className="h-9 w-auto" />
        </a>

        <nav aria-label="Secciones" className="hidden lg:block">
          <ul className="flex items-center gap-7 text-[15px] font-medium">
            {enlaces.map((e) => (
              <li key={e.href}>
                <a href={e.href} className="rounded py-1 hover:text-musgo">
                  {e.texto}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener"
            className="hidden items-center gap-2 rounded-full bg-helecho px-4 py-2.5 text-sm font-semibold text-papel hover:bg-musgo sm:inline-flex"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Escríbenos
          </a>
          <BotonCarrito />
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full lg:hidden"
            aria-expanded={menu}
            aria-controls="menu-movil"
            aria-label={menu ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setMenu((m) => !m)}
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              {menu ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 8h16M4 16h16" />}
            </svg>
          </button>
        </div>
      </div>

      {menu && (
        <nav id="menu-movil" aria-label="Secciones" className="border-t border-helecho/10 px-5 pb-6 lg:hidden">
          <ul className="flex flex-col">
            {enlaces.map((e) => (
              <li key={e.href}>
                <a
                  href={e.href}
                  onClick={() => setMenu(false)}
                  className="block border-b border-helecho/10 py-4 text-2xl font-semibold"
                >
                  {e.texto}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
