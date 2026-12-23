// Ícono de cada categoría del catálogo (todas en el verde de la marca). Una categoría nueva usa la hoja.

import type { ReactNode } from "react";

const dibujos: Record<string, { color: string; trazos: ReactNode }> = {
  Todas: {
    color: "bg-[#e8ece2] text-bosque",
    trazos: (
      <>
        <rect x="3.5" y="3.5" width="7" height="7" rx="2" />
        <rect x="13.5" y="3.5" width="7" height="7" rx="2" />
        <rect x="3.5" y="13.5" width="7" height="7" rx="2" />
        <rect x="13.5" y="13.5" width="7" height="7" rx="2" />
      </>
    ),
  },
  // Sillón: plantas para dentro de casa.
  Interior: {
    color: "bg-[#e8ece2] text-bosque",
    trazos: (
      <>
        <path d="M5 11V7.5A2.5 2.5 0 0 1 7.5 5h9A2.5 2.5 0 0 1 19 7.5V11" />
        <path d="M3 13a2 2 0 0 1 4 0v1h10v-1a2 2 0 0 1 4 0v4a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1Z" />
        <path d="M6 18v2M18 18v2" />
      </>
    ),
  },
  "Flores y exterior": {
    color: "bg-[#e8ece2] text-bosque",
    trazos: (
      <>
        <circle cx="12" cy="12" r="2.5" />
        <path d="M12 9.5C9 7 9.500 3 12 3s3 4 0 6.500ZM14.500 12c2.500-3 6.500-2.500 6.500 0s-4 3-6.500 0ZM12 14.500c3 2.500 2.500 6.500 0 6.500s-3-4 0-6.500ZM9.500 12c-2.500 3-6.500 2.500-6.500 0s4-3 6.500 0Z" />
      </>
    ),
  },
  Palmeras: {
    color: "bg-[#e8ece2] text-bosque",
    trazos: (
      <>
        <path d="M12 9c1.500 4 1.500 8 .5 12M8 21h9" />
        <path d="M12 9C10 5.500 6 5 3 8M12 9c2-3.500 6-4 9-1M12 9C9 8 6 10 5.500 13.500M12 9c3-1 6 1 6.500 4.500M12 9c-.5-3 .5-5 3-6" />
      </>
    ),
  },
  Frutales: {
    color: "bg-[#e8ece2] text-bosque",
    trazos: (
      <>
        <path d="M12 8c-2-2-7-1.500-7 4 0 4 2.500 8 4.500 8 1 0 1.500-.5 2.500-.5s1.500.5 2.500.5c2 0 4.500-4 4.500-8 0-5.500-5-6-7-4Z" />
        <path d="M12 8c0-2.500 1-4 3-5" />
      </>
    ),
  },
  // Taza humeante: hierbas para infusiones y cocina.
  Aromáticas: {
    color: "bg-[#e8ece2] text-bosque",
    trazos: (
      <>
        <path d="M4 11h13v4a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5ZM17 12h1.500a2.500 2.500 0 0 1 0 5H16.500" />
        <path d="M8 3c-1.500 2 1.500 3 0 5M12.500 3c-1.500 2 1.500 3 0 5" />
      </>
    ),
  },
  Macetas: {
    color: "bg-[#e8ece2] text-bosque",
    trazos: (
      <>
        <path d="M4 7h16v3H4zM6 10l1.500 10h9L18 10" />
      </>
    ),
  },
  // Saco con hoja.
  "Sustratos y abonos": {
    color: "bg-[#e8ece2] text-bosque",
    trazos: (
      <>
        <path d="M7 3h10l-1.500 3c3 2.500 4.500 6 4.500 9.500 0 3.500-1.500 5.500-4 5.500H8c-2.500 0-4-2-4-5.500C4 12 5.500 8.500 8.500 6ZM8.500 6h7" />
        <path d="M9.500 16.500c0-3 2-5 5.500-5 0 3.500-2 5-5.500 5Zm0 0L12 14" />
      </>
    ),
  },
  // Atomizador.
  Líquidos: {
    color: "bg-[#e8ece2] text-bosque",
    trazos: (
      <>
        <path d="M8 11h7l1 3v6a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1v-6ZM9.500 11V7h4v4M9.500 7V4h6l1 3h-3" />
        <path d="M19.500 4h1M19.500 7.500l1 .5M19.500 1.800l1-.5" />
      </>
    ),
  },
  // Tutor con la planta amarrada.
  Parantes: {
    color: "bg-[#e8ece2] text-bosque",
    trazos: (
      <>
        <path d="M12 2v20M8 22h8" />
        <path d="M12 8c-4 0-5.500-2-5.500-4C10 4 12 5.500 12 8ZM12 14c4 0 5.500-2 5.500-4-3.500 0-5.500 1.500-5.500 4Z" />
        <path d="M10 17.500h4" />
      </>
    ),
  },
};

const porDefecto = {
  color: "bg-[#e8ece2] text-bosque",
  trazos: <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10ZM2 21c0-3 1.85-5.36 5.08-6" />,
};

export function iconoDeCategoria(categoria: string) {
  return dibujos[categoria] ?? porDefecto;
}
