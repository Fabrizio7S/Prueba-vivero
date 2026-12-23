import { useState } from "react";
import { Link } from "react-router-dom";
import { whatsappUrl } from "../../config/vivero";
import { analytics } from "../../lib/analytics";
import { useCart } from "../../lib/carrito";
import { findPlant } from "../../lib/catalogo";
import { formatPriceLabel } from "../../lib/formato";
import { CartIcon, DropIcon, LeafIcon, RefreshIcon, SunIcon, WhatsAppIcon } from "../ui/icons";

type Luz = "poca" | "media" | "mucha";
type Cuidado = "olvido" | "normal" | "dedicado";
type Estilo = "moderno" | "flores" | "selva" | "pequeno";

const preguntas = [
  {
    titulo: "¿Cuánta luz tiene tu espacio?",
    Icon: SunIcon,
    opciones: [
      { valor: "poca", texto: "Poca", detalle: "Lejos de la ventana" },
      { valor: "media", texto: "Media", detalle: "Claridad sin sol directo" },
      { valor: "mucha", texto: "Mucha", detalle: "Ventana muy luminosa" },
    ],
  },
  {
    titulo: "¿Cómo te llevas con el riego?",
    Icon: DropIcon,
    opciones: [
      { valor: "olvido", texto: "Se me olvida", detalle: "Necesito algo resistente" },
      { valor: "normal", texto: "Una vez por semana", detalle: "Puedo con eso" },
      { valor: "dedicado", texto: "Me encanta", detalle: "Las reviso seguido" },
    ],
  },
  {
    titulo: "¿Qué estilo te gusta?",
    Icon: LeafIcon,
    opciones: [
      { valor: "moderno", texto: "Elegante y moderno", detalle: "Hojas brillantes" },
      { valor: "flores", texto: "Con flores", detalle: "Color que dura" },
      { valor: "selva", texto: "Selva en casa", detalle: "Hojas grandes o llamativas" },
      { valor: "pequeno", texto: "Pequeña y linda", detalle: "Para mesa o escritorio" },
    ],
  },
];

// Qué encaja con cada planta. La primera de la lista gana los empates.
const plantas: { slug: string; luz: Luz[]; cuidado: Cuidado[]; estilo: Estilo; frase: string }[] = [
  { slug: "zamioculca-negra", luz: ["poca", "media"], cuidado: ["olvido", "normal"], estilo: "moderno", frase: "Elegante y casi indestructible: aguanta poca luz y que te olvides del riego." },
  { slug: "anturio-rojo", luz: ["media", "mucha"], cuidado: ["normal", "dedicado"], estilo: "flores", frase: "Flores en forma de corazón que duran semanas. Alegra cualquier sala." },
  { slug: "orquidea-phalaenopsis-mini-lila", luz: ["media", "mucha"], cuidado: ["olvido", "normal"], estilo: "flores", frase: "Delicada a la vista y fácil de llevar: se riega poco y puede volver a florecer." },
  { slug: "boa-dorada", luz: ["poca", "media"], cuidado: ["olvido", "normal"], estilo: "selva", frase: "Tu selva colgante: crece rápido y se adapta a casi todo." },
  { slug: "calathea-pavo-real", luz: ["media"], cuidado: ["dedicado"], estilo: "selva", frase: "Sus hojas parecen pintadas a mano. Ideal si disfrutas cuidar tus plantas." },
  { slug: "monstera-thai-constellation", luz: ["media", "mucha"], cuidado: ["normal", "dedicado"], estilo: "selva", frase: "Para quien quiere una pieza única, de hojas grandes con manchas color crema." },
  { slug: "bambu-de-la-suerte", luz: ["poca", "media"], cuidado: ["olvido", "normal"], estilo: "pequeno", frase: "Compacto, resistente y símbolo de buena suerte." },
  { slug: "peperomia-sandia", luz: ["media", "mucha"], cuidado: ["normal", "dedicado"], estilo: "pequeno", frase: "Pequeña, con hojas que parecen una sandía. Perfecta para tu escritorio." },
];

// La luz pesa más que el gusto: una planta sin la luz que necesita no prospera.
function elegir([luz, cuidado, estilo]: string[]) {
  const puntos = (p: (typeof plantas)[number]) =>
    (p.luz.includes(luz as Luz) ? 4 : 0) +
    (p.estilo === estilo ? 3 : 0) +
    (p.cuidado.includes(cuidado as Cuidado) ? 2 : 0);
  return plantas.reduce((mejor, p) => (puntos(p) > puntos(mejor) ? p : mejor));
}

// Test "¿Qué planta va contigo?": 3 preguntas y una planta real del catálogo.
function TestPlanta() {
  const [respuestas, setRespuestas] = useState<string[]>([]);
  const { add } = useCart();

  const paso = respuestas.length;
  const terminado = paso === preguntas.length;
  const resultado = terminado ? elegir(respuestas) : undefined;
  const planta = findPlant(resultado?.slug);
  const pregunta = preguntas[paso];

  return (
    <section
      id="test-planta"
      aria-label="Test: qué planta va contigo"
      aria-live="polite"
      className="scroll-mt-28 overflow-hidden rounded-3xl bg-bosque p-6 text-crema sm:p-10"
    >
      <div className="flex gap-2" aria-hidden="true">
        {preguntas.map((p, i) => (
          <span key={p.titulo} className={`h-2 flex-1 rounded-full transition-colors duration-500 ${i < paso ? "bg-menta" : "bg-crema/20"}`} />
        ))}
      </div>

      {pregunta ? (
        <div key={paso} className="chatbot-enter mt-7 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-salvia">
            Pregunta {paso + 1} de {preguntas.length}
          </p>
          <pregunta.Icon className="mx-auto mt-4 h-12 w-12 text-menta" />
          <h2 className="font-display mt-3 text-2xl font-medium sm:text-4xl">{pregunta.titulo}</h2>
          <div className={`mt-7 grid gap-3 ${pregunta.opciones.length === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-3"}`}>
            {pregunta.opciones.map((opcion) => (
              <button
                key={opcion.valor}
                type="button"
                onClick={() => setRespuestas([...respuestas, opcion.valor])}
                className="rounded-2xl bg-crema px-4 py-5 text-bosque transition duration-200 hover:-translate-y-1 hover:bg-menta focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span className="font-display block text-xl font-medium">{opcion.texto}</span>
                <span className="mt-1 block text-sm text-gray-600">{opcion.detalle}</span>
              </button>
            ))}
          </div>
          {paso > 0 && (
            <button type="button" onClick={() => setRespuestas(respuestas.slice(0, -1))} className="mt-5 min-h-10 text-sm font-semibold text-salvia underline underline-offset-4">
              Volver a la pregunta anterior
            </button>
          )}
        </div>
      ) : (
        resultado &&
        planta && (
          <div className="chatbot-enter mt-7 grid items-center gap-7 md:grid-cols-2">
            <img src={planta.images[0]} alt={planta.name} width={900} height={900} className="aspect-square w-full rounded-3xl bg-estudio object-cover" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-salvia">Tu planta es</p>
              <h2 className="font-display mt-2 text-3xl font-medium sm:text-5xl">{planta.name}</h2>
              <p className="mt-3 text-base leading-7 text-crema/90">{resultado.frase}</p>
              <p className="font-display mt-4 text-2xl font-medium text-menta">{formatPriceLabel(planta.prices)}</p>
              <div className="mt-5 flex flex-wrap gap-3">
                {planta.sizes.length === 0 && planta.prices.length > 0 ? (
                  <button
                    type="button"
                    onClick={() => {
                      add(planta);
                      analytics.addToCart(planta.name, planta.prices[0] ?? 0);
                    }}
                    className="inline-flex min-h-11 items-center gap-2 rounded-full bg-crema px-5 text-sm font-semibold text-bosque transition hover:bg-white"
                  >
                    <CartIcon className="h-4 w-4" />
                    Agregar al carrito
                  </button>
                ) : null}
                <Link to={`/producto/${planta.slug}`} className="inline-flex min-h-11 items-center rounded-full border border-crema/40 px-5 text-sm font-semibold transition hover:bg-crema/10">
                  Ver la planta
                </Link>
                <a
                  href={whatsappUrl(`Hola, Vivero Nativa. Hice el test y me salió ${planta.name}. ¿Está disponible?`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => analytics.whatsappClick("blog_test")}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-menta px-5 text-sm font-semibold text-bosque transition hover:bg-white"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Pedirla por WhatsApp
                </a>
              </div>
              <button type="button" onClick={() => setRespuestas([])} className="mt-5 inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-salvia underline underline-offset-4">
                <RefreshIcon className="h-4 w-4" />
                Repetir el test
              </button>
            </div>
          </div>
        )
      )}
    </section>
  );
}

export default TestPlanta;
