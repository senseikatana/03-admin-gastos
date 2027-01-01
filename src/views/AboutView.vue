<script setup lang="ts">
import { RouterLink } from 'vue-router'

const STACK = [
  'Vue 3 + Vite',
  'Composition API',
  'Pinia',
  'Vue Router',
  'Vuetify',
  'Firebase',
  'Composables',
  'APIs REST',
  'MEVN',
]
</script>

<template>
  <main id="main-content" class="about" tabindex="-1">
    <div class="about__inner">
      <p class="about__eyebrow">Módulo 05 · Proyecto real</p>
      <h1 class="about__title">Control de Gastos</h1>
      <p class="about__lead">
        La aplicación que construyes durante el módulo: un gestor de gastos con
        presupuesto por categorías, resumen mensual y persistencia en la nube.
      </p>

      <h2 class="about__subtitle">Con qué la construyes</h2>
      <ul class="about__list">
        <li v-for="item in STACK" :key="item" class="about__item">{{ item }}</li>
      </ul>

      <RouterLink class="btn btn--primary" to="/">Volver al inicio</RouterLink>
    </div>
  </main>
</template>
