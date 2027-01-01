import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

type PrintMethod = keyof Pick<Console, 'log' | 'error' | 'table' | 'warn'>

/**
 * Envía datos y mensaje a la consola.
 *
 * @example
 * const { print } = usePrint()
 * print({ total: 42 }, 'Resumen')
 */
export function usePrint() {
  const print = (data: unknown, msg: string, method: PrintMethod = 'log') => {
    switch (method) {
      case 'log':
        console.log(data, msg)
        return
      case 'error':
        console.error(data, msg)
        return
      case 'table':
        console.log(msg)
        console.table(data)
        return
      case 'warn':
        console.warn(data, msg)
        return
      default:
        throw new TypeError(`Invalid console method: ${String(method)}`)
    }
  }

  return { print }
}
