import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const repositoryName = process.env.GITHUB_REPOSITORY?.split("/")[1];

export default defineConfig({
  // GitHub Pages serves project sites from /<repository-name>/.
  // Locally (and for custom deployments) keep the usual root-relative paths.
  base: process.env.GITHUB_ACTIONS && repositoryName ? `/${repositoryName}/` : "/",
  build: {
    // The A-Frame runtime is intentionally isolated in the lazy VR experience chunk.
    chunkSizeWarningLimit: 1400,
  },
  plugins: [
    react(),
    tailwindcss(),
  ],
});
