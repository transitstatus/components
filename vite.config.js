import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// `npm run dev` serves the demo, `npm run build` writes dist/index.js and dist/styles.css
export default defineConfig({
  plugins: [react()],
  build: {
    lib: { entry: "src/index.js", formats: ["es"], fileName: "index", cssFileName: "styles" },
    rollupOptions: { external: [/^react($|\/)/] }
  }
});
