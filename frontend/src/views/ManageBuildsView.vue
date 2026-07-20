<script setup lang="ts">
import { onMounted, computed, ref } from 'vue';
import {
  PhPlus as Plus,
  PhSpinner as Spinner,
  PhPencilSimple as PencilSimple,
  PhTrash as Trash,
  PhWarning as Warning,
} from '@phosphor-icons/vue';
import { useBuildStore } from '@/stores/buildStore';
import AppButton from '@/components/ui/AppButton.vue';
import AppCard from '@/components/ui/AppCard.vue';
import AppBadge from '@/components/ui/AppBadge.vue';
import type { Build, BuildVisibility } from '@/types';

const buildStore = useBuildStore();

const isDeleting = ref(false);
const showDeleteModal = ref(false);
const buildToDelete = ref<Build | null>(null);
const visibilityFilter = ref<BuildVisibility | 'ALL'>('ALL');

onMounted(async () => {
  await buildStore.fetchMyBuilds();
});

const filteredBuilds = computed(() => {
  if (visibilityFilter.value === 'ALL') return buildStore.builds;
  return buildStore.builds.filter((b) => b.visibility === visibilityFilter.value);
});

function visibilityBadge(visibility: BuildVisibility): {
  label: string;
  variant: 'green' | 'ghost' | 'red';
} {
  if (visibility === 'PUBLIC') return { label: 'Public', variant: 'green' };
  if (visibility === 'UNLISTED') return { label: 'Unlisted', variant: 'ghost' };
  return { label: 'Private', variant: 'red' };
}

function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString();
}

function confirmDelete(build: Build): void {
  buildToDelete.value = build;
  showDeleteModal.value = true;
}

async function handleDelete(): Promise<void> {
  if (!buildToDelete.value) return;
  isDeleting.value = true;
  try {
    await buildStore.remove(buildToDelete.value.id);
    showDeleteModal.value = false;
    buildToDelete.value = null;
  } finally {
    isDeleting.value = false;
  }
}
</script>

<template>
  <div class="flex flex-col gap-6">
    <div class="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <div>
        <h1 class="text-2xl font-extrabold text-text-primary md:text-3xl">Manage Builds</h1>
        <p class="text-text-secondary">View, edit, and organize your builds.</p>
      </div>
      <AppButton :to="{ name: 'build-create' }">
        <Plus :size="18" weight="bold" />
        New Build
      </AppButton>
    </div>

    <!-- Filters -->
    <AppCard class="p-4">
      <div class="flex flex-wrap gap-2">
        <button
          v-for="filter in ['ALL', 'PUBLIC', 'UNLISTED', 'PRIVATE']"
          :key="filter"
          type="button"
          class="rounded-full px-3 py-1.5 text-xs font-semibold transition-colors"
          :class="
            visibilityFilter === filter
              ? 'bg-accent-blue text-white'
              : 'bg-bg-tertiary text-text-secondary hover:text-text-primary'
          "
          @click="visibilityFilter = filter as BuildVisibility | 'ALL'"
        >
          {{ filter === 'ALL' ? 'All' : filter.charAt(0) + filter.slice(1).toLowerCase() }}
        </button>
      </div>
    </AppCard>

    <!-- Loading -->
    <div v-if="buildStore.isLoading && filteredBuilds.length === 0" class="space-y-3">
      <AppCard v-for="i in 4" :key="i" class="h-20 animate-pulse" />
    </div>

    <!-- Error -->
    <div v-else-if="buildStore.error" class="surface rounded-xl p-6 text-center">
      <Warning :size="32" weight="bold" class="mx-auto text-accent-red" />
      <p class="mt-3 text-accent-red">{{ buildStore.error }}</p>
      <AppButton variant="secondary" class="mt-4" @click="buildStore.fetchMyBuilds"
        >Try again</AppButton
      >
    </div>

    <!-- Empty -->
    <div v-else-if="filteredBuilds.length === 0" class="surface rounded-xl py-16 text-center">
      <p class="text-text-secondary">No builds found.</p>
      <AppButton :to="{ name: 'build-create' }" variant="secondary" class="mt-4">
        Create your first build
      </AppButton>
    </div>

    <!-- List -->
    <div v-else class="flex flex-col gap-3">
      <AppCard
        v-for="build in filteredBuilds"
        :key="build.id"
        class="flex flex-col gap-4 p-4 md:flex-row md:items-center md:justify-between"
      >
        <div class="flex min-w-0 flex-col gap-1">
          <div class="flex flex-wrap items-center gap-2">
            <AppBadge :variant="visibilityBadge(build.visibility).variant">
              {{ visibilityBadge(build.visibility).label }}
            </AppBadge>
            <span class="text-[11px] font-bold uppercase tracking-widest text-text-tertiary">
              {{ build.type }}
            </span>
          </div>
          <h3 class="truncate text-lg font-bold text-text-primary">
            {{ build.name }}
          </h3>
          <p class="text-xs text-text-secondary">
            {{ build.components.mods.length }} mods · {{ build.components.formaCount }} forma ·
            {{ formatDate(build.createdAt) }}
          </p>
        </div>

        <div class="flex items-center gap-2">
          <AppButton
            :to="{ name: 'build-edit', params: { id: build.id } }"
            variant="secondary"
            size="sm"
          >
            <PencilSimple :size="14" weight="bold" />
            Edit
          </AppButton>
          <AppButton variant="danger" size="sm" @click="confirmDelete(build)">
            <Trash :size="14" weight="bold" />
          </AppButton>
        </div>
      </AppCard>
    </div>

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
              <strong class="text-text-primary">{{ buildToDelete?.name }}</strong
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
