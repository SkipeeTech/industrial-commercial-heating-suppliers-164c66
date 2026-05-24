import { defineConfig } from "vite";
import path from "path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { visualizer } from "rollup-plugin-visualizer";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    process.env.ANALYZE === "true" &&
      visualizer({
        filename: "dist/stats.html",
        gzipSize: true,
        brotliSize: true,
        open: false,
        template: "treemap",
      }),
  ].filter(Boolean),
  build: {
    rollupOptions: {
      output: {
        /** Merge slider-related section code to avoid many tiny carousel chunks. */
        manualChunks(id) {
          const norm = id.split("\\").join("/");
          if (
            norm.includes("/slider-images/") ||
            norm.includes("/slider-testimonials/")
          ) {
            return "section-sliders";
          }
          return undefined;
        },
      },
    },
  },
  resolve: {
    alias: {
      // Alias @ to the src directory
      '@': path.resolve(__dirname, './src'),
    },
  },
})
