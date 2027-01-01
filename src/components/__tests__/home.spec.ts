import { describe, expect, it } from 'vitest'

import { mount } from '@vue/test-utils'

import AppPreview from '@/components/home/AppPreview.vue'
import BudgetPlanner from '@/components/home/BudgetPlanner.vue'
import { useMoney } from '@/composables/useMoney'

describe('useMoney', () => {
  it('formatea importes con el formato local', () => {
    expect(useMoney(1234.5)).toBe('1234,50\u00A0\u20AC')
  })

  it('devuelve el fallback para importes no finitos', () => {
    expect(useMoney(Number.NaN)).toBe('—')
    expect(useMoney(Number.POSITIVE_INFINITY)).toBe('—')
  })

  it('devuelve el fallback si Intl rechaza la configuración', () => {
    expect(useMoney(1234.5, 'en_US' as never)).toBe('—')
  })
})

describe('AppPreview', () => {
  it('cambia de vista al pulsar una pestaña', async () => {
    const wrapper = mount(AppPreview)

    expect(wrapper.find('.preview__total-value').text()).toContain('742,35\u00A0\u20AC')

    const ingresos = wrapper.findAll('.preview__tab').find((tab) => tab.text() === 'Ingresos')

    expect(ingresos).toBeDefined()

    await ingresos?.trigger('click')

    expect(wrapper.find('.preview__total-value').text()).toContain('2450,00\u00A0\u20AC')
    expect(ingresos?.attributes('aria-pressed')).toBe('true')
  })
})

describe('BudgetPlanner', () => {
  it('reparte el presupuesto y deja el resto sin asignar', async () => {
    const wrapper = mount(BudgetPlanner)

    expect(wrapper.find('.planner__value').text()).toBe('1500,00\u00A0\u20AC')
    expect(wrapper.find('.planner__ring-value').text()).toBe('375,00\u00A0\u20AC')

    await wrapper.find('input[type="range"]').setValue('3000')

    expect(wrapper.find('.planner__value').text()).toBe('3000,00\u00A0\u20AC')
    expect(wrapper.find('.planner__ring-value').text()).toBe('750,00\u00A0\u20AC')
  })
})
