<script setup lang="ts">
import { onMounted, computed, ref } from 'vue';
import {
  PhMagnifyingGlass as MagnifyingGlass,
  PhFaders as Faders,
  PhPlus as Plus,
} from '@phosphor-icons/vue';
import AppButton from '@/components/ui/AppButton.vue';
import AppInput from '@/components/ui/AppInput.vue';
import AppCard from '@/components/ui/AppCard.vue';
import BuildCard from '@/components/build/BuildCard.vue';
import { useBuildStore } from '@/stores/buildStore';
import { useItemStore } from '@/stores/itemStore';
import type { BuildType } from '@/types';

const buildStore = useBuildStore();
const itemStore = useItemStore();

const search = ref('');
const selectedType = ref<BuildType | 'ALL'>('ALL');
const sortBy = ref<'newest' | 'top-rated' | 'most-liked' | 'forma'>('newest');

const typeFilters: { label: string; value: BuildType | 'ALL' }[] = [
  { label: 'All', value: 'ALL' },
  { label: 'Warframes', value: 'WARFRAME' },
  { label: 'Primary', value: 'PRIMARY' },
  { label: 'Secondary', value: 'SECONDARY' },
  { label: 'Melee', value: 'MELEE' },
];

const sortOptions: { label: string; value: typeof sortBy.value }[] = [
  { label: 'Newest', value: 'newest' },
  { label: 'Top Rated', value: 'top-rated' },
  { label: 'Most Liked', value: 'most-liked' },
  { label: 'Most Forma', value: 'forma' },
];

onMounted(async () => {
  await buildStore.fetchBuilds();
});

const filteredBuilds = computed(() => {
  let builds = [...buildStore.builds];

  if (selectedType.value !== 'ALL') {
    builds = builds.filter((b) => b.type === selectedType.value);
  }

  const query = search.value.trim().toLowerCase();
  if (query) {
    builds = builds.filter(
      (b) =>
        b.name.toLowerCase().includes(query) ||
        b.description?.toLowerCase().includes(query) ||
        b.itemId.toLowerCase().includes(query)
    );
  }

  switch (sortBy.value) {
    case 'newest':
      builds.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      break;
    case 'forma':
      builds.sort((a, b) => b.components.formaCount - a.components.formaCount);
      break;
    default:
      break;
  }

  return builds;
});
</script>

<template>
  <div class="flex flex-col gap-6">
    <!-- Header -->
    <div class="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <div>
        <h1 class="text-3xl font-extrabold text-text-primary">Builds</h1>
        <p class="text-text-secondary">Discover builds shared by the community.</p>
      </div>
      <AppButton :to="{ name: 'build-create' }">
        <Plus :size="18" weight="bold" />
        Create Build
      </AppButton>
    </div>

    <!-- Filters -->
    <AppCard class="p-4">
      <div class="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div class="flex flex-wrap gap-2">
          <button
            v-for="filter in typeFilters"
            :key="filter.value"
            type="button"
            class="rounded-full px-3 py-1.5 text-xs font-semibold transition-colors"
            :class="
              selectedType === filter.value
                ? 'bg-accent-blue text-white'
                : 'bg-bg-tertiary text-text-secondary hover:text-text-primary'
            "
            @click="selectedType = filter.value"
          >
            {{ filter.label }}
          </button>
        </div>

        <div class="flex flex-col gap-3 sm:flex-row sm:items-center">
          <AppInput v-model="search" placeholder="Search builds...">
            <template #prefix>
              <MagnifyingGlass
                class="absolute left-3 top-1/2 -translate-y-1/2 text-text-tertiary"
                :size="16"
              />
            </template>
          </AppInput>

          <div class="flex items-center gap-2">
            <Faders :size="16" class="text-text-tertiary" />
            <select
              v-model="sortBy"
              class="rounded-lg border border-border bg-bg-secondary px-3 py-2 text-sm text-text-primary focus:border-border-focus focus:outline-none"
            >
              <option v-for="option in sortOptions" :key="option.value" :value="option.value">
                {{ option.label }}
              </option>
            </select>
          </div>
        </div>
      </div>
    </AppCard>

    <!-- Results -->
    <div v-if="buildStore.isLoading && filteredBuilds.length === 0" class="space-y-3">
      <AppCard v-for="i in 5" :key="i" class="h-36 animate-pulse" />
    </div>

    <div v-else-if="buildStore.error" class="surface rounded-xl p-6 text-center">
      <p class="text-accent-red">{{ buildStore.error }}</p>
      <AppButton variant="secondary" class="mt-4" @click="buildStore.fetchBuilds"
        >Try again</AppButton
      >
    </div>

    <div v-else-if="filteredBuilds.length === 0" class="surface rounded-xl py-16 text-center">
      <p class="text-text-secondary">No builds match your filters.</p>
      <AppButton
        variant="ghost"
        class="mt-4"
        @click="
          search = '';
          selectedType = 'ALL';
        "
      >
        Clear filters
      </AppButton>
    </div>

    <div v-else class="flex flex-col gap-3">
      <BuildCard
        v-for="build in filteredBuilds"
        :key="build.id"
        :build="build"
        :item="
          itemStore.currentItem && itemStore.currentItem.uniqueName === build.itemId
            ? itemStore.currentItem
            : null
        "
      />
    </div>
  </div>
</template>
