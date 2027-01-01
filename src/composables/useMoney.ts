/**
 * Formateo de moneda con `Intl.NumberFormat`.
 *
 * Se usa `Intl` en lugar de `toFixed` para respetar el formato local
 * (separador de miles, símbolo de euro y decimales) sin escribir a mano
 * ningún patrón.
 */
const FORMATTERS = new Map<string, Intl.NumberFormat>()

/** Devuelve (y cachea) el formateador para el idioma y moneda indicados. */
function formatter(locale: string, currency: string): Intl.NumberFormat {
  const key = `${locale}:${currency}`

  let cached = FORMATTERS.get(key)

  if (!cached) {
    cached = new Intl.NumberFormat(locale, { style: 'currency', currency })
    FORMATTERS.set(key, cached)
  }

  return cached
}

/**
 * Composable de formato monetario.
 *
 * @example
 * const { format } = useMoney()
 * format(1234.5) // "1234,50 €"
 */
export function useMoney(locale = 'es-ES', currency = 'EUR') {
  return {
    format: (value: number): string => formatter(locale, currency).format(value),
  }
}
