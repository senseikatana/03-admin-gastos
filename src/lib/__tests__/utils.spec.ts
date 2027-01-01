import { afterEach, describe, expect, it, vi } from 'vitest'

import { usePrint } from '@/lib/utils'

describe('usePrint', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('imprime data y mensaje con console.log por defecto', () => {
    const data = { total: 42 }
    const log = vi.spyOn(console, 'log').mockImplementation(() => {})
    const { print } = usePrint()

    print(data, 'Resumen')

    expect(log).toHaveBeenCalledWith(data, 'Resumen')
  })

  it('usa el método de consola indicado', () => {
    const data = { total: 42 }
    const error = vi.spyOn(console, 'error').mockImplementation(() => {})
    const { print } = usePrint()

    print(data, 'Falló', 'error')

    expect(error).toHaveBeenCalledWith(data, 'Falló')
  })

  it('muestra el mensaje antes de la tabla de datos', () => {
    const data = [{ total: 42 }]
    const log = vi.spyOn(console, 'log').mockImplementation(() => {})
    const table = vi.spyOn(console, 'table').mockImplementation(() => {})
    const { print } = usePrint()

    print(data, 'Resumen', 'table')

    expect(log).toHaveBeenCalledWith('Resumen')
    expect(table).toHaveBeenCalledWith(data)
  })
})
