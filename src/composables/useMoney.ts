import type { Currencies, Locales } from '~/@types/money'

const FALLBACK = '—'

/**
 * Formatea un importe con `Intl.NumberFormat` según el idioma y moneda.
 */
export function useMoney(
  amount: number,
  locale: Locales = 'es-ES',
  currency: Currencies = 'EUR',
): string {
  if (!Number.isFinite(amount)) {
    return FALLBACK
  }

  try {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency,
      maximumFractionDigits: 2,
      minimumFractionDigits: 2,
    }).format(amount)
  } catch (error) {
    if (error instanceof RangeError) {
      return FALLBACK
    }

    throw error
  }
}
