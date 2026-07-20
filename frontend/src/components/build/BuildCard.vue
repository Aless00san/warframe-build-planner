<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import {
  PhClock as Clock,
  PhUser as User,
  PhHexagon as Hexagon,
  PhCoins as Coins,
} from '@phosphor-icons/vue';
import ModGrid from '@/components/build/ModGrid.vue';
import StatsStrip from '@/components/build/StatsStrip.vue';
import AppBadge from '@/components/ui/AppBadge.vue';
import { useItemStore } from '@/stores/itemStore';
import type { Build, Item } from '@/types';

const props = defineProps<{
  build: Build;
  item?: Item | null;
}>();

const itemStore = useItemStore();
const resolvedItem = ref<Item | null>(props.item ?? null);

watch(
  () => props.item,
  (newItem) => {
    if (newItem) {
      resolvedItem.value = newItem;
    }
  },
  { immediate: true }
);

watch(
  () => props.build.itemId,
  async (itemId) => {
    if (!resolvedItem.value && itemId) {
      resolvedItem.value = await itemStore.getItemByUniqueName(itemId);
    }
  },
  { immediate: true }
);

const itemName = computed(() => resolvedItem.value?.name ?? props.build.itemId);

const breadcrumb = computed(() => {
  return `${props.build.type} / ${itemName.value}`.toUpperCase();
});

const formattedDate = computed(() => {
  return new Date(props.build.createdAt).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
});

const modSlots = computed(() => {
  return props.build.components.mods.map((mod) => ({
    uniqueName: mod.uniqueName,
    name: mod.name,
    rank: mod.rank,
    imageUrl: undefined,
  }));
});

const resourceBadges = computed(() => [
  { icon: Hexagon, label: 'Forma', value: props.build.components.formaCount },
  { icon: Coins, label: 'Endo', value: '—' },
]);
</script>

<template>
  <RouterLink
    :to="{ name: 'build-detail', params: { id: build.id } }"
    class="group surface flex flex-col gap-4 rounded-xl p-4 transition-card md:flex-row md:items-center"
  >
    <!-- Item thumbnail + meta -->
    <div class="flex min-w-0 flex-1 flex-col gap-3 md:flex-row md:items-center">
      <div
        class="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-lg border border-border bg-bg-tertiary"
      >
        <img
          v-if="resolvedItem?.imageUrl"
          :src="resolvedItem.imageUrl"
          :alt="resolvedItem.name"
          class="h-full w-full object-contain p-1"
          loading="lazy"
        />
        <div v-else class="flex h-full w-full items-center justify-center text-text-tertiary">
          <span class="text-xs">No image</span>
        </div>
      </div>

      <div class="flex min-w-0 flex-col gap-2">
        <span class="text-[11px] font-bold uppercase tracking-widest text-text-tertiary">
          {{ breadcrumb }}
        </span>
        <h3
          class="truncate text-lg font-bold text-text-primary group-hover:text-accent-blue transition-colors"
        >
          {{ build.name }}
        </h3>
        <div class="flex flex-wrap items-center gap-3 text-xs text-text-secondary">
          <span class="inline-flex items-center gap-1">
            <User :size="14" />
            {{ build.userId.slice(0, 8) }}
          </span>
          <span class="inline-flex items-center gap-1">
            <Clock :size="14" />
            {{ formattedDate }}
          </span>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <AppBadge v-for="badge in resourceBadges" :key="badge.label" variant="gold">
            <component :is="badge.icon" :size="12" weight="bold" />
            {{ badge.value }} {{ badge.label }}
          </AppBadge>
          <AppBadge
            v-if="build.visibility !== 'PUBLIC'"
            :variant="build.visibility === 'PRIVATE' ? 'red' : 'ghost'"
          >
            {{ build.visibility }}
          </AppBadge>
        </div>
      </div>
    </div>

    <!-- Mod grid preview -->
    <div class="flex flex-shrink-0 items-center justify-center">
      <ModGrid
        :rows="2"
        :cols="4"
        :top-row-slots="build.type === 'WARFRAME' ? 2 : 0"
        :slots="modSlots"
        :arcane-count="build.type === 'WARFRAME' ? 2 : 0"
        arcane-position="right"
        size="sm"
      />
    </div>

    <!-- Stats strip -->
    <div class="flex-shrink-0 md:w-36">
      <StatsStrip orientation="vertical" size="sm" />
    </div>
  </RouterLink>
</template>
