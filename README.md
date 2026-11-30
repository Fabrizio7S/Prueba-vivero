# Vivero Nativa — v2

Versión nueva de la web de Vivero Nativa (React + TypeScript + Vite + Tailwind CSS).
Es una propuesta aparte; la web publicada sigue siendo `C:\Users\leonm\vivero`.

## Cómo verla

```
cd C:\Users\leonm\OneDrive\Documentos\vivero-v2
npm run dev
```

Abre http://localhost:5173. Para la versión final: `npm run build` (queda en `dist/`).
Se sube a Vercel igual que la web actual; Vercel detecta Vite y la carpeta `api/` solo.

## Orden de la página

1. **Portada**: pasan las plantas más pedidas (y otras destacadas) delante del nombre NATIVA.
2. **Catálogo**: las 54 plantas con buscador, filtros y ficha de cada una.
3. **Promo del momento**: carrusel de videos. Se oculta sola después de su fecha.
4. **Más en el vivero**: flores, frutales, macetas, sustratos… con foto por categoría y precios.
5. **Grabado en el vivero**: los últimos videos del canal de YouTube, automáticos.
6. **Envíos** y **Visítanos**.

## Cambiar cosas comunes

| Quiero… | Archivo |
| --- | --- |
| Cambiar las plantas "más pedidas" | `src/data/plantas.ts` (`masVendidos`): cambia la portada y las etiquetas del catálogo |
| Agregar otras plantas a la portada | `src/components/Hero.tsx` (`DESTACADAS`) |
| Cambiar la promo o su fecha de fin | `src/data/medios.ts` (`hasta` y `hastaTexto`) y los videos en `public/promo/` |
| Teléfono, dirección, horario, redes | `src/config/vivero.ts` |
| Foto de una categoría de "Más en el vivero" | Reemplaza el archivo en `public/categorias/` con el mismo nombre |
| Precios | El Excel → `src/data/inventario.ts` (igual que en la web actual) |

## Videos de YouTube (automático)

`api/youtube.ts` lee el feed público del canal @ViveroNativa (sin contraseñas ni claves).
Cuando suben un video nuevo a YouTube, aparece en la web en máximo 30 minutos.
Si YouTube no responde, la web muestra la última lista guardada en `src/components/Reels.tsx`.

## Carpetas que puedes borrar

`recursos/` y `_to_delete/` (pruebas y archivos viejos).
