import { statSync } from 'node:fs'

import { pruneCss } from './prune.mjs'
import { DEFAULT_CONTENT, findContentFiles, readContent } from './scan.mjs'

/**
 * Plugin de PostCSS que aplica el JIT al SCSS propio del proyecto.
 *
 * Se ejecuta después de Tailwind: Tailwind ya hace su propio JIT sobre las
 * utilidades, aquí se poda el CSS propio (que no está en capas).
 *
 * @param {object} options
 * @param {string[]} options.content             Archivos que revelan el uso real.
 * @param {boolean} options.pruneElementSelectors Poda también reglas de elemento.
 * @param {boolean} options.enabled               Permite desactivar la poda.
 * @param {(stats: object) => void} options.report Callback con el resumen.
 */
export function scssJit(options = {}) {
  const {
    content = DEFAULT_CONTENT,
    pruneElementSelectors = false,
    enabled = true,
    report = null,
  } = options

  let cache = null

  /** Escanea el contenido reutilizando el resultado si no ha cambiado. */
  async function getScan(patterns) {
    const files = await findContentFiles(patterns)
    const stamp = files.map(stampOf).join('|')

    if (cache && cache.stamp === stamp) return cache.scan

    const scan = readContent(files)
    cache = { stamp, scan }

    return scan
  }

  return {
    postcssPlugin: 'postcss-scss-jit',

    async Once(root) {
      if (!enabled) return

      const scan = await getScan(content)
      const ctx = {
        has: scan.has,
        hasTag: (tag) => scan.tags.has(tag),
        pruneElementSelectors,
        stats: { droppedRules: 0, trimmedRules: 0, droppedAtRules: 0 },
      }

      pruneCss(root, ctx)

      if (report) report(ctx.stats)
    },
  }
}

/** Marca temporal de un fichero (para detectar cambios). */
function stampOf(file) {
  try {
    return `${file}:${statSync(file).mtimeMs}`
  } catch {
    return file
  }
}
