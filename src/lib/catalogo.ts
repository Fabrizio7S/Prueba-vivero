// Arma el catálogo de la web juntando:
//   data/inventario.ts (Excel: precios y textos) + data/plantas.ts (qué plantas
//   se muestran y textos de respaldo) + data/fotos.ts (fotos).
// No hace falta editar este archivo para agregar o cambiar plantas.

import { fotosPorPlanta } from "../data/fotos.ts";
import { inventario } from "../data/inventario.ts";
import { masVendidos, plantas } from "../data/plantas.ts";
import type { ItemInventario, Plant, PlantaDatos, PlantSize } from "../types/plant.ts";

const normalizar = (texto: string) =>
  texto
    .toLocaleLowerCase("es")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();

const porNombre = new Map(inventario.map((item) => [normalizar(item.nombre), item]));

// Productos del Excel que corresponden a una planta de la web.
function itemsDelExcel(planta: PlantaDatos): ItemInventario[] {
  const nombres = planta.nombresEnInventario ?? [planta.nombre];
  return nombres
    .map((nombre) => porNombre.get(normalizar(nombre)))
    .filter((item) => item !== undefined);
}

// Plantas de data/plantas.ts que no se encontraron en el Excel (aviso al compilar).
export const sinExcel: string[] = [];
// Plantas con precio manual distinto al del Excel (aviso al compilar).
export const precioManualDistinto: string[] = [];

// Nombres de tamaño por defecto, según cuántos precios tenga la planta.
const TAMANOS: Record<number, string[]> = {
  2: ["Pequeño", "Grande"],
  3: ["Pequeño", "Mediano", "Grande"],
  4: ["Pequeño", "Mediano", "Grande", "Extra grande"],
};

function tamanos(precios: number[], nombres?: string[]): PlantSize[] {
  if (precios.length < 2) return [];
  const etiquetas =
    nombres?.length === precios.length
      ? nombres
      : (TAMANOS[precios.length] ?? precios.map((_, i) => `Tamaño ${i + 1}`));
  return precios.map((price, i) => ({ label: etiquetas[i], price }));
}

// Plantas con fotos propias del vivero, en el orden de data/plantas.ts.
const fotografiadas: Plant[] = plantas
  .map((planta): Plant => {
    const items = itemsDelExcel(planta);
    if (items.length === 0) sinExcel.push(planta.nombre);
    const excel = items[0];

    const preciosExcel = [...new Set(items.flatMap((item) => item.precios))].sort((a, b) => a - b);
    const prices = planta.precios ? [...planta.precios].sort((a, b) => a - b) : preciosExcel;
    if (planta.precios && prices.join() !== preciosExcel.join()) {
      precioManualDistinto.push(`${planta.nombre} (web ${prices.join("/")}, Excel ${preciosExcel.join("/")})`);
    }
    const nombresTamano = !planta.precios && items.length === 1 ? excel?.tamanos : undefined;

    return {
      slug: planta.slug,
      name: planta.nombre,
      category: excel?.categoria ?? planta.categoria,
      prices,
      sizes: tamanos(prices, nombresTamano),
      images: fotosPorPlanta[planta.slug] ?? [],
      shipsNationwide: planta.envioNacional ?? true,
      scientificName: excel?.nombreCientifico,
      description: excel?.descripcion ?? planta.descripcion,
      light: excel?.luz ?? planta.luz,
      watering: excel?.riego ?? planta.riego,
      height: excel?.altura,
      careTips: excel?.cuidados ?? [],
    };
  })
  .filter((plant) => plant.images.length > 0);

// Productos del Excel que no son plantas (macetas, sustratos, líquidos, parantes):
// se muestran como lista de precios.
const yaIncluidos = new Set(fotografiadas.map((p) => normalizar(p.name)));
for (const planta of plantas) for (const nombre of planta.nombresEnInventario ?? []) yaIncluidos.add(normalizar(nombre));
const slugDe = (t: string) => normalizar(t).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const NO_PLANTAS = ["Macetas", "Sustratos y abonos", "Líquidos", "Parantes"];

const productos: Plant[] = inventario
  .filter((i) => !yaIncluidos.has(normalizar(i.nombre)) && NO_PLANTAS.includes(i.categoria ?? ""))
  .map((i): Plant => {
    const categoria = i.categoria!;
    const prices = [...i.precios].sort((a, b) => a - b);
    return {
      slug: slugDe(i.nombre),
      name: i.nombre,
      category: categoria,
      prices,
      sizes: tamanos(prices, i.tamanos),
      images: [],
      shipsNationwide: true,
      scientificName: i.nombreCientifico,
      description: i.descripcion ?? "Pregúntanos por WhatsApp por medidas, colores y disponibilidad.",
      light: i.luz ?? "",
      watering: i.riego ?? "",
      height: i.altura,
      careTips: i.cuidados ?? [],
      esProducto: true,
    };
  });

// Todo el catálogo: primero las plantas fotografiadas en el vivero, luego los demás productos.
export const catalogo: Plant[] = [...fotografiadas, ...productos];

// Top de ventas en su orden (solo las que se muestran en la web).
export const bestSellers: Plant[] = masVendidos
  .map((slug) => catalogo.find((plant) => plant.slug === slug))
  .filter((plant) => plant !== undefined);

// Categorías con al menos un producto, en este orden (las nuevas del Excel van al final).
const ORDEN_CATEGORIAS = ["Interior", "Flores y exterior", "Palmeras", "Frutales", "Aromáticas", "Macetas", "Sustratos y abonos", "Líquidos", "Parantes"];
export const categories: string[] = [...new Set(catalogo.map((plant) => plant.category))].sort(
  (a, b) => (ORDEN_CATEGORIAS.indexOf(a) + 1 || 99) - (ORDEN_CATEGORIAS.indexOf(b) + 1 || 99),
);

// Rutas de fotos que existen de verdad (las de data/fotos.ts): sirve para no mostrar
// ni listar en el sitemap imágenes del blog cuya foto aún no se ha subido.
const fotosDisponibles = new Set(catalogo.flatMap((plant) => plant.images));
export const fotoExiste = (ruta: string | undefined): ruta is string =>
  ruta !== undefined && fotosDisponibles.has(ruta);

export function findPlant(slug: string | undefined): Plant | undefined {
  return catalogo.find((plant) => plant.slug === slug);
}
