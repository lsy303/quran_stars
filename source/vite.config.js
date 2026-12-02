import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";

// mode "mock": نسخة محلية للتجربة بدون Firebase (npm run mock)
export default defineConfig(({ mode }) => ({
  base: `./`,
  plugins: [react()],
  resolve: {
    alias:
      mode === `mock`
        ? [{ find: /^(\.\.?\/)+backend$/, replacement: path.resolve(import.meta.dirname, `src/backend.mock.js`) }]
        : [],
  },
}));
