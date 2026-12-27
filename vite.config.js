import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// `npm run build` writes dist/index.js, dist/charts.js (no React) and dist/styles.css.
// Every component keeps its own file, so that apps only get the ones they use.
const library = {
  lib: { entry: { index: "src/index.js", charts: "src/charts.js" }, formats: ["es"], cssFileName: "styles" },
  rollupOptions: {
    external: [/^react($|\/)/],
    output: { preserveModules: true, preserveModulesRoot: "src" }
  }
};

// `npm run build:demo` writes the demo as a website, which is what Cloudflare Pages serves.
const demo = {
  outDir: "dist-demo",
  rollupOptions: { input: ["index.html", "demo/plain.html"] }
};

export default defineConfig(({ mode }) => ({
  plugins: [react()],
  build: mode === "demo" ? demo : library
}));
