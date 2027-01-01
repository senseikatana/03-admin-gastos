import { fileURLToPath, URL } from 'node:url'

import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import { defineConfig } from 'vite'

import { aliases } from './paths.config.mjs'
import { scssJitRefresh } from './scripts/scss-jit/index.mjs'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    vueJsx(),
    // El CSS depende del contenido (`.vue`/`.html`): hay que repodarlo cuando cambia.
    scssJitRefresh(),
  ],
  css: {
    // Lightning CSS colapsa `hsla()` a hex; se usa PostCSS para que la
    // notación oklch/hsla de la paleta llegue literal al bundle.
    transformer: 'postcss',
  },
  resolve: {
    // Los alias viven en `paths.config.mjs` (fuente única) y se replican en
    // `tsconfig.app.json` con `bun run paths:gen`.
    alias: Object.fromEntries(
      Object.entries(aliases).map(([alias, dir]) => [
        alias,
        fileURLToPath(new URL(dir, import.meta.url)),
      ]),
    ),
    tsconfigPaths: true,
  },
  build: {
    // esbuild minifica sin reescribir la notación de color (hsla/oklch)
    cssMinify: 'esbuild',
    rollupOptions: {
      output: {
        // La hoja principal se emite como assets/main.css
        assetFileNames: (assetInfo) => {
          const names = assetInfo.names ?? []
          return names.some((name) => name.endsWith('.css'))
            ? 'assets/main.css'
            : 'assets/[name]-[hash][extname]'
        },
      },
    },
  },
})
