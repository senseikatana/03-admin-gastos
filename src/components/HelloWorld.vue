<script setup lang="ts">
defineProps<{
  msg: string
}>()
</script>

<template>
  <div class="greetings">
    <h1 class="greetings__title">{{ msg }}</h1>
    <h2 class="greetings__subtitle">
      Has creado con éxito un proyecto con
      <a href="https://vite.dev/" target="_blank" rel="noopener">Vite</a> +
      <a href="https://vuejs.org/" target="_blank" rel="noopener">Vue 3</a>. ¿Y ahora qué?
    </h2>
  </div>
</template>
