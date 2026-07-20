<script setup lang="ts">
import AppButton from '@/components/ui/AppButton.vue';
import AppCard from '@/components/ui/AppCard.vue';
</script>

<template>
  <div class="flex min-h-[50vh] items-center justify-center">
    <AppCard class="max-w-md p-8 text-center">
      <h1 class="text-6xl font-extrabold text-text-primary">404</h1>
      <p class="mt-2 text-lg text-text-secondary">This page drifted into the Void.</p>
      <AppButton :to="{ name: 'home' }" class="mt-6">Go home</AppButton>
    </AppCard>
  </div>
</template>
