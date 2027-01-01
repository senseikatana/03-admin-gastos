<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
import HelloWorld from './components/HelloWorld.vue'
</script>

<template>
  <a class="skip-link" href="#main-content">Saltar al contenido principal</a>

  <header class="site-header">
    <img
      alt="Control de Gastos"
      class="site-header__logo"
      src="@/assets/logo.svg"
      width="125"
      height="125"
    />

    <div class="site-header__wrapper">
      <HelloWorld msg="Control de Gastos" />

      <nav class="site-nav" aria-label="Navegación principal">
        <RouterLink class="site-nav__link" to="/">Inicio</RouterLink>
        <RouterLink class="site-nav__link" to="/about">Acerca de</RouterLink>
      </nav>
    </div>
  </header>

  <RouterView />
</template>
