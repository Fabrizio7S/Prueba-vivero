// Función de Vercel: GET /api/youtube → últimos videos del canal de YouTube en JSON.
// Lee el feed público (RSS) del canal: no necesita clave de API ni contraseña.
// Vercel guarda la respuesta 30 minutos en caché, así que un video nuevo
// aparece en la web como máximo media hora después de subirlo a YouTube.
// Con `npm run dev` la misma lectura la hace vite.config.ts.

// ID del canal @ViveroNativa (no cambia aunque cambie el @).
export const CANAL_ID = "UC3kHwCoPcWQp-xPn-9zmdKg";

export interface VideoYouTube {
  id: string;
  titulo: string;
  fecha: string; // ISO
  url: string;
}

const decodificar = (t: string) =>
  t
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");

export async function leerCanal(canalId = CANAL_ID): Promise<VideoYouTube[]> {
  const res = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${canalId}`);
  if (!res.ok) throw new Error(`YouTube respondió ${res.status}`);
  const xml = await res.text();

  return [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map(([, e]) => {
    const id = e.match(/<yt:videoId>([^<]+)/)?.[1] ?? "";
    return {
      id,
      titulo: decodificar(e.match(/<title>([^<]+)/)?.[1] ?? ""),
      fecha: e.match(/<published>([^<]+)/)?.[1] ?? "",
      // Los videos del canal son Shorts: este enlace abre el reproductor vertical.
      url: `https://www.youtube.com/shorts/${id}`,
    };
  });
}

export async function GET(): Promise<Response> {
  try {
    const videos = await leerCanal();
    return Response.json(videos, {
      headers: { "Cache-Control": "public, s-maxage=1800, stale-while-revalidate=86400" },
    });
  } catch {
    return Response.json([], { status: 502 });
  }
}
