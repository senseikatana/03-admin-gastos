<template>
  <div class="welcome-item">
    <span class="welcome-item__icon" aria-hidden="true">
      <slot name="icon"></slot>
    </span>
    <div class="welcome-item__details">
      <h2 class="welcome-item__title">
        <slot name="heading"></slot>
      </h2>
      <slot></slot>
    </div>
  </div>
</template>
