import Color from 'colorjs.io'
import { writeFileSync } from 'node:fs'

// Genera src/assets/styles/chore/_palette.scss con rampas 50→900.
//
// Las rampas de marca se derivan del color base en espacio oklch (perceptual,
// como Tailwind): el shade 500 es el color exacto y el resto varyando
// luminosidad y croma. La rampa `neutral` usa una escalera explícita de
// grises, porque un gris neutro no se deriva de un color de marca.

const STEPS = [
  [50, 0.3, 0.15],
  [100, 0.24, 0.28],
  [200, 0.17, 0.45],
  [300, 0.09, 0.7],
  [400, 0.035, 0.9],
  [500, 0, 1],
  [600, -0.07, 0.97],
  [700, -0.14, 0.9],
  [800, -0.2, 0.8],
  [900, -0.26, 0.7],
]

const RAMPS = {
  primary: { base: '#42b883', label: 'verde Vue' },
  secondary: { base: '#35495e', label: 'azul marino Vue' },
  neutral: {
    label: 'gris azulado',
    hexes: {
      50: '#f8f9fa',
      100: '#f1f3f5',
      200: '#e3e6ea',
      300: '#cfd4da',
      400: '#a9b0b8',
      500: '#6c757d',
      600: '#5a626b',
      700: '#495059',
      800: '#343a40',
      900: '#212529',
    },
  },
  success: { base: '#22c55e', label: 'éxito' },
  danger: { base: '#ef4444', label: 'error' },
  warning: { base: '#f59e0b', label: 'aviso' },
  info: { base: '#3b82f6', label: 'información' },
}

const round = (n, p = 4) => Number(n.toFixed(p))

// Devuelve { hex, oklch, hsla } para un color en espacio sRGB.
function notations(srgb) {
  const hsl = srgb.to('hsl')
  const alpha = round(srgb.alpha ?? 1, 3)
  const hsla =
    hsl.h === undefined || Number.isNaN(hsl.h)
      ? `hsla(0, 0%, ${round(hsl.l, 1)}%, ${alpha})`
      : `hsla(${round(hsl.h, 1)}, ${round(hsl.s, 1)}%, ${round(hsl.l, 1)}%, ${alpha})`

  const oklch = srgb.to('oklch')
  return {
    hex: srgb.toString({ format: 'hex' }),
    oklch: `oklch(${round(oklch.l)} ${round(oklch.c)} ${round(oklch.h, 2)})`,
    hsla,
  }
}

const lines = [
  "@use 'sass:map';",
  '',
  '// Paleta de marca — rampas 50→900 generadas en oklch con respaldo hsla.',
  '// Generado por `bun run palette:gen`; no editar a mano.',
  '//',
  '// El shade 500 es siempre el color de marca exacto; el resto se deriva de él',
  '// variando luminosidad y croma en espacio oklch (perceptual, como Tailwind).',
  '//',
  '// Formato de cada entrada: (hex, oklch, hsla).',
  '//   hex  → color Sass (operaciones de color, fuente de verdad para Tailwind)',
  '//   oklch → cadena literal (notación moderna, no la evalúa Sass)',
  '//   hsla → cadena literal (respaldo para navegadores sin oklch)',
  '',
  '$palette: (',
]

for (const [name, { base, label, hexes }] of Object.entries(RAMPS)) {
  lines.push(`  // ${label}${base ? ` — base ${base}` : ''}`)
  lines.push(`  ${name}: (`)

  if (hexes) {
    for (const [step, hex] of Object.entries(hexes)) {
      const n = notations(new Color(hex).to('srgb').toGamut({ space: 'srgb' }))
      lines.push(`    ${step}: (hex: ${n.hex}, oklch: "${n.oklch}", hsla: "${n.hsla}"),`)
    }
  } else {
    const b = new Color(base).to('oklch')

    for (const [step, dL, cScale] of STEPS) {
      const l = Math.min(0.99, Math.max(0.12, b.l + dL))
      const c = b.c * cScale
      const srgb = new Color('oklch', [l, c, b.h]).to('srgb').toGamut({ space: 'srgb' })
      const n = notations(srgb)
      lines.push(`    ${step}: (hex: ${n.hex}, oklch: "${n.oklch}", hsla: "${n.hsla}"),`)
    }
  }

  lines.push('  ),')
}

lines.push(');', '')
lines.push('/// Accede a un shade de la paleta.')
lines.push("/// $notation: `hex` (color Sass), `oklch` o `hsla` (cadenas CSS).")
lines.push('@function shade($name, $step: 500, $notation: \'hex\') {')
lines.push('  @return map.get($palette, $name, $step, $notation);')
lines.push('}', '')

writeFileSync('src/assets/styles/chore/_palette.scss', lines.join('\n'))
console.log('written src/assets/styles/chore/_palette.scss')
