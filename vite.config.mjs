import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, posix, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import cssInjectedByJsPlugin from 'vite-plugin-css-injected-by-js';

const root = fileURLToPath(new URL('.', import.meta.url));
const manifestPath = resolve(root, 'manifest.json');
const manifest = readFileSync(manifestPath, 'utf8');
const entryFile = `tracker-${JSON.parse(manifest).version}.js`;

export default defineConfig({
  plugins: [
    react(),
    cssInjectedByJsPlugin(),
    {
      name: 'sillytavern-extension',
      enforce: 'pre',
      resolveId(source, importer) {
        if (!importer || !source.startsWith('.')) return;
        const directory = relative(root, dirname(importer)).split(sep).join('/');
        const target = posix.join(directory, source);
        if (target.startsWith('../')) {
          // The deployed entry is in dist/, one level below the extension root.
          return { id: `sillytavern:${target}`, external: true };
        }
      },
      writeBundle() {
        const current = readFileSync(manifestPath, 'utf8');
        const updated = current.replace(/("js"\s*:\s*)"[^"]*"/, `$1"dist/${entryFile}"`);
        if (updated !== current) writeFileSync(manifestPath, updated);
      },
    },
  ],
  define: { 'process.env.NODE_ENV': JSON.stringify('production') },
  build: {
    rolldownOptions: {
      output: {
        chunkFileNames: '[name]-[hash].js',
        paths: id => id.startsWith('sillytavern:') ? `../${id.slice('sillytavern:'.length)}` : id,
      },
    },
    lib: {
      entry: 'src/extension.js',
      formats: ['es'],
      fileName: () => entryFile,
    },
  },
});
