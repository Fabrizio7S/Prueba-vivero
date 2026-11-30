import { useEffect, useRef, useState } from "react";
import { vivero } from "../config/vivero.ts";
import { useCart } from "../lib/carrito.tsx";
import { formatPrice } from "../lib/formato.ts";
import { rutaPlanta } from "../lib/ruta.ts";
import FotoProducto from "./FotoProducto.tsx";
import { CartIcon, CloseIcon, MinusIcon, PlusIcon, TrashIcon, WhatsAppIcon } from "./icons.tsx";

const botonIcono = "grid h-9 w-9 place-items-center rounded-full transition";

// Botón del encabezado: abre el carrito, muestra cuántos productos lleva
// y "salta" cada vez que se agrega algo.
export function BotonCarrito() {
  const { count, open, ultimo } = useCart();
  return (
    <button
      type="button"
      onClick={open}
      aria-label={count > 0 ? `Abrir carrito, ${count} ${count === 1 ? "producto" : "productos"}` : "Abrir carrito"}
      className="relative grid h-11 w-11 place-items-center rounded-full bg-papel ring-1 ring-helecho/15 hover:ring-helecho/40"
    >
      <CartIcon key={ultimo?.vez} className={`h-5 w-5 ${ultimo ? "carrito-salta" : ""}`} />
      {count > 0 && (
        <span
          key={count}
          className="carrito-salta absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-sol px-1 text-[11px] font-bold text-helecho"
        >
          {count > 99 ? "99+" : count}
        </span>
      )}
    </button>
  );
}

// Aviso que aparece abajo al agregar un producto.
export function AvisoAgregado() {
  const { ultimo, open, count } = useCart();
  if (!ultimo) return null;
  return (
    <div
      key={ultimo.vez}
      role="status"
      className="aviso-entra fixed inset-x-3 bottom-24 z-50 mx-auto flex max-w-md items-center gap-3 rounded-2xl bg-helecho p-3 pr-4 text-papel shadow-[0_20px_40px_-15px_rgb(0_0_0/0.5)] sm:bottom-6"
    >
      <FotoProducto p={ultimo.plant} className="h-12 w-12 shrink-0 rounded-xl" />
      <p className="min-w-0 flex-1 text-sm leading-snug">
        <span className="block truncate font-semibold">
          {ultimo.qty > 1 ? `${ultimo.qty} x ` : ""}
          {ultimo.plant.name}
          {ultimo.size ? ` (${ultimo.size})` : ""}
        </span>
        <span className="text-liquen">
          Agregado al carrito. Llevas {count} {count === 1 ? "producto" : "productos"}.
        </span>
      </p>
      <button type="button" onClick={open} className="shrink-0 rounded-full bg-sol px-4 py-2 text-sm font-semibold text-helecho">
        Ver carrito
      </button>
    </div>
  );
}

// Panel lateral: productos, cantidades, total y envío del pedido por WhatsApp.
export default function Carrito() {
  const { lines, count, total, hasUnpricedItems, isOpen, close, setQty, remove, clear, whatsappOrderUrl } = useCart();
  const panel = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false); // para la animación de entrada y salida

  useEffect(() => {
    if (isOpen) {
      setVisible(true);
      return;
    }
    const t = setTimeout(() => setVisible(false), 300);
    return () => clearTimeout(t);
  }, [isOpen]);

  // Abierto: foco en el panel, sin scroll de fondo y Escape para cerrar.
  useEffect(() => {
    if (!isOpen) return;
    const antes = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panel.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      antes?.focus();
    };
  }, [isOpen, close]);

  if (!isOpen && !visible) return null;

  return (
    <div className="fixed inset-0 z-[60]">
      <button
        type="button"
        aria-label="Cerrar carrito"
        onClick={close}
        className={`absolute inset-0 h-full w-full cursor-default bg-helecho/50 backdrop-blur-[2px] transition-opacity duration-300 ${
          isOpen && visible ? "opacity-100" : "opacity-0"
        }`}
      />

      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="carrito-titulo"
        tabIndex={-1}
        className={`absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-papel shadow-2xl outline-none transition-transform duration-300 ease-out ${
          isOpen && visible ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-helecho/10 px-5 py-4">
          <h2 id="carrito-titulo" className="text-2xl font-bold tracking-[-0.02em]">
            Tu pedido {count > 0 && <span className="text-base font-medium text-helecho/55">({count})</span>}
          </h2>
          <button type="button" onClick={close} aria-label="Cerrar carrito" className={`${botonIcono} hover:bg-estudio`}>
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <CartIcon className="h-10 w-10 text-helecho/30" />
            <p className="mt-4 text-xl font-semibold">Tu carrito está vacío</p>
            <p className="mt-1 text-helecho/65">Agrega plantas desde el catálogo y envíanos el pedido completo.</p>
            <a
              href="/#plantas"
              onClick={close}
              className="mt-6 rounded-full bg-helecho px-6 py-3 font-semibold text-papel hover:bg-musgo"
            >
              Ver catálogo
            </a>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-helecho/10 overflow-y-auto px-5">
              {lines.map((line) => (
                <li key={line.key} className="flex gap-3.5 py-4">
                  <a href={rutaPlanta(line.plant.slug)} onClick={close} className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-estudio">
                    <FotoProducto p={line.plant} className="h-full w-full" />
                  </a>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-semibold leading-tight">{line.plant.name}</p>
                        {line.size && <p className="mt-0.5 text-sm text-helecho/60">Tamaño: {line.size}</p>}
                        <p className="mt-0.5 text-sm text-helecho/60">
                          {line.unitPrice ? formatPrice(line.unitPrice) : "Precio a consultar"}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => remove(line.key)}
                        aria-label={`Quitar ${line.plant.name} del carrito`}
                        className={`${botonIcono} shrink-0 text-helecho/50 hover:bg-estudio hover:text-helecho`}
                      >
                        <TrashIcon className="h-[18px] w-[18px]" />
                      </button>
                    </div>
                    <div className="mt-auto flex items-center justify-between pt-2">
                      <Cantidad
                        valor={line.qty}
                        nombre={line.plant.name}
                        onCambiar={(q) => setQty(line.key, q)}
                      />
                      <p className="font-semibold">{line.unitPrice ? formatPrice(line.subtotal) : "Por consultar"}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="border-t border-helecho/10 bg-white/60 px-5 py-5">
              <div className="flex items-baseline justify-between">
                <span className="font-semibold">Total</span>
                <span className="text-3xl font-bold tracking-[-0.02em]">{formatPrice(total)}</span>
              </div>
              {hasUnpricedItems && <p className="mt-1 text-sm text-helecho/60">Más los productos con precio a consultar.</p>}
              <p className="mt-1 text-sm text-helecho/60">
                {vivero.textos.notaPrecio} El envío se coordina por WhatsApp.
              </p>
              <a
                href={whatsappOrderUrl}
                target="_blank"
                rel="noopener"
                className="mt-4 flex w-full items-center justify-center gap-2.5 rounded-full bg-[#1f8f4e] px-6 py-4 font-semibold text-white hover:bg-[#1a7a43]"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Enviar pedido por WhatsApp
              </a>
              <button
                type="button"
                onClick={clear}
                className="mt-3 w-full text-center text-sm font-medium text-helecho/60 underline-offset-4 hover:text-helecho hover:underline"
              >
                Vaciar carrito
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export function Cantidad({
  valor,
  nombre,
  onCambiar,
  min = 0,
  grande = false,
}: {
  valor: number;
  nombre: string;
  onCambiar: (q: number) => void;
  min?: number;
  grande?: boolean;
}) {
  const tam = grande ? "h-12 w-12" : "h-9 w-9";
  return (
    <div className="inline-flex items-center rounded-full bg-white ring-1 ring-helecho/15">
      <button
        type="button"
        onClick={() => onCambiar(Math.max(min, valor - 1))}
        disabled={valor <= min}
        aria-label={`Quitar una unidad de ${nombre}`}
        className={`grid ${tam} place-items-center rounded-full hover:bg-estudio disabled:opacity-30`}
      >
        <MinusIcon className="h-4 w-4" />
      </button>
      <span className={`${grande ? "w-10 text-lg" : "w-8 text-sm"} text-center font-semibold tabular-nums`} aria-live="polite">
        {valor}
      </span>
      <button
        type="button"
        onClick={() => onCambiar(Math.min(99, valor + 1))}
        aria-label={`Agregar una unidad de ${nombre}`}
        className={`grid ${tam} place-items-center rounded-full hover:bg-estudio`}
      >
        <PlusIcon className="h-4 w-4" />
      </button>
    </div>
  );
}
