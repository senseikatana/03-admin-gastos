<script setup lang="ts">
import { computed, ref } from 'vue'

import { useMoney } from '@/composables/useMoney'

interface Category {
  name: string
  share: number
  color: string
}

const CATEGORIES: Category[] = [
  { name: 'Alimentación', share: 30, color: 'var(--color-primary-500)' },
  { name: 'Transporte', share: 15, color: 'var(--color-info-500)' },
  { name: 'Ocio', share: 10, color: 'var(--color-warning-500)' },
  { name: 'Ahorro', share: 20, color: 'var(--color-success-500)' },
]

const MIN_BUDGET = 600
const MAX_BUDGET = 5000
const STEP = 50

const budget = ref(1500)

const assigned = computed(() => CATEGORIES.reduce((total, category) => total + category.share, 0))
const leftoverShare = computed(() => 100 - assigned.value)

const allocations = computed(() =>
  CATEGORIES.map((category) => ({
    ...category,
    amount: (budget.value * category.share) / 100,
  })),
)

const leftover = computed(
  () => budget.value - allocations.value.reduce((sum, item) => sum + item.amount, 0),
)

/** Gradiente cónico del anillo: cada categoría ocupa su porcentaje. */
const ring = computed(() => {
  const stops: string[] = []
  let cursor = 0

  for (const category of CATEGORIES) {
    stops.push(`${category.color} ${cursor}% ${cursor + category.share}%`)
    cursor += category.share
  }

  stops.push(`var(--color-border) ${cursor}% 100%`)

  return `conic-gradient(${stops.join(', ')})`
})

const format = (amount: number) => useMoney(amount)
</script>

<template>
  <div class="planner">
    <div class="planner__control">
      <label class="planner__label" for="planner-budget">Presupuesto mensual</label>
      <input
        id="planner-budget"
        v-model.number="budget"
        class="planner__range"
        type="range"
        name="budget"
        :min="MIN_BUDGET"
        :max="MAX_BUDGET"
        :step="STEP"
      />
      <output class="planner__value" for="planner-budget">{{ format(budget) }}</output>
    </div>

    <div class="planner__summary">
      <div class="planner__ring" :style="{ background: ring }" aria-hidden="true">
        <div class="planner__ring-hole">
          <span class="planner__ring-label">Sin asignar</span>
          <span class="planner__ring-value">{{ format(leftover) }}</span>
        </div>
      </div>

      <ul class="planner__list">
        <li v-for="category in allocations" :key="category.name" class="planner__item">
          <span
            class="planner__swatch"
            :style="{ background: category.color }"
            aria-hidden="true"
          />
          <span class="planner__name">{{ category.name }}</span>
          <span class="planner__share">{{ category.share }} %</span>
          <span class="planner__amount">{{ format(category.amount) }}</span>
        </li>
        <li class="planner__item planner__item--muted">
          <span class="planner__swatch" aria-hidden="true" />
          <span class="planner__name">Resto sin categoría</span>
          <span class="planner__share">{{ leftoverShare }} %</span>
          <span class="planner__amount">{{ format(leftover) }}</span>
        </li>
      </ul>
    </div>
  </div>
</template>
