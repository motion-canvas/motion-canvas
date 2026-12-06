import preact from '@preact/preset-vite';
import {defineConfig} from 'vite';

export default defineConfig({
  build: {
    // Vite 7 raised the default browser target; keep the Vite 4-6 one.
    target: ['es2020', 'edge88', 'firefox78', 'chrome87', 'safari14'],
    lib: {
      entry: 'src/main.tsx',
      formats: ['es'],
      fileName: 'main',
      // Vite 6+ names library CSS after the package; the docs load style.css.
      cssFileName: 'style',
    },
    outDir: '../docs/static/editor',
  },
  plugins: [preact()],
});
