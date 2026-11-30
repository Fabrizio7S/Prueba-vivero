import { mapsUrl, vivero, whatsappUrl } from "../config/vivero.ts";
import { promoActiva } from "../data/medios.ts";
import { WhatsAppIcon } from "./icons.tsx";
import RedesSociales from "./RedesSociales.tsx";

const explora = [
  { href: "/#plantas", texto: "Más vendidos" },
  { href: "/#plantas", texto: "Catálogo" },
  ...(promoActiva() ? [{ href: "/#promo", texto: "Promo de Navidad" }] : []),
  { href: "/#videos", texto: "Videos" },
  { href: "/#visitanos", texto: "Contacto" },
];

const titulo = "text-xs font-semibold uppercase tracking-[0.18em] text-papel/90";

export default function Pie() {
  return (
    <footer className="bg-[#263b30] text-liquen">
      <div className="mx-auto max-w-7xl px-5 pb-8 pt-14 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1.2fr_1fr] lg:gap-12">
          <div>
            <img src="/marca/logo-blanco.webp" alt="Vivero Nativa" className="h-11 w-auto" />
            <p className="mt-6 max-w-xs leading-relaxed">{vivero.textos.lema}</p>
            <div className="mt-6">
              <RedesSociales />
            </div>
          </div>

          <nav aria-labelledby="pie-explora">
            <h2 id="pie-explora" className={titulo}>
              Explora
            </h2>
            <ul className="mt-5 space-y-3.5">
              {explora.map((e) => (
                <li key={e.texto}>
                  <a href={e.href} className="hover:text-papel">
                    {e.texto}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className={titulo}>Contacto</h2>
            <ul className="mt-5 space-y-3.5">
              <li>
                <a href={mapsUrl} target="_blank" rel="noopener" className="hover:text-papel">
                  {vivero.direccion.textoCompleto}
                </a>
              </li>
              <li>
                <a href={whatsappUrl()} target="_blank" rel="noopener" className="inline-flex items-center gap-2 hover:text-papel">
                  <WhatsAppIcon className="h-4 w-4" />
                  {vivero.telefonoVisible}
                </a>
              </li>
              <li>{vivero.horario.texto}</li>
            </ul>
          </div>

          <div>
            <h2 className={titulo}>Envíos</h2>
            <p className="mt-5 max-w-xs leading-relaxed">{vivero.textos.envios}</p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-papel/10 pt-6 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {vivero.nombre}. Todos los derechos reservados.
          </p>
          <p>
            {vivero.direccion.distrito}, {vivero.direccion.ciudad}, Perú
          </p>
        </div>
        <p className="mt-3 text-xs text-liquen/60">
          Precios en soles, sin maceta salvo que se indique. Las fotos marcadas como referenciales son de Wikimedia
          Commons:{" "}
          <a href="/creditos" className="underline underline-offset-2 hover:text-papel">
            ver créditos
          </a>
          .
        </p>
      </div>
    </footer>
  );
}
