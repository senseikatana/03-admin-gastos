<script setup lang="ts">
import { computed, ref } from 'vue'

import { useMoney } from '@/composables/useMoney'

interface Transaction {
  name: string
  category: string
  amount: number
}

interface Preview {
  label: string
  total: number
  delta: string
  series: number[]
  items: Transaction[]
}

const PREVIEWS = {
  gastos: {
    label: 'Gastos',
    total: 742.35,
    delta: '-12 % vs. mes anterior',
    series: [42, 68, 55, 84, 63, 90, 74],
    items: [
      { name: 'Supermercado', category: 'Alimentación', amount: 86.4 },
      { name: 'Abono transporte', category: 'Transporte', amount: 54.9 },
      { name: 'Cena con el equipo', category: 'Ocio', amount: 38.5 },
    ],
  },
  ingresos: {
    label: 'Ingresos',
    total: 2450,
    delta: '+4 % vs. mes anterior',
    series: [72, 66, 80, 74, 92, 85, 97],
    items: [
      { name: 'Nómina', category: 'Ingreso', amount: 2100 },
      { name: 'Factura freelance', category: 'Ingreso', amount: 250 },
      { name: 'Intereses', category: 'Ingreso', amount: 100 },
    ],
  },
  balance: {
    label: 'Balance',
    total: 1707.65,
    delta: '+18 % ahorrado',
    series: [58, 64, 61, 78, 82, 88, 93],
    items: [
      { name: 'Ahorro mensual', category: 'Objetivo', amount: 1000 },
      { name: 'Fondo de emergencia', category: 'Objetivo', amount: 457.65 },
      { name: 'Plan de gastos', category: 'Resto', amount: 250 },
    ],
  },
} satisfies Record<string, Preview>

type PreviewKey = keyof typeof PREVIEWS

const VIEWS: PreviewKey[] = ['gastos', 'ingresos', 'balance']

const activeKey = ref<PreviewKey>('gastos')
const preview = computed(() => PREVIEWS[activeKey.value])
const peak = computed(() => Math.max(...preview.value.series))

const format = (amount: number) => useMoney(amount)

/** Altura de cada barra del mini gráfico, en porcentaje del máximo. */
function barHeight(value: number): string {
  return `${Math.round((value / peak.value) * 100)}%`
}
</script>

<template>
  <div class="preview">
    <div class="preview__chrome" aria-hidden="true">
      <span class="preview__dot" />
      <span class="preview__dot" />
      <span class="preview__dot" />
      <span class="preview__chrome-title">control-de-gastos.app</span>
    </div>

    <div class="preview__body">
      <div class="preview__total">
        <p class="preview__total-label">{{ preview.label }} del mes</p>
        <p class="preview__total-value" aria-live="polite">{{ format(preview.total) }}</p>
        <p class="preview__total-delta">{{ preview.delta }}</p>
      </div>

      <div class="preview__tabs" role="group" aria-label="Vista del resumen">
        <button
          v-for="key in VIEWS"
          :key="key"
          class="preview__tab"
          type="button"
          :aria-pressed="key === activeKey"
          @click="activeKey = key"
        >
          {{ PREVIEWS[key].label }}
        </button>
      </div>

      <div class="preview__chart" aria-hidden="true">
        <span
          v-for="(value, index) in preview.series"
          :key="index"
          class="preview__bar"
          :style="{ height: barHeight(value) }"
        />
      </div>

      <ul class="preview__list">
        <li v-for="item in preview.items" :key="item.name" class="preview__item">
          <span class="preview__item-name">{{ item.name }}</span>
          <span class="preview__item-category">{{ item.category }}</span>
          <span class="preview__item-amount">{{ format(item.amount) }}</span>
        </li>
      </ul>
    </div>
  </div>
</template>
