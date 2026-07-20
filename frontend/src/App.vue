<script setup lang="ts">
import { onMounted } from 'vue';
import Navbar from '@/components/common/Navbar.vue';
import { useAuthStore } from '@/stores/authStore';
import { useThemeStore } from '@/stores/themeStore';

const auth = useAuthStore();
useThemeStore();

onMounted(() => {
  auth.initialize();
});
</script>

<template>
  <div class="bg-vignette min-h-screen">
    <div class="hex-grid" aria-hidden="true" />
    <Navbar />
    <main class="mx-auto w-full max-w-[1440px] px-4 pb-12 pt-6 md:px-8 lg:px-12">
      <RouterView />
    </main>
  </div>
</template>
