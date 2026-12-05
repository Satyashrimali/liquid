import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath } from 'node:url';

// `npm run dev`   -> serves the playground (index.html)
// `npm run build` -> builds the library into dist/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    lib: {
      entry: fileURLToPath(new URL('./src/index.js', import.meta.url)),
      cssFileName: 'styles',
    },
    rollupOptions: {
      external: ['react', 'react-dom', 'react/jsx-runtime', 'tailwind-merge'],
      // Components use hooks, so Next.js App Router needs them marked as client code.
      output: [
        // ES build: one file per source module (dist/index.js + dist/components/…), so an app's
        // bundler keeps only the components it imports. As a single file, one button pulled in
        // the whole library (package.json "sideEffects" marks every JS module as safe to drop).
        { format: 'es', preserveModules: true, preserveModulesRoot: 'src', entryFileNames: '[name].js', banner: '"use client";' },
        { format: 'cjs', entryFileNames: 'index.cjs', banner: '"use client";' },
      ],
    },
    sourcemap: true,
  },
});
