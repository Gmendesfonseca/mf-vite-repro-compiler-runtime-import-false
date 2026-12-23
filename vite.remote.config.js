import { federation } from '@module-federation/vite';
import { defineConfig } from 'vite';

const shared = { singleton: true, requiredVersion: '^19.2.0', ...(process.env.FALLBACK ? {} : { import: false }) };

export default defineConfig({
  base: '/remote/',
  plugins: [
    federation({
      name: 'remote',
      filename: 'remoteEntry.js',
      dts: false,
      exposes: { './Remote': './src/Remote.js' },
      shared: { react: shared, 'react-dom': shared },
    }),
  ],
  build: { outDir: 'dist/remote', target: 'esnext', rollupOptions: { input: 'src/Remote.js' } },
});
