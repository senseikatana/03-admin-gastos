<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'

const NAV = [
  { to: '/', label: 'Inicio' },
  { to: '/about', label: 'Sobre el proyecto' },
]
</script>

<template>
  <div class="app-shell">
    <a class="skip-link" href="#main-content">Saltar al contenido</a>

    <header class="app-shell__header">
      <div class="app-shell__bar">
        <RouterLink class="app-shell__brand" to="/">
          <span class="app-shell__mark" aria-hidden="true">€</span>
          <span class="app-shell__brand-text">Control de Gastos</span>
        </RouterLink>

        <nav class="app-shell__nav" aria-label="Navegación principal">
          <RouterLink
            v-for="item in NAV"
            :key="item.to"
            class="app-shell__link"
            :to="item.to"
          >
            {{ item.label }}
          </RouterLink>
        </nav>
      </div>
    </header>

    <RouterView />

    <footer class="app-shell__footer">
      <p class="app-shell__footer-text">
        Control de Gastos · módulo de Vue 3 con Vite, Composition API, Pinia, Vue Router,
        Vuetify y Firebase.
      </p>
    </footer>
  </div>
</template>
