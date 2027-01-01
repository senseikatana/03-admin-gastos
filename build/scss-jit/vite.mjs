import { DEFAULT_CONTENT, findContentFiles } from './scan.mjs'

/**
 * Plugin de Vite para el modo desarrollo.
 *
 * El JIT del SCSS depende del contenido (`.vue`/`.html`): cuando cambia un
 * archivo de contenido hay que repodar el CSS. Vite no lo sabe (el CSS no
 * importa a los `.vue`), así que se invalidan los módulos de estilo y Vite
 * notifica el cambio por HMR, igual que hace Tailwind con su contenido.
 *
 * @param {object} options
 * @param {string[]} options.content Archivos de contenido que se vigilan.
 */
export function scssJitRefresh(options = {}) {
  const { content = DEFAULT_CONTENT } = options

  return {
    name: 'scss-jit:refresh',

    async configureServer(server) {
      const contentFiles = new Set(await findContentFiles(content))

      server.watcher.add(content)

      const refresh = (file) => {
        if (file.endsWith('.vue') || file.endsWith('.html')) contentFiles.add(file)
        if (!contentFiles.has(file)) return

        let invalidated = 0

        for (const [style, modules] of server.moduleGraph.fileToModulesMap) {
          if (!style.endsWith('.scss')) continue

          for (const module of modules) {
            server.moduleGraph.invalidateModule(module)
            invalidated += 1
          }
        }

        if (process.env.DEBUG_SCSS_JIT) {
          console.log(`[scss-jit] ${file} → ${invalidated} módulo(s) de estilo invalidado(s)`)
        }
      }

      server.watcher.on('change', refresh)
      server.watcher.on('add', refresh)
      server.watcher.on('unlink', (file) => contentFiles.delete(file))
    },
  }
}
