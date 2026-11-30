import { vivero } from "../config/vivero.ts";

// Pasos reales del video "Así enviamos tus plantas" (sí es una secuencia).
const pasos = [
  { titulo: "Revisamos cada planta", texto: "Antes de empacar vemos hojas, tallo y sustrato. Solo sale la que está en buenas condiciones." },
  { titulo: "La protegemos con cartón", texto: "Un cono de cartón cubre las hojas para que el viento y el camino no las maltraten." },
  { titulo: "La aseguramos para el viaje", texto: "Bolsas, film y cinta para que no se mueva. Llega a tu puerta tal como salió del vivero." },
];

export default function Envios() {
  return (
    <section id="envios" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-center lg:gap-20">
        <div>
          <h2 className="text-5xl font-bold leading-[0.95] tracking-[-0.03em] sm:text-6xl" style={{ fontStretch: "85%" }}>
            ¿Miedo a pedir plantas por delivery?
          </h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-helecho/75">{vivero.textos.envios}</p>

          <ol className="mt-10 space-y-8">
            {pasos.map((p, i) => (
              <li key={p.titulo} className="grid grid-cols-[3rem_1fr] gap-4">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-sol text-xl font-bold" aria-hidden="true">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-xl font-semibold">{p.titulo}</h3>
                  <p className="mt-1 max-w-md leading-relaxed text-helecho/75">{p.texto}</p>
                </div>
              </li>
            ))}
          </ol>

          <p className="mt-10 max-w-lg rounded-2xl bg-estudio p-5 leading-relaxed">
            <span className="font-semibold">¿Pedidos grandes o plantas altas?</span> También llevamos palmeras y
            plantas grandes. Escríbenos con lo que necesitas y coordinamos el traslado.
          </p>
        </div>

        <figure className="al-entrar mx-auto w-full max-w-sm">
          <img
            src="/reels/pedido-miraflores.webp"
            alt="Caladium rosado en maceta, entregado en Miraflores"
            loading="lazy"
            className="aspect-[9/16] w-full rounded-3xl object-cover"
          />
          <figcaption className="mt-3 text-helecho/70">Un pedido entregado en Miraflores, noviembre de 2026.</figcaption>
        </figure>
      </div>
    </section>
  );
}
