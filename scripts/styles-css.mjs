#!/usr/bin/env node
/**
 * Vuelca el CSS compilado (sin comprimir) para poder leerlo entero.
 *
 * - `bun run styles:css`  → escribe `dist/css/main.expanded.css`
 * - `bun run styles:css -- --print` → lo muestra por stdout
 *
 * La versión minificada/ofuscada es la de producción (`bun run build`).
 */
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import process from 'node:process'

import tailwindcss from '@tailwindcss/postcss'
import postcss from 'postcss'
import * as sass from 'sass'

import { scssJit } from '../build/scss-jit/index.mjs'

const ROOT = resolve(import.meta.dirname, '..')
const ENTRY = resolve(ROOT, 'src/assets/styles/main.scss')
const OUTPUT = resolve(ROOT, 'dist/css/main.expanded.css')

const print = process.argv.includes('--print')

/** Compila el SCSS con Sass en modo expandido (sin `--compressed`). */
function compile() {
  return sass.compile(ENTRY, {
    loadPaths: [resolve(ROOT, 'src/assets/styles'), resolve(ROOT, 'node_modules')],
    style: 'expanded',
  }).css
}

const css = compile()

const result = await postcss([tailwindcss({ optimize: false }), scssJit()]).process(css, {
  from: ENTRY,
})

if (print) {
  console.log(result.css)
} else {
  mkdirSync(dirname(OUTPUT), { recursive: true })
  writeFileSync(OUTPUT, result.css)
  console.log(`written ${OUTPUT.replace(`${ROOT}/`, '')} (${result.css.length} bytes)`)
}
