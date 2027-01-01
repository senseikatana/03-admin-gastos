export default {
  plugins: {
    // `optimize: false` desactiva la pasada de Lightning CSS de Tailwind:
    // preserva la notación literal oklch/hsla de la paleta en vez de
    // colapsarla a hex. El minificado real lo hace esbuild (ver vite.config.ts).
    "@tailwindcss/postcss": {
      optimize: false,
    },
  },
};
