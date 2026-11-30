import { whatsappUrl } from "../config/vivero.ts";
import { WhatsAppIcon } from "./icons.tsx";

// Botón flotante solo en celular: el pedido siempre está a un toque.
export default function BotonWhatsApp({ oculto = false }: { oculto?: boolean }) {
  if (oculto) return null;
  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener"
      aria-label="Escribir a Vivero Nativa por WhatsApp"
      className="fixed bottom-5 right-5 z-30 grid h-14 w-14 place-items-center rounded-full bg-[#25d366] text-white shadow-[0_8px_24px_-6px_rgb(0_0_0/0.35)] sm:hidden"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
