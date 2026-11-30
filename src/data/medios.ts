// ============================================================================
//  PROMO DEL MOMENTO
//  Los videos del carrusel están en public/promo (comprimidos para web).
//  Los videos de "Grabado en el vivero" ya no van aquí: salen solos de YouTube.
// ============================================================================

// Carrusel "Promo Navidad: vincas colgantes" (public/promo/lamina-N.mp4).
// La promo se oculta sola de toda la web después de la fecha "hasta".
// Para otra promo: cambia los textos, las láminas y la fecha.
export const promoVincas = {
  hasta: "2026-12-25T23:59:59-05:00", // hora de Lima
  hastaTexto: "Válida hasta el 25 de diciembre o hasta agotar stock",
  titulo: "Vincas colgantes para Navidad",
  detalle:
    "Variegadas o verdes. Lucen en el balcón, la sala, la terraza o una repisa alta, y son un regalo que sigue creciendo todo el año.",
  precios: [
    { cantidad: "1 vinca", precio: 30 },
    { cantidad: "2 vincas", precio: 50 },
  ],
  aviso: "Hasta agotar stock",
  mensaje:
    "Hola, Vivero Nativa. Quiero la promo de Navidad de vincas colgantes. ¿Tienen variegadas y verdes?",
  laminas: [
    "Vincas colgantes a precio de temporada",
    "Variegada o verde: misma promo para las dos",
    "Dónde lucen más: balcón, sala, terraza o repisa alta",
    "Un regalo que sigue creciendo",
    "Cuidado fácil: revisa el sustrato, riego por inmersión y algas marinas",
    "Llega sana y salva: la protegemos con cartón y film",
    "1 vinca S/30, 2 vincas S/50. Pídelas por WhatsApp",
  ],
};

export function promoActiva(ahora: Date = new Date()): boolean {
  return ahora <= new Date(promoVincas.hasta);
}
