import { defineConfig } from 'vite';

export default defineConfig({
  build: { outDir: 'dist', emptyOutDir: false, target: 'esnext' },
  preview: { port: 5302, strictPort: true },
});
