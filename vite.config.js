import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// `npm run dev` serves the demo, `npm run build` writes dist/index.js, dist/charts.js (no React) and dist/styles.css.
// Every component keeps its own file, so that apps only get the ones they use.
export default defineConfig({
  plugins: [react()],
  build: {
    lib: { entry: { index: "src/index.js", charts: "src/charts.js" }, formats: ["es"], cssFileName: "styles" },
    rollupOptions: {
      external: [/^react($|\/)/],
      output: { preserveModules: true, preserveModulesRoot: "src" }
    }
  }
});
