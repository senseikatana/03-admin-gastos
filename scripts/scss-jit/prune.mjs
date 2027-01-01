import { filterSelectorList } from './selectors.mjs'

/** At-rules que nunca se podan. */
const KEEP_ATRULES = new Set([
  'charset',
  'counter-style',
  'font-face',
  'font-feature-values',
  'import',
  'namespace',
  'page',
  'property',
  'viewport',
])

/**
 * Poda el CSS: elimina las reglas cuyas clases/ids no aparecen en el
 * contenido (archivos `.vue`/`.html`).
 *
 * Las capas (`@layer`) no se tocan: ahí vive Tailwind, que ya aplica su
 * propio JIT. El SCSS propio vive sin capas, que es justo lo que se poda.
 */
export function pruneCss(root, ctx) {
  pruneContainer(root, ctx)
  pruneKeyframes(root, ctx)

  return ctx.stats
}

function pruneContainer(container, ctx) {
  container.each((node) => {
    if (node.type === 'rule') {
      pruneRule(node, ctx)
      return
    }

    if (node.type !== 'atrule') return

    const name = node.name.toLowerCase()

    // Las capas (Tailwind) y los at-rules con contenido literal se conservan.
    if (name === 'layer' || KEEP_ATRULES.has(name) || name.endsWith('keyframes')) return
    if (!node.nodes) return

    pruneContainer(node, ctx)

    if (node.nodes.length === 0) {
      node.remove()
      ctx.stats.droppedAtRules += 1
    }
  })
}

function pruneRule(rule, ctx) {
  const kept = filterSelectorList(rule.selector, ctx)

  if (kept === null) {
    rule.remove()
    ctx.stats.droppedRules += 1
    return
  }

  if (kept !== rule.selector) {
    ctx.stats.trimmedRules += 1
    rule.selector = kept
  }
}

/** Elimina las animaciones cuyo nombre no se usa en el contenido. */
function pruneKeyframes(root, ctx) {
  const used = collectAnimationNames(root)

  root.walkAtRules((atRule) => {
    const name = atRule.name.toLowerCase()
    if (!name.endsWith('keyframes')) return

    const animationName = atRule.params.trim().replace(/^['"]|['"]$/g, '')

    if (used.has(animationName)) return

    atRule.remove()
    ctx.stats.droppedAtRules += 1
  })
}

/** Nombres de animación referenciados por las declaraciones conservadas. */
function collectAnimationNames(root) {
  const names = new Set()
  const pattern = /animation(?:-name)?:\s*([^;]+)/g

  root.walkDecls((decl) => {
    if (!decl.prop.toLowerCase().startsWith('animation')) return

    let match = pattern.exec(decl.value)
    while (match) {
      for (const token of match[1].split(/[\s,]+/)) {
        if (token && !/^\d/.test(token) && token !== 'none') names.add(token)
      }
      match = pattern.exec(decl.value)
    }
  })

  return names
}
