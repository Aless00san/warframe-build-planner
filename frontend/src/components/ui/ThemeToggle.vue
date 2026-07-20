<script setup lang="ts">
import { PhSun as Sun, PhMoon as Moon } from '@phosphor-icons/vue';
import { useThemeStore } from '@/stores/themeStore';

const theme = useThemeStore();
</script>

<template>
  <button
    type="button"
    class="rounded-lg p-2 text-text-secondary transition-colors hover:bg-bg-tertiary hover:text-text-primary focus-ring"
    aria-label="Toggle theme"
    @click="theme.toggleTheme"
  >
    <Sun v-if="theme.theme === 'dark'" :size="20" weight="bold" />
    <Moon v-else :size="20" weight="bold" />
  </button>
</template>
