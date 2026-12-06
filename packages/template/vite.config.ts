import markdown from '@motion-canvas/internal/vite/markdown-literals';
import preact from '@preact/preset-vite';
import {defineConfig} from 'vite';
import ffmpeg from '../ffmpeg/server';
import motionCanvas from '../vite-plugin/src/main';

export default defineConfig({
  resolve: {
    alias: [
      {
        find: '@motion-canvas/ui',
        replacement: '@motion-canvas/ui/src/main.tsx',
      },
      {
        find: '@motion-canvas/2d/editor',
        replacement: '@motion-canvas/2d/src/editor',
      },
      {
        find: '@motion-canvas/ffmpeg/lib/client',
        replacement: '@motion-canvas/ffmpeg/client',
      },
      {
        find: /@motion-canvas\/2d(\/lib)?/,
        replacement: '@motion-canvas/2d/src/lib',
      },
      {find: '@motion-canvas/core', replacement: '@motion-canvas/core/src'},
    ],
  },
  plugins: [
    markdown(),
    preact({
      include: [
        /packages\/ui\/src\/(.*)\.tsx?$/,
        /packages\/2d\/src\/editor\/(.*)\.tsx?$/,
      ],
      // Since 2.10 `include` only scopes the Preact JSX transform when Babel is
      // on; otherwise the Motion Canvas JSX runtime is used for editor files.
      babel: {},
    }),
    motionCanvas({
      buildForEditor: true,
    }),
    ffmpeg(),
    {
      // @preact/preset-vite 2.10+ pre-bundles `preact`, which the Motion Canvas
      // plugin excludes. Drop it from `include` so the two don't conflict.
      name: 'keep-preact-excluded',
      config(config) {
        if (config.optimizeDeps?.include) {
          config.optimizeDeps.include = config.optimizeDeps.include.filter(
            id => id !== 'preact',
          );
        }
      },
    },
  ],
  build: {
    minify: false,
    rollupOptions: {
      output: {
        entryFileNames: '[name].js',
      },
    },
  },
});
