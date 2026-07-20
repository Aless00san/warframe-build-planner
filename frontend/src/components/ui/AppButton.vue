<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router';

withDefaults(
  defineProps<{
    variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
    size?: 'sm' | 'md' | 'lg';
    type?: 'button' | 'submit' | 'reset';
    disabled?: boolean;
    to?: RouteLocationRaw;
  }>(),
  {
    variant: 'primary',
    size: 'md',
    type: 'button',
    disabled: false,
    to: undefined,
  }
);

const emit = defineEmits<{
  click: [event: MouseEvent];
}>();

const baseClasses =
  'inline-flex items-center justify-center gap-2 rounded-md font-semibold transition-all duration-150 focus-ring disabled:cursor-not-allowed disabled:opacity-50';

const variantClasses: Record<string, string> = {
  primary:
    'bg-accent-blue text-white hover:bg-accent-blue-hover hover:-translate-y-0.5 shadow-sm hover:shadow-md',
  secondary:
    'bg-transparent border border-border text-text-primary hover:bg-bg-tertiary hover:border-border-focus',
  ghost: 'bg-transparent text-text-secondary hover:text-text-primary hover:bg-bg-tertiary',
  danger: 'bg-accent-red text-white hover:opacity-90 hover:-translate-y-0.5',
};

const sizeClasses: Record<string, string> = {
  sm: 'px-3 py-1.5 text-xs',
  md: 'px-4 py-2 text-sm',
  lg: 'px-6 py-3 text-base',
};
</script>

<template>
  <RouterLink
    v-if="to"
    :to="to"
    :class="[baseClasses, variantClasses[variant], sizeClasses[size]]"
    @click="emit('click', $event)"
  >
    <slot />
  </RouterLink>
  <button
    v-else
    :type="type"
    :disabled="disabled"
    :class="[baseClasses, variantClasses[variant], sizeClasses[size]]"
    @click="emit('click', $event)"
  >
    <slot />
  </button>
</template>
