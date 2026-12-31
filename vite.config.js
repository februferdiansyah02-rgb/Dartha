import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { viteSingleFile } from "vite-plugin-singlefile";

// "npm run build:satu-file" menghasilkan satu file HTML yang bisa langsung dibuka.
export default defineConfig(({ mode }) => ({
  envPrefix: ["VITE_", "NEXT_PUBLIC_"],
  plugins: [react(), tailwindcss(), mode === "single" && viteSingleFile()],
  build: { outDir: mode === "single" ? "dist-single" : "dist" },
  server: {
    proxy: {
      "/api": "http://localhost:3001",
    },
  },
}));
