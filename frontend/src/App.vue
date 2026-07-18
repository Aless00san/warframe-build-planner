<script setup lang="ts">
import Navbar from '@/components/common/Navbar.vue';
</script>

<template>
  <Navbar />
  <main class="section">
    <div class="container">
      <RouterView />
    </div>
  </main>
</template>

<style scoped>
main {
  padding-top: 1.5rem;
}
</style>
