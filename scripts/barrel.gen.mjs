#!/usr/bin/env node
/**
 * Genera los barrels (`index.ts`) de `src/` de forma determinista.
 *
 * Un barrel reexporta todo lo que hay en una carpeta para poder importar
 * desde la raíz del módulo (`@/composables`) en lugar de subir con `../../`.
 *
 * Uso:
 *   node scripts/barrel.gen.mjs          → escribe los barrels
 *   node scripts/barrel.gen.mjs --check  → falla si hay diferencias
 */
import { readdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = fileURLToPath(new URL('..', import.meta.url))
const SRC = path.join(ROOT, 'src')
const CHECK_ONLY = process.argv.includes('--check')

const HEADER = '// Generado por scripts/barrel.gen.mjs — no editar a mano.'
const SOURCE_EXTENSIONS = new Set(['.ts', '.vue'])
const EXCLUDED_DIRS = new Set(['assets', '__tests__', 'node_modules'])

/** Lee el contenido de una carpeta: devuelve archivos fuente y subcarpetas. */
async function readDir(dir) {
  const entries = await readdir(dir, { withFileTypes: true })
  const files = []
  const dirs = []

  for (const entry of entries) {
    if (entry.name.startsWith('.')) continue

    if (entry.isDirectory()) {
      if (!EXCLUDED_DIRS.has(entry.name)) dirs.push(entry.name)
      continue
    }

    if (!SOURCE_EXTENSIONS.has(path.extname(entry.name))) continue
    if (entry.name === 'index.ts') continue

    files.push(entry.name)
  }

  return { files: files.sort(), dirs: dirs.sort() }
}

/** ¿El módulo exporta algo con nombre (funciones, tipos, constantes…)? */
function hasNamedExports(content) {
  return /export\s+(?:async\s+)?(?:function|const|let|var|class|type|interface|enum)\b/.test(
    content,
  )
}

/** ¿El módulo tiene exportación por defecto? */
function hasDefaultExport(content) {
  return /export\s+default\b/.test(content)
}

/** Construye las sentencias de reexportación de un archivo. */
function buildExports(fileName, content) {
  const base = path.basename(fileName, path.extname(fileName))

  if (fileName.endsWith('.vue')) {
    return [`export { default as ${base} } from './${fileName}'`]
  }

  const statements = []
  if (hasNamedExports(content)) statements.push(`export * from './${base}'`)
  if (hasDefaultExport(content)) statements.push(`export { default as ${base} } from './${base}'`)

  return statements
}

/** Genera el contenido de un barrel a partir de sus archivos y subbarrels. */
async function buildBarrel(dir) {
  const { files, dirs } = await readDir(dir)
  const statements = []

  for (const fileName of files) {
    const content = await readFile(path.join(dir, fileName), 'utf8')
    statements.push(...buildExports(fileName, content))
  }

  for (const subDir of dirs) {
    const sub = path.join(dir, subDir)
    const { files: subFiles } = await readDir(sub)
    if (subFiles.length > 0) statements.push(`export * from './${subDir}'`)
  }

  return [HEADER, '', ...statements, ''].join('\n')
}

/** Recorre `src/` y escribe un barrel por carpeta con código fuente. */
async function collectBarrels(dir, barrels) {
  const { files, dirs } = await readDir(dir)

  if (files.length > 0) barrels.set(dir, await buildBarrel(dir))

  for (const subDir of dirs) {
    await collectBarrels(path.join(dir, subDir), barrels)
  }
}

const barrels = new Map()
// La raíz de `src` no recibe barrel: reexportaría toda la aplicación.
for (const entry of await readdir(SRC, { withFileTypes: true })) {
  if (entry.isDirectory() && !EXCLUDED_DIRS.has(entry.name)) {
    await collectBarrels(path.join(SRC, entry.name), barrels)
  }
}

let drifted = false

for (const [dir, content] of barrels) {
  const target = path.join(dir, 'index.ts')
  const current = await readFile(target, 'utf8').catch(() => null)

  if (current === content) continue
  drifted = true

  if (CHECK_ONLY) {
    console.error(`barrel desfasado: ${path.relative(ROOT, target)}`)
    continue
  }

  await writeFile(target, content)
  console.log(`written ${path.relative(ROOT, target)}`)
}

if (CHECK_ONLY && drifted) {
  console.error('Barrels desfasados. Ejecuta `bun run barrels:gen`.')
  process.exit(1)
}

if (CHECK_ONLY) console.log('barrels: ok')
