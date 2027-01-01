#!/usr/bin/env node
/**
 * Sincroniza `tsconfig.app.json` con los alias de `paths.config.mjs`.
 *
 * Uso:
 *   node scripts/paths.gen.mjs          → escribe el `tsconfig`
 *   node scripts/paths.gen.mjs --check  → falla si el `tsconfig` está desfasado
 */
import { readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { aliases } from '../paths.config.mjs'

const ROOT = fileURLToPath(new URL('..', import.meta.url))
const TSCONFIG = path.join(ROOT, 'tsconfig.app.json')
const CHECK_ONLY = process.argv.includes('--check')

/** Convierte los alias declarados en el formato `paths` de TypeScript. */
function buildPaths() {
  return Object.fromEntries(
    Object.entries(aliases).map(([alias, dir]) => [
      `${alias}/*`,
      [dir === '.' ? './*' : `./${dir}/*`],
    ]),
  )
}

const current = JSON.parse(await readFile(TSCONFIG, 'utf8'))
const next = {
  ...current,
  compilerOptions: {
    ...current.compilerOptions,
    paths: buildPaths(),
  },
}

const serialized = `${JSON.stringify(next, null, 2)}\n`

if (CHECK_ONLY) {
  if (serialized !== await readFile(TSCONFIG, 'utf8')) {
    console.error('tsconfig.app.json desfasado. Ejecuta `bun run paths:gen`.')
    process.exit(1)
  }
  console.log('paths: ok')
} else {
  await writeFile(TSCONFIG, serialized)
  console.log(`written ${path.relative(ROOT, TSCONFIG)}`)
}
