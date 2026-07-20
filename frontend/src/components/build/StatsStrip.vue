<script setup lang="ts">
import { computed } from 'vue';

export interface StatItem {
  label: string;
  value: string | number;
  highlight?: boolean;
}

const props = withDefaults(
  defineProps<{
    stats?: StatItem[];
    orientation?: 'vertical' | 'horizontal';
    size?: 'sm' | 'md';
  }>(),
  {
    stats: () => [],
    orientation: 'vertical',
    size: 'md',
  }
);

const defaultStats: StatItem[] = [
  { label: 'Armor', value: '—' },
  { label: 'Health', value: '—' },
  { label: 'Shields', value: '—' },
  { label: 'Energy', value: '—' },
  { label: 'Strength', value: '—' },
  { label: 'Duration', value: '—' },
  { label: 'Range', value: '—' },
  { label: 'Efficiency', value: '—' },
];

const displayStats = computed(() => (props.stats.length > 0 ? props.stats : defaultStats));
</script>

<template>
  <div
    class="flex rounded-lg border border-border bg-bg-tertiary/40 p-2"
    :class="orientation === 'horizontal' ? 'flex-row gap-3 overflow-x-auto' : 'flex-col gap-1.5'"
  >
    <div
      v-for="(stat, index) in displayStats"
      :key="`${stat.label}-${index}`"
      class="flex"
      :class="
        orientation === 'horizontal'
          ? 'flex-col items-center'
          : 'items-center justify-between gap-3'
      "
    >
      <span class="text-[10px] uppercase tracking-wider text-text-tertiary">{{ stat.label }}</span>
      <span
        class="font-semibold tabular-nums"
        :class="[
          stat.highlight ? 'text-accent-gold' : 'text-text-primary',
          size === 'sm' ? 'text-xs' : 'text-sm',
        ]"
      >
        {{ stat.value }}
      </span>
    </div>
  </div>
</template>
