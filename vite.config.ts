import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import vueDevTools from 'vite-plugin-vue-devtools'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    vueJsx(),
    vueDevTools(),
  ],
  css: {
    // Lightning CSS colapsa `hsla()` a hex; se usa PostCSS para que la
    // notación oklch/hsla de la paleta llegue literal al bundle.
    transformer: 'postcss',
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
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
