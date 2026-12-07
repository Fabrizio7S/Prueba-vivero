import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Al cambiar de página (p. ej. abrir una planta), empieza desde arriba.
// Si el enlace lleva a una sección (#catalogo, #contacto…), desplaza hasta ella.
function ScrollToTop() {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.slice(1);
      const frame = requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
      return () => cancelAnimationFrame(frame);
    }

    window.scrollTo(0, 0);
  }, [pathname, hash, key]);

  return null;
}

export default ScrollToTop;
