import Cabecera from "./components/Cabecera.tsx";
import Hero from "./components/Hero.tsx";
import Promo from "./components/Promo.tsx";
import Catalogo from "./components/Catalogo.tsx";
import Reels from "./components/Reels.tsx";
import Envios from "./components/Envios.tsx";
import Visita from "./components/Visita.tsx";
import Pie from "./components/Pie.tsx";
import BotonWhatsApp from "./components/BotonWhatsApp.tsx";
import PaginaPlanta from "./components/PaginaPlanta.tsx";
import Creditos from "./components/Creditos.tsx";
import Carrito, { AvisoAgregado } from "./components/Carrito.tsx";
import { CartProvider } from "./lib/carrito.tsx";
import { ir, rutaPlanta, useRuta } from "./lib/ruta.ts";
import type { Plant } from "./types/plant.ts";

export default function App() {
  const ruta = useRuta();
  const slug = ruta.match(/^\/planta\/([\w-]+)\/?$/)?.[1];
  const verPlanta = (p: Plant) => ir(rutaPlanta(p.slug));

  return (
    <CartProvider>
      <Cabecera />
      <main>
        {slug ? (
          <PaginaPlanta slug={slug} />
        ) : ruta.replace(/\/$/, "") === "/creditos" ? (
          <Creditos />
        ) : (
          <>
            <Hero onVerPlanta={verPlanta} />
            <Catalogo />
            <Promo />
            <Reels />
            <Envios />
            <Visita />
          </>
        )}
      </main>
      <Pie />
      <BotonWhatsApp oculto={Boolean(slug)} />
      <AvisoAgregado />
      <Carrito />
    </CartProvider>
  );
}
