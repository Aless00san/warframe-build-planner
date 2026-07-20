<script setup lang="ts">
withDefaults(
  defineProps<{
    variant?: 'blue' | 'gold' | 'ghost' | 'green' | 'red';
    size?: 'sm' | 'md';
  }>(),
  {
    variant: 'ghost',
    size: 'sm',
  }
);

const variantClasses: Record<string, string> = {
  blue: 'bg-accent-blue-subtle text-accent-blue border border-accent-blue/20',
  gold: 'bg-accent-gold-subtle text-accent-gold border border-accent-gold/20',
  ghost: 'bg-bg-tertiary text-text-secondary border border-transparent',
  green: 'bg-green-500/15 text-green-600 border border-green-500/20',
  red: 'bg-red-500/15 text-red-500 border border-red-500/20',
};

const sizeClasses: Record<string, string> = {
  sm: 'px-2 py-0.5 text-[11px]',
  md: 'px-2.5 py-1 text-xs',
};
</script>

<template>
  <span
    :class="[
      'inline-flex items-center gap-1 rounded-full font-semibold uppercase tracking-wide',
      variantClasses[variant],
      sizeClasses[size],
    ]"
  >
    <slot />
  </span>
</template>
