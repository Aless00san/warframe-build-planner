<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import {
  PhPencilSimple as PencilSimple,
  PhTrash as Trash,
  PhHeart as Heart,
  PhShareNetwork as ShareNetwork,
  PhClock as Clock,
  PhUser as User,
  PhHexagon as Hexagon,
  PhCoins as Coins,
  PhWarning as Warning,
  PhSpinner as Spinner,
} from '@phosphor-icons/vue';
import { useBuildStore } from '@/stores/buildStore';
import { useAuthStore } from '@/stores/authStore';
import { useItemStore } from '@/stores/itemStore';
import AppButton from '@/components/ui/AppButton.vue';
import AppCard from '@/components/ui/AppCard.vue';
import AppBadge from '@/components/ui/AppBadge.vue';
import ModGrid from '@/components/build/ModGrid.vue';
import StatsStrip from '@/components/build/StatsStrip.vue';

const route = useRoute();
const router = useRouter();
const buildStore = useBuildStore();
const authStore = useAuthStore();
const itemStore = useItemStore();

const isDeleting = ref(false);
const showDeleteModal = ref(false);

const buildId = computed(() => route.params.id as string);
const isOwner = computed(() => {
  return (
    authStore.isAuthenticated &&
    buildStore.currentBuild !== null &&
    buildStore.currentBuild.userId === authStore.user?.id
  );
});

const itemName = computed(() => itemStore.currentItem?.name ?? buildStore.currentBuild?.itemId);
const itemImageUrl = computed(() => itemStore.currentItem?.imageUrl);

const components = computed(() => buildStore.currentBuild?.components);

const modSlots = computed(() => {
  return (
    components.value?.mods.map((mod) => ({
      uniqueName: mod.uniqueName,
      name: mod.name,
      rank: mod.rank,
      imageUrl: undefined,
    })) ?? []
  );
});

const visibilityBadge = computed(() => {
  const v = buildStore.currentBuild?.visibility;
  if (v === 'PUBLIC') return { label: 'Public', variant: 'green' as const };
  if (v === 'UNLISTED') return { label: 'Unlisted', variant: 'ghost' as const };
  return { label: 'Private', variant: 'red' as const };
});

onMounted(async () => {
  await buildStore.fetchBuild(buildId.value);
  if (buildStore.currentBuild) {
    await itemStore.fetchItem(buildStore.currentBuild.itemId);
  }
});

function confirmDelete(): void {
  showDeleteModal.value = true;
}

async function handleDelete(): Promise<void> {
  isDeleting.value = true;
  try {
    await buildStore.remove(buildId.value);
    showDeleteModal.value = false;
    await router.push({ name: 'builds' });
  } finally {
    isDeleting.value = false;
  }
}

function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleString();
}
</script>

<template>
  <div class="flex flex-col gap-6">
    <div
      v-if="buildStore.isLoading && !buildStore.currentBuild"
      class="surface rounded-xl py-16 text-center"
    >
      <Spinner class="mx-auto animate-spin text-accent-blue" :size="32" weight="bold" />
      <p class="mt-3 text-text-secondary">Loading build...</p>
    </div>

    <div v-else-if="buildStore.error" class="surface rounded-xl p-6 text-center">
      <Warning :size="32" weight="bold" class="mx-auto text-accent-red" />
      <p class="mt-3 text-accent-red">{{ buildStore.error }}</p>
      <AppButton variant="secondary" class="mt-4" @click="buildStore.fetchBuild(buildId)"
        >Try again</AppButton
      >
    </div>

    <template v-else-if="buildStore.currentBuild">
      <!-- Hero header -->
      <AppCard class="overflow-hidden">
        <div class="flex flex-col gap-6 p-6 md:flex-row md:items-start">
          <div
            class="relative h-28 w-28 flex-shrink-0 overflow-hidden rounded-xl border border-border bg-bg-tertiary"
          >
            <img
              v-if="itemImageUrl"
              :src="itemImageUrl"
              :alt="itemName"
              class="h-full w-full object-contain p-2"
            />
            <div v-else class="flex h-full w-full items-center justify-center text-text-tertiary">
              <span class="text-xs">No image</span>
            </div>
          </div>

          <div class="flex min-w-0 flex-1 flex-col gap-2">
            <div class="flex flex-wrap items-center gap-2">
              <AppBadge :variant="visibilityBadge.variant">{{ visibilityBadge.label }}</AppBadge>
              <span class="text-[11px] font-bold uppercase tracking-widest text-text-tertiary">
                {{ buildStore.currentBuild.type }} / {{ itemName }}
              </span>
            </div>

            <h1 class="text-2xl font-extrabold text-text-primary md:text-3xl">
              {{ buildStore.currentBuild.name }}
            </h1>

            <div class="flex flex-wrap items-center gap-4 text-sm text-text-secondary">
              <span class="inline-flex items-center gap-1.5">
                <User :size="16" />
                {{ buildStore.currentBuild.userId.slice(0, 8) }}
              </span>
              <span class="inline-flex items-center gap-1.5">
                <Clock :size="16" />
                {{ formatDate(buildStore.currentBuild.createdAt) }}
              </span>
            </div>

            <div v-if="buildStore.currentBuild.description" class="mt-2 text-text-secondary">
              {{ buildStore.currentBuild.description }}
            </div>
          </div>

          <div class="flex flex-wrap items-start gap-2 md:flex-col">
            <template v-if="isOwner">
              <AppButton
                :to="{ name: 'build-edit', params: { id: buildStore.currentBuild.id } }"
                variant="secondary"
                size="sm"
              >
                <PencilSimple :size="16" weight="bold" />
                Edit
              </AppButton>
              <AppButton variant="danger" size="sm" @click="confirmDelete">
                <Trash :size="16" weight="bold" />
                Delete
              </AppButton>
            </template>
            <AppButton variant="ghost" size="sm">
              <Heart :size="16" weight="bold" />
              Favorite
            </AppButton>
            <AppButton variant="ghost" size="sm">
              <ShareNetwork :size="16" weight="bold" />
              Share
            </AppButton>
          </div>
        </div>
      </AppCard>

      <!-- Main content -->
      <div class="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_320px]">
        <!-- Left column -->
        <div class="flex flex-col gap-6">
          <!-- Mod grid -->
          <AppCard class="p-6">
            <h2 class="mb-4 text-lg font-bold text-text-primary">Mod Configuration</h2>
            <div class="flex justify-center overflow-x-auto pb-2">
              <ModGrid
                :rows="2"
                :cols="4"
                :top-row-slots="buildStore.currentBuild.type === 'WARFRAME' ? 2 : 0"
                :slots="modSlots"
                :arcane-count="buildStore.currentBuild.type === 'WARFRAME' ? 2 : 0"
                arcane-position="right"
                size="lg"
              />
            </div>
          </AppCard>

          <!-- Mod list -->
          <AppCard class="p-6">
            <h2 class="mb-4 text-lg font-bold text-text-primary">Mods</h2>
            <div
              v-if="!components?.mods || components.mods.length === 0"
              class="text-text-secondary"
            >
              No mods selected.
            </div>
            <ul v-else class="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <li
                v-for="(mod, index) in components.mods"
                :key="`${mod.uniqueName}-${index}`"
                class="flex items-center justify-between rounded-lg border border-border bg-bg-tertiary/50 px-3 py-2"
              >
                <span class="text-sm font-medium text-text-primary">{{ mod.name }}</span>
                <AppBadge v-if="mod.rank !== undefined" variant="gold">R{{ mod.rank }}</AppBadge>
              </li>
            </ul>
          </AppCard>

          <!-- Extra components -->
          <AppCard class="p-6">
            <h2 class="mb-4 text-lg font-bold text-text-primary">Build Details</h2>
            <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <span class="text-xs uppercase tracking-wider text-text-tertiary">Arcanes</span>
                <p class="mt-1 text-text-primary">
                  {{ components?.arcanes?.join(', ') || 'None' }}
                </p>
              </div>
              <div>
                <span class="text-xs uppercase tracking-wider text-text-tertiary">Polarities</span>
                <p class="mt-1 text-text-primary">
                  {{ components?.polarities?.join(', ') || 'None' }}
                </p>
              </div>
              <div v-if="components?.helminth">
                <span class="text-xs uppercase tracking-wider text-text-tertiary">Helminth</span>
                <p class="mt-1 text-text-primary">{{ components.helminth }}</p>
              </div>
            </div>
          </AppCard>
        </div>

        <!-- Right sidebar -->
        <div class="flex flex-col gap-6">
          <AppCard class="p-5">
            <h3 class="mb-4 text-sm font-bold uppercase tracking-wider text-text-tertiary">
              Stats
            </h3>
            <StatsStrip orientation="vertical" />
          </AppCard>

          <AppCard class="p-5">
            <h3 class="mb-4 text-sm font-bold uppercase tracking-wider text-text-tertiary">
              Resources
            </h3>
            <div class="space-y-3">
              <div
                class="flex items-center justify-between rounded-lg border border-border bg-bg-tertiary/50 px-3 py-2"
              >
                <span class="inline-flex items-center gap-2 text-sm text-text-secondary">
                  <Hexagon :size="16" weight="bold" class="text-accent-gold" />
                  Forma
                </span>
                <span class="font-semibold text-text-primary">{{
                  components?.formaCount ?? 0
                }}</span>
              </div>
              <div
                class="flex items-center justify-between rounded-lg border border-border bg-bg-tertiary/50 px-3 py-2"
              >
                <span class="inline-flex items-center gap-2 text-sm text-text-secondary">
                  <Coins :size="16" weight="bold" class="text-accent-gold" />
                  Endo
                </span>
                <span class="font-semibold text-text-primary">—</span>
              </div>
            </div>
          </AppCard>

          <AppCard class="p-5">
            <h3 class="mb-2 text-sm font-bold uppercase tracking-wider text-text-tertiary">
              Metadata
            </h3>
            <div class="space-y-1 text-sm text-text-secondary">
              <p>Created: {{ formatDate(buildStore.currentBuild.createdAt) }}</p>
              <p>Updated: {{ formatDate(buildStore.currentBuild.updatedAt) }}</p>
            </div>
          </AppCard>
        </div>
      </div>
    </template>

    <!-- Delete modal -->
    <Teleport to="body">
      <div
        v-if="showDeleteModal"
        class="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
        @click.self="showDeleteModal = false"
      >
        <AppCard class="w-full max-w-md overflow-hidden">
          <div class="p-6">
            <div class="mb-4 flex items-center gap-3">
              <div class="flex h-10 w-10 items-center justify-center rounded-full bg-accent-red/15">
                <Warning :size="20" weight="bold" class="text-accent-red" />
              </div>
              <h3 class="text-lg font-bold text-text-primary">Delete Build</h3>
            </div>
            <p class="text-text-secondary">
              Are you sure you want to delete
              <strong class="text-text-primary">{{ buildStore.currentBuild?.name }}</strong
              >? This action cannot be undone.
            </p>
            <div class="mt-6 flex justify-end gap-3">
              <AppButton variant="secondary" @click="showDeleteModal = false">Cancel</AppButton>
              <AppButton variant="danger" :disabled="isDeleting" @click="handleDelete">
                <Spinner v-if="isDeleting" class="animate-spin" :size="16" weight="bold" />
                <Trash v-else :size="16" weight="bold" />
                Delete
              </AppButton>
            </div>
          </div>
        </AppCard>
      </div>
    </Teleport>
  </div>
</template>
