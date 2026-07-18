<script setup lang="ts"></script>

<template>
  <div class="has-text-centered mt-6">
    <h1 class="title">404</h1>
    <p class="subtitle">Page not found.</p>
    <RouterLink :to="{ name: 'home' }" class="button is-primary">Go home</RouterLink>
  </div>
</template>
