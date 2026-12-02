# Vivero Nativa — v2

Web de Vivero Nativa hecha con React, TypeScript, Vite y Tailwind CSS, con prerenderizado estático y SEO por producto.

## Cómo ejecutarla

```bash
npm install
npm run dev
```

Abre `http://localhost:5173`. Para generar la versión de producción (incluye prerender y `sitemap.xml` en `dist/`):

```bash
npm run build
```

## Estructura de la portada

1. **Portada (`Hero`)**: plantas destacadas pasando frente al nombre `NATIVA`.
2. **Más vendidos (`BestSellers`)**: top de ventas configurable en `src/data/plantas.ts`.
3. **Catálogo (`CatalogSection`)**: plantas fotografiadas con filtros por categoría, búsqueda (`?q=`), paginación y lista de precios de macetas, sustratos, líquidos y parantes.
4. **Contacto (`ContactSection`)**: WhatsApp, ubicación en Lurín y redes sociales.
5. **Carrito (`CartDrawer`)**: persiste en `localStorage` y envía el pedido armado a WhatsApp.

## Cambios comunes

| Quiero… | Archivo / comando |
| --- | --- |
| Cambiar las plantas "más vendidas" | `src/data/plantas.ts` (`masVendidos`) |
| Cambiar las plantas de la portada | `src/components/home/Hero.tsx` (`DESTACADAS`) |
| Agregar o editar fotos de plantas | Guardar en `public/Web/<slug>-<numero>-<vista>.webp` y ejecutar `npm run fotos` |
| Actualizar precios y textos desde Excel | Guardar CSV en `recursos/catalogo-excel.csv` y ejecutar `npm run excel` |
| Teléfono, dirección, horario, redes y SEO | `src/config/vivero.ts` |
