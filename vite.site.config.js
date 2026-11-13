import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// `npm run build:site` -> builds the docs site (index.html + playground/) into dist-site/
// Used by Vercel; the library build stays in vite.config.js.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: { outDir: 'dist-site', emptyOutDir: true },
});
