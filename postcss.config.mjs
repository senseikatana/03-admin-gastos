import tailwindcss from '@tailwindcss/postcss'

import { scssJit } from './scripts/scss-jit/index.mjs'

export default {
  plugins: [
    // `optimize: false` desactiva la pasada de Lightning CSS de Tailwind:
    // preserva la notación literal oklch/hsla de la paleta en vez de
    // colapsarla a hex. El minificado real lo hace esbuild (ver vite.config.ts).
    tailwindcss({ optimize: false, transformAssetUrls: true }),

    // JIT del SCSS propio: elimina las reglas cuyas clases/ids no aparecen
    // en los `.vue`/`.html`. Se ejecuta después de Tailwind, que ya poda sus
    // utilidades, y no toca las capas (`@layer`), donde vive Tailwind.
    scssJit({
      content: ['./src/**/*.{vue,html}'],
      enabled: process.env.NODE_ENV === 'production',
    }),
  ],
}
