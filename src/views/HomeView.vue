<script setup lang="ts">
import { RouterLink } from 'vue-router'

import AppPreview from '@/components/home/AppPreview.vue'
import BudgetPlanner from '@/components/home/BudgetPlanner.vue'

interface StackItem {
  tag: string
  name: string
  text: string
}

const STACK: StackItem[] = [
  {
    tag: 'SFC',
    name: 'Vue 3 + Vite',
    text: 'Single File Components con script setup, estilos scoped y recarga instantánea.',
  },
  {
    tag: 'API',
    name: 'Composition API',
    text: 'Refs, computed y watch para modelar la lógica de cada vista.',
  },
  {
    tag: 'ST',
    name: 'Pinia',
    text: 'Store central con gastos, presupuesto y categorías tipados.',
  },
  {
    tag: 'R',
    name: 'Vue Router',
    text: 'Rutas anidadas, guardas de navegación y carga perezosa por vista.',
  },
  {
    tag: 'UI',
    name: 'Vuetify',
    text: 'Formularios, tablas y diálogos Material listos para producción.',
  },
  {
    tag: 'FB',
    name: 'Firebase',
    text: 'Auth, Firestore y hosting con reglas de seguridad por documento.',
  },
  {
    tag: 'CMP',
    name: 'Composables',
    text: 'useMoney, useGastos y useFiltros: lógica encapsulada y reutilizable.',
  },
  {
    tag: 'REST',
    name: 'APIs REST',
    text: 'CRUD con fetch, estado de carga y errores controlados.',
  },
  {
    tag: 'MEVN',
    name: 'MEVN',
    text: 'MongoDB, Express, Vue y Node conectados de extremo a extremo.',
  },
]

interface Feature {
  number: string
  title: string
  text: string
}

const FEATURES: Feature[] = [
  {
    number: '01',
    title: 'Presupuesto en 3 pasos',
    text: 'Define el importe, reparte por categorías y valida antes de guardar.',
  },
  {
    number: '02',
    title: 'Gastos con etiqueta',
    text: 'Cada movimiento guarda importe, categoría, fecha y nota.',
  },
  {
    number: '03',
    title: 'Resumen que se entiende',
    text: 'Balance, tarjetas y gráficos con los datos del propio store.',
  },
  {
    number: '04',
    title: 'Pensado para móvil y teclado',
    text: 'Controles accesibles, foco visible y modo oscuro nativo.',
  },
]

const STATS = [
  { value: '9', label: 'tecnologías' },
  { value: '47', label: 'lecciones' },
  { value: '5', label: 'proyectos reales' },
]
</script>

<template>
  <main id="main-content" class="home" tabindex="-1">
    <!-- ── Hero ─────────────────────────────────────────────────────────── -->
    <section class="home-hero">
      <div class="home-hero__glow home-hero__glow--one" aria-hidden="true" />
      <div class="home-hero__glow home-hero__glow--two" aria-hidden="true" />

      <div class="home-hero__inner">
        <div class="home-hero__copy">
          <p class="home-hero__eyebrow">Módulo 05 · Proyecto real con Vite y Vue</p>
          <h1 class="home-hero__title">Control de Gastos</h1>
          <p class="home-hero__lead">
            Aplicación real para llevar tus gastos, presupuesto y ahorro bajo control. Construida
            paso a paso con Vue 3, Composition API, Pinia, Vue Router, Vuetify, Firebase,
            composables y APIs REST.
          </p>

          <div class="home-hero__actions">
            <RouterLink class="btn btn--primary" to="/about">Ver el proyecto</RouterLink>
            <a class="btn btn--outline" href="#planificador">Probar el planificador</a>
          </div>

          <dl class="home-hero__stats">
            <div v-for="stat in STATS" :key="stat.label" class="home-hero__stat">
              <dt class="home-hero__stat-label">{{ stat.label }}</dt>
              <dd class="home-hero__stat-value">{{ stat.value }}</dd>
            </div>
          </dl>
        </div>

        <div class="home-hero__visual">
          <AppPreview />
        </div>
      </div>
    </section>

    <!-- ── Stack ────────────────────────────────────────────────────────── -->
    <section class="home-section home-section--stack" aria-labelledby="home-stack-title">
      <header class="home-section__header">
        <p class="home-section__eyebrow">El stack</p>
        <h2 id="home-stack-title" class="home-section__title">Nueve piezas, una sola app</h2>
        <p class="home-section__lead">
          Cada lección añade una pieza al proyecto: la UI nace con Vue y SFC, los datos viajan con
          Pinia y las APIs, y Firebase cierra el circuito con autenticación.
        </p>
      </header>

      <ul class="home-stack">
        <li v-for="item in STACK" :key="item.name" class="home-stack__item">
          <span class="home-stack__tag" aria-hidden="true">{{ item.tag }}</span>
          <h3 class="home-stack__name">{{ item.name }}</h3>
          <p class="home-stack__text">{{ item.text }}</p>
        </li>
      </ul>
    </section>

    <!-- ── Planificador + características ───────────────────────────────── -->
    <section
      id="planificador"
      class="home-section home-section--planner"
      aria-labelledby="home-planner-title"
    >
      <div class="home-planner">
        <header class="home-section__header">
          <p class="home-section__eyebrow">Interacción real</p>
          <h2 id="home-planner-title" class="home-section__title">Reparte tu presupuesto</h2>
          <p class="home-section__lead">
            El mismo cálculo que usa la app, en vivo: mueve el importe y observa cómo se reparten
            las categorías y cuánto queda libre.
          </p>
        </header>

        <BudgetPlanner />
      </div>

      <ul class="home-features">
        <li v-for="feature in FEATURES" :key="feature.number" class="home-features__item">
          <span class="home-features__number" aria-hidden="true">{{ feature.number }}</span>
          <h3 class="home-features__title">{{ feature.title }}</h3>
          <p class="home-features__text">{{ feature.text }}</p>
        </li>
      </ul>
    </section>

    <!-- ── Cierre ───────────────────────────────────────────────────────── -->
    <section class="home-cta" aria-labelledby="home-cta-title">
      <h2 id="home-cta-title" class="home-cta__title">
        Empieza por el presupuesto y termina con tu app completa
      </h2>
      <p class="home-cta__text">
        Cada concepto del curso se aplica al mismo proyecto: nada de ejemplos sueltos.
      </p>
      <div class="home-cta__actions">
        <RouterLink class="btn btn--primary" to="/about">Sobre el proyecto</RouterLink>
        <a class="btn btn--outline" href="#planificador">Volver al planificador</a>
      </div>
    </section>
  </main>
</template>
