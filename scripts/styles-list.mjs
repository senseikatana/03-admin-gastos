#!/usr/bin/env node
/**
 * Inventario de estilos disponibles: clases, ids, tags y custom properties
 * definidos por el SCSS, con su origen y si se usan en el contenido.
 *
 *   bun run styles:list            → informe legible
 *   bun run styles:list -- --json  → salida JSON
 *   bun run styles:list -- --used  → solo lo que se usa
 *   bun run styles:list -- --unused→ solo lo que NO se usa (lo que poda el JIT)
 */
import { readFileSync } from 'node:fs'
import { relative, resolve } from 'node:path'
import process from 'node:process'

import postcss from 'postcss'
import * as sass from 'sass'

import { parseSelector } from '../build/scss-jit/selectors.mjs'
import { DEFAULT_CONTENT, findContentFiles, readContent } from '../build/scss-jit/scan.mjs'

const ROOT = resolve(import.meta.dirname, '..')
const ENTRY = resolve(ROOT, 'src/assets/styles/main.scss')
const STYLES_DIR = resolve(ROOT, 'src/assets/styles')

const args = new Set(process.argv.slice(2))
const asJson = args.has('--json')
const onlyUsed = args.has('--used')
const onlyUnused = args.has('--unused')

/** Compila el SCSS con Sass en modo expandido (sin `--compressed`). */
function compileStyles() {
  const source = readFileSync(ENTRY, 'utf8').replace(/@use\s+['"]tailwindcss['"];?/g, '')

  return sass.compileString(source, {
    loadPaths: [STYLES_DIR],
    url: new URL(`file://${ENTRY}`),
    style: 'expanded',
  }).css
}

/** Clases, ids, tags y custom properties definidos por el SCSS compilado. */
function collectTokens(css) {
  const root = postcss.parse(css)
  const classes = new Set()
  const ids = new Set()
  const tags = new Set()
  const properties = new Map()

  root.walkRules((rule) => {
    const parsed = parseSelector(rule.selector)

    for (const name of parsed.classes) classes.add(name)
    for (const name of parsed.ids) ids.add(name)
    for (const name of parsed.tags) tags.add(name.toLowerCase())
  })

  root.walkDecls((decl) => {
    if (!decl.prop.startsWith('--')) return
    properties.set(decl.prop, decl.value)
  })

  return { classes, ids, tags, properties }
}

/** Localiza la definición de un token en los ficheros SCSS. */
function findDefinition(token, prefix) {
  const pattern = new RegExp(`${prefix}${token.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\w-])`)

  for (const file of scssFiles) {
    const lines = readFileSync(file, 'utf8').split('\n')

    for (const [index, line] of lines.entries()) {
      if (pattern.test(line)) return `${relative(ROOT, file)}:${index + 1}`
    }
  }

  return null
}

const scssFiles = await findContentFiles(['src/assets/styles/**/*.scss'])
const { classes, ids, tags, properties } = collectTokens(compileStyles())
const scan = readContent(await findContentFiles(DEFAULT_CONTENT))

const report = {
  classes: [...classes].map((name) => ({
    name,
    used: scan.has(name),
    source: findDefinition(name, '\\.'),
  })),
  ids: [...ids].map((name) => ({
    name,
    used: scan.has(name),
    source: findDefinition(name, '\\#'),
  })),
  tags: [...tags].map((name) => ({
    name,
    used: scan.tags.has(name),
    source: findDefinition(name, ''),
  })),
  properties: [...properties].map(([name, value]) => ({
    name,
    value,
    used: scan.has(name),
  })),
}

if (asJson) {
  console.log(JSON.stringify(report, null, 2))
  process.exit(0)
}

const filter = (entry) => (onlyUsed ? entry.used : onlyUnused ? !entry.used : true)
const mark = (used) => (used ? '✓' : '·')

console.log('CLASES')
for (const entry of report.classes.filter(filter)) {
  console.log(`  ${mark(entry.used)} .${entry.name}${entry.source ? `  ${entry.source}` : ''}`)
}

console.log('\nIDS')
for (const entry of report.ids.filter(filter)) {
  console.log(`  ${mark(entry.used)} #${entry.name}${entry.source ? `  ${entry.source}` : ''}`)
}

console.log('\nTAGS')
for (const entry of report.tags.filter(filter)) {
  console.log(`  ${mark(entry.used)} ${entry.name}`)
}

console.log('\nCUSTOM PROPERTIES')
for (const entry of report.properties.filter(filter)) {
  console.log(`  ✓ ${entry.name}: ${entry.value}`)
}

const unused = [...report.classes, ...report.ids].filter((entry) => !entry.used).length
console.log(`\n${unused} selector(es) sin uso → el JIT los elimina del bundle.`)
