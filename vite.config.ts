import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { viteSingleFile } from 'vite-plugin-singlefile';
import { copyFileSync, existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

export default defineConfig({
  base: './',
  plugins: [
    react(),
    tailwindcss(),
    viteSingleFile(),
    {
      name: 'copy-offline-html-to-project-root',
      writeBundle() {
        const source = resolve('dist/index.html');
        const destination = resolve('Nagad_Certificate_Generator_Offline.html');

        if (
          !existsSync(destination) ||
          !readFileSync(source).equals(readFileSync(destination))
        ) {
          copyFileSync(source, destination);
        }
      },
    },
  ],
  build: {
    target: 'es2020',
    chunkSizeWarningLimit: 5000,
  },
});
