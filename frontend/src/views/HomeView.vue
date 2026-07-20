<script setup lang="ts">
import { onMounted, computed } from 'vue';
import {
  PhRocket as Rocket,
  PhArrowRight as ArrowRight,
  PhSword as Sword,
  PhUsers as Users,
  PhShield as Shield,
} from '@phosphor-icons/vue';
import AppButton from '@/components/ui/AppButton.vue';
import AppCard from '@/components/ui/AppCard.vue';
import BuildCard from '@/components/build/BuildCard.vue';
import { useBuildStore } from '@/stores/buildStore';
import { useItemStore } from '@/stores/itemStore';

const buildStore = useBuildStore();
const itemStore = useItemStore();

onMounted(async () => {
  await buildStore.fetchBuilds();
});

const featuredBuilds = computed(() => buildStore.builds.slice(0, 4));

const categories = [
  { name: 'Warframes', icon: Users, route: { name: 'builds', query: { type: 'WARFRAME' } } },
  { name: 'Primary', icon: Rocket, route: { name: 'builds', query: { type: 'PRIMARY' } } },
  { name: 'Secondary', icon: Shield, route: { name: 'builds', query: { type: 'SECONDARY' } } },
  { name: 'Melee', icon: Sword, route: { name: 'builds', query: { type: 'MELEE' } } },
];
</script>

<template>
  <div class="flex flex-col gap-12">
    <!-- Hero -->
    <section class="flex flex-col items-center gap-6 py-12 text-center md:py-20">
      <h1
        class="max-w-3xl text-4xl font-extrabold leading-tight tracking-tight text-text-primary md:text-5xl lg:text-6xl"
      >
        Forge your perfect
        <span class="text-gradient">Warframe loadout</span>
      </h1>
      <p class="max-w-xl text-lg text-text-secondary">
        Create, manage, and share builds for Warframes, weapons, and more. Built by Tenno, for
        Tenno.
      </p>
      <div class="flex flex-wrap items-center justify-center gap-3">
        <AppButton :to="{ name: 'build-create' }" size="lg">
          <Rocket :size="20" weight="bold" />
          Create a Build
        </AppButton>
        <AppButton :to="{ name: 'builds' }" variant="secondary" size="lg">
          Browse Builds
          <ArrowRight :size="18" weight="bold" />
        </AppButton>
      </div>
    </section>

    <!-- Categories -->
    <section class="flex flex-col gap-4">
      <h2 class="text-xl font-bold text-text-primary">Browse by category</h2>
      <div class="grid grid-cols-2 gap-3 md:grid-cols-4">
        <RouterLink
          v-for="category in categories"
          :key="category.name"
          :to="category.route"
          class="surface flex flex-col items-center gap-3 rounded-xl p-4 text-center transition-card hover:text-accent-blue"
        >
          <component :is="category.icon" :size="28" weight="bold" class="text-accent-blue" />
          <span class="font-semibold text-text-primary">{{ category.name }}</span>
        </RouterLink>
      </div>
    </section>

    <!-- Featured builds -->
    <section class="flex flex-col gap-4">
      <div class="flex items-center justify-between">
        <h2 class="text-xl font-bold text-text-primary">Featured builds</h2>
        <AppButton :to="{ name: 'builds' }" variant="ghost" size="sm">
          View all
          <ArrowRight :size="16" weight="bold" />
        </AppButton>
      </div>

      <div v-if="buildStore.isLoading && featuredBuilds.length === 0" class="space-y-3">
        <AppCard v-for="i in 3" :key="i" class="h-32 animate-pulse" />
      </div>

      <div v-else-if="featuredBuilds.length === 0" class="surface rounded-xl py-12 text-center">
        <p class="text-text-secondary">No public builds yet. Be the first to share one!</p>
        <AppButton :to="{ name: 'build-create' }" variant="secondary" class="mt-4">
          Create a Build
        </AppButton>
      </div>

      <div v-else class="flex flex-col gap-3">
        <BuildCard
          v-for="build in featuredBuilds"
          :key="build.id"
          :build="build"
          :item="
            itemStore.currentItem && itemStore.currentItem.uniqueName === build.itemId
              ? itemStore.currentItem
              : null
          "
        />
      </div>
    </section>
  </div>
</template>
