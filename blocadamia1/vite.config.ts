import path from "path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  build: {
    outDir: "dist",
  },
  server: {
    open: true,
  },
  plugins: [
    react(),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./frontend"),
      "@telegram-apps/bridge": path.resolve(__dirname, "./frontend/shims/telegram-bridge.ts"),
      buffer: 'buffer',
      util: 'util',
    },
  },
  optimizeDeps: {
    esbuildOptions: {
      define: {
        global: 'globalThis',
      },
      inject: [path.resolve(__dirname, './frontend/shims/esbuild-globals.js')],
    },
    include: ['buffer', 'util'],
  },
});
