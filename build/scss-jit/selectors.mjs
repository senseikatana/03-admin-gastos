import selectorParser from 'postcss-selector-parser'

/**
 * Analiza un selector complejo y devuelve sus clases, ids y tags.
 * Las clases e ids se recogen también dentro de pseudo-clases
 * funcionales (`:not(.foo)`, `:is(.a, .b)`).
 */
export function parseSelector(selector) {
  const parsed = { classes: [], ids: [], tags: [] }

  try {
    selectorParser((root) => {
      root.walk((node) => {
        if (node.type === 'class') parsed.classes.push(node.value)
        else if (node.type === 'id') parsed.ids.push(node.value)
        else if (node.type === 'tag') parsed.tags.push(node.value)
      })
    }).processSync(selector)
  } catch {
    // Selector no parseable: se conserva tal cual (no se poda nada).
  }

  return parsed
}

/**
 * Indica si un selector complejo puede llegar a aplicarse.
 *
 * - Sin clases ni ids (reglas de elemento: `body`, `a`, `*`): se conservan.
 * - Con clases o ids: vive si alguna de ellas se usa en el contenido.
 */
export function isSelectorLive(selector, ctx) {
  const { classes, ids, tags } = parseSelector(selector)

  if (classes.length === 0 && ids.length === 0) {
    if (!ctx.pruneElementSelectors) return true
    return tags.some((tag) => ctx.hasTag(tag))
  }

  return classes.some((name) => ctx.has(name)) || ids.some((name) => ctx.has(name))
}

/**
 * Filtra una lista de selectores, conservando solo los que pueden aplicarse.
 * Devuelve `null` si ninguno sobrevive.
 */
export function filterSelectorList(selectorList, ctx) {
  const selectors = splitSelectorList(selectorList)
  const kept = selectors.filter((selector) => isSelectorLive(selector, ctx))

  return kept.length === 0 ? null : kept.join(', ')
}

/** Divide una lista de selectores respetando paréntesis y comillas. */
function splitSelectorList(selectorList) {
  const selectors = []
  let depth = 0
  let quote = null
  let current = ''

  for (const char of selectorList) {
    if (quote) {
      current += char
      if (char === quote) quote = null
      continue
    }

    if (char === '"' || char === "'") {
      quote = char
      current += char
      continue
    }

    if (char === '(') depth += 1
    if (char === ')') depth -= 1

    if (char === ',' && depth === 0) {
      selectors.push(current.trim())
      current = ''
      continue
    }

    current += char
  }

  if (current.trim()) selectors.push(current.trim())

  return selectors
}
