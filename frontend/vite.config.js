import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  base: "/Vision-X/",
  build: {
    chunkSizeWarningLimit: 1400,
  },
  plugins: [
    react(),
    tailwindcss(),
  ],
});