import { readFileSync } from 'node:fs'

import { glob } from 'tinyglobby'

/**
 * Archivos de contenido que revelan qué clases/ids se usan realmente.
 * Equivalente al `content` de Tailwind, pero para el SCSS propio.
 */
export const DEFAULT_CONTENT = ['index.html', 'src/**/*.vue', 'src/**/*.html']

/** Escapa un token para usarlo dentro de una expresión regular. */
function escapeRegExp(token) {
  return token.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

/** Expresión que detecta un token como palabra completa. */
function tokenPattern(token) {
  return new RegExp(`(^|[^\\w-])${escapeRegExp(token)}(?![\\w-])`)
}

/** Localiza los archivos de contenido. */
export function findContentFiles(patterns = DEFAULT_CONTENT, cwd = process.cwd()) {
  return glob(patterns, { cwd, absolute: true })
}

/**
 * Lee los archivos de contenido y devuelve el "haystack" textual junto con
 * los helpers para consultar el uso de un token.
 *
 * La búsqueda es textual a propósito (como en Tailwind): cubre clases
 * estáticas, clases dinámicas (`:class="'is-active'"`) y cualquier mención
 * en el marcado. Puede sobre-estimar el uso (nunca sub-estimarlo), que es el
 * lado seguro: una clase de más solo ocupa unos bytes.
 */
export function readContent(files) {
  const chunks = []

  for (const file of files) {
    try {
      chunks.push(readFileSync(file, 'utf8'))
    } catch {
      // Archivo inaccesible: se ignora.
    }
  }

  const text = chunks.join('\n')
  const tags = collectTags(text)
  const cache = new Map()

  return {
    files,
    text,
    tags,
    /** ¿El token aparece en el contenido? */
    has(token) {
      if (!token) return false
      let pattern = cache.get(token)
      if (!pattern) {
        pattern = tokenPattern(token)
        cache.set(token, pattern)
      }
      return pattern.test(text)
    },
  }
}

/** Tags HTML usados en el contenido (solo informativo). */
export function collectTags(text) {
  const tags = new Set()
  const pattern = /<\/?([a-zA-Z][\w-]*)/g
  let match = pattern.exec(text)

  while (match) {
    tags.add(match[1].toLowerCase())
    match = pattern.exec(text)
  }

  return tags
}
