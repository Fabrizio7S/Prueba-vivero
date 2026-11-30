import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { leerCanal } from "./api/youtube.ts";

// Con `npm run dev` también responde /api/youtube (en Vercel lo hace api/youtube.ts).
function youtubeLocal(): Plugin {
  return {
    name: "youtube-local",
    configureServer(server) {
      server.middlewares.use("/api/youtube", async (_req, res) => {
        res.setHeader("Content-Type", "application/json");
        try {
          res.end(JSON.stringify(await leerCanal()));
        } catch {
          res.statusCode = 502;
          res.end("[]");
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), youtubeLocal()],
  build: { emptyOutDir: false },
});
