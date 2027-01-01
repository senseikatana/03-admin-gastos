/**
 * Única fuente de verdad de los alias de importación.
 *
 * Consumidores:
 *  - `vite.config.ts` → `resolve.alias` (bundler).
 *  - `scripts/paths.gen.mjs` → `compilerOptions.paths` de `tsconfig.app.json`
 *    (TypeScript, editor y Volar).
 *
 * Para añadir un alias basta con declararlo aquí y ejecutar
 * `bun run paths:gen`: el `tsconfig` y el bundler quedan sincronizados.
 */
export const aliases = {
  /** Raíz del código de la aplicación. */
  '@': 'src',
  /** Raíz del proyecto (configuraciones, scripts, tipos compartidos). */
  '~': '.',
}
