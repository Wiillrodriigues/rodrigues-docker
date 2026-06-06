import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  
  return {
    // Configuração dinâmica:
    // Se for fazer o build para o GitHub Pages (production), usa "/meu-portfolio/".
    // Se estiver a programar localmente (development), usa a raiz limpa "/".
    base: mode === "production" ? "/meu-portfolio/" : "/", 
    plugins: [react(), tailwindcss()],
    server: {
      open: true,
      host: true, 
      proxy: {
        "/api": {
          target: "http://localhost:5000",
          changeOrigin: true,
          secure: true,
        },
      },
    },
  };
});