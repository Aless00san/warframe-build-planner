<script setup lang="ts">
export interface ModSlotData {
  uniqueName?: string;
  name?: string;
  rank?: number;
  imageUrl?: string;
  polarity?: string;
}

const props = withDefaults(
  defineProps<{
    rows?: number;
    cols?: number;
    topRowSlots?: number;
    slots?: ModSlotData[];
    arcaneCount?: number;
    arcanePosition?: 'bottom' | 'right';
    size?: 'sm' | 'md' | 'lg';
    interactive?: boolean;
  }>(),
  {
    rows: 3,
    cols: 5,
    topRowSlots: 0,
    slots: () => [],
    arcaneCount: 2,
    arcanePosition: 'bottom',
    size: 'md',
    interactive: false,
  }
);

const emit = defineEmits<{
  slotClick: [index: number];
  arcaneClick: [index: number];
}>();

import { computed } from 'vue';

const sizeClasses = {
  sm: 'w-6 h-6 text-[8px]',
  md: 'w-8 h-8 text-[10px]',
  lg: 'w-12 h-12 text-xs',
};

const gapClasses = {
  sm: 'gap-0.5',
  md: 'gap-1',
  lg: 'gap-1.5',
};

const topRowPositions = computed(() => {
  const positions: { row: number; col: number; index: number }[] = [];
  if (props.topRowSlots <= 0) return positions;

  // Center the special slots over the main grid.
  // For 2 slots on a 4-col grid: Aura at col 2, Exilus at col 3.
  // For 1 slot: place it on the right (weapon Exilus).
  if (props.topRowSlots === 1) {
    positions.push({ row: 0, col: props.cols, index: 0 });
  } else {
    const startCol = Math.floor((props.cols - props.topRowSlots) / 2) + 1;
    for (let i = 0; i < props.topRowSlots; i += 1) {
      positions.push({ row: 0, col: startCol + i, index: i });
    }
  }
  return positions;
});

const mainSlotPositions = computed(() => {
  const positions: { row: number; col: number; index: number }[] = [];
  const offset = props.topRowSlots;
  for (let row = 1; row <= props.rows; row += 1) {
    for (let col = 1; col <= props.cols; col += 1) {
      positions.push({ row, col, index: offset + (row - 1) * props.cols + (col - 1) });
    }
  }
  return positions;
});

function getSlot(index: number): ModSlotData | undefined {
  return props.slots[index];
}

function polarityColor(polarity?: string): string {
  switch (polarity?.toLowerCase()) {
    case 'madurai':
      return 'border-polarity-madurai';
    case 'vazarin':
      return 'border-polarity-vazarin';
    case 'naramon':
      return 'border-polarity-naramon';
    case 'zenurik':
      return 'border-polarity-zenurik';
    case 'unairu':
      return 'border-polarity-unairu';
    case 'penjaga':
      return 'border-polarity-penjaga';
    case 'umbra':
      return 'border-polarity-umbra';
    default:
      return 'border-border';
  }
}
</script>

<template>
  <div class="flex flex-col" :class="gapClasses[size]">
    <!-- Aura / Exilus / special top row (only above the main grid) -->
    <div
      v-if="topRowSlots > 0"
      class="grid"
      :class="[gapClasses[size]]"
      :style="{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`, width: 'fit-content' }"
    >
      <button
        v-for="pos in topRowPositions"
        :key="`top-slot-${pos.col}`"
        type="button"
        class="relative flex items-center justify-center rounded border bg-bg-tertiary/50 transition-colors"
        :class="[
          sizeClasses[size],
          getSlot(pos.index)?.imageUrl
            ? polarityColor(getSlot(pos.index)?.polarity)
            : 'border-border/60',
          interactive
            ? 'hover:border-border-focus hover:bg-bg-tertiary cursor-pointer'
            : 'cursor-default',
        ]"
        :style="{ gridColumnStart: pos.col }"
        @click="emit('slotClick', pos.index)"
      >
        <img
          v-if="getSlot(pos.index)?.imageUrl"
          :src="getSlot(pos.index)?.imageUrl"
          :alt="getSlot(pos.index)?.name"
          class="h-full w-full rounded object-contain p-0.5"
          loading="lazy"
        />
        <span
          v-else-if="getSlot(pos.index)?.name"
          class="truncate px-0.5 text-center font-medium text-text-secondary"
        >
          {{ getSlot(pos.index)?.name?.slice(0, 2) }}
        </span>

        <span
          v-if="getSlot(pos.index)?.rank !== undefined && getSlot(pos.index)?.rank !== null"
          class="absolute -bottom-1 -right-1 flex h-3.5 min-w-[14px] items-center justify-center rounded-full bg-accent-gold px-1 text-[8px] font-bold text-white"
        >
          {{ getSlot(pos.index)?.rank }}
        </span>
      </button>
    </div>

    <!-- Main grid + Arcanes side by side; Arcanes align with the main grid rows -->
    <div
      class="flex"
      :class="[arcanePosition === 'right' ? 'flex-row' : 'flex-col', gapClasses[size]]"
    >
      <!-- Main mod grid -->
      <div
        class="grid"
        :class="[gapClasses[size]]"
        :style="{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }"
      >
        <button
          v-for="pos in mainSlotPositions"
          :key="`slot-${pos.row}-${pos.col}`"
          type="button"
          class="relative flex items-center justify-center rounded border bg-bg-tertiary/50 transition-colors"
          :class="[
            sizeClasses[size],
            getSlot(pos.index)?.imageUrl
              ? polarityColor(getSlot(pos.index)?.polarity)
              : 'border-border/60',
            interactive
              ? 'hover:border-border-focus hover:bg-bg-tertiary cursor-pointer'
              : 'cursor-default',
          ]"
          @click="emit('slotClick', pos.index)"
        >
          <img
            v-if="getSlot(pos.index)?.imageUrl"
            :src="getSlot(pos.index)?.imageUrl"
            :alt="getSlot(pos.index)?.name"
            class="h-full w-full rounded object-contain p-0.5"
            loading="lazy"
          />
          <span
            v-else-if="getSlot(pos.index)?.name"
            class="truncate px-0.5 text-center font-medium text-text-secondary"
          >
            {{ getSlot(pos.index)?.name?.slice(0, 2) }}
          </span>

          <span
            v-if="getSlot(pos.index)?.rank !== undefined && getSlot(pos.index)?.rank !== null"
            class="absolute -bottom-1 -right-1 flex h-3.5 min-w-[14px] items-center justify-center rounded-full bg-accent-gold px-1 text-[8px] font-bold text-white"
          >
            {{ getSlot(pos.index)?.rank }}
          </span>
        </button>
      </div>

      <!-- Arcanes -->
      <div
        v-if="arcaneCount > 0"
        class="flex"
        :class="[
          arcanePosition === 'right' ? 'flex-col' : 'flex-row',
          gapClasses[size],
        ]"
      >
        <button
          v-for="arcane in arcaneCount"
          :key="`arcane-${arcane}`"
          type="button"
          class="rounded border-2 border-dashed border-border/60 bg-bg-tertiary/30 transition-colors"
          :class="[
            sizeClasses[size],
            interactive ? 'hover:border-border-focus cursor-pointer' : 'cursor-default',
          ]"
          @click="emit('arcaneClick', arcane - 1)"
        />
      </div>
    </div>
  </div>
</template>
