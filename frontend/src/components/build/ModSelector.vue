<script setup lang="ts">
import { ref, watch, computed } from 'vue';
import { PhX as X, PhSpinner as Spinner, PhCheck as Check } from '@phosphor-icons/vue';
import { useItemStore } from '@/stores/itemStore';
import AppCard from '@/components/ui/AppCard.vue';
import AppButton from '@/components/ui/AppButton.vue';
import AppInput from '@/components/ui/AppInput.vue';
import type { Item, ModSlot } from '@/types';

const emit = defineEmits<{
  (e: 'add', mod: ModSlot): void;
  (e: 'cancel'): void;
}>();

const itemStore = useItemStore();
const search = ref('');
const selectedMod = ref<Item | null>(null);
const rank = ref('0');
let debounceTimer: ReturnType<typeof setTimeout> | null = null;

const maxRank = computed(() => {
  if (!selectedMod.value) return 10;
  const fusionLimit = selectedMod.value.data.fusionLimit as number | undefined;
  return typeof fusionLimit === 'number' && fusionLimit > 0 ? fusionLimit : 10;
});

const parsedRank = computed(() => {
  const value = parseInt(rank.value, 10);
  if (Number.isNaN(value)) return 0;
  return Math.max(0, Math.min(value, maxRank.value));
});

watch(
  () => search.value,
  () => {
    if (debounceTimer) {
      clearTimeout(debounceTimer);
    }
    debounceTimer = setTimeout(async () => {
      await itemStore.searchItems('Mods', search.value);
    }, 300);
  }
);

function selectMod(item: Item): void {
  selectedMod.value = item;
  search.value = item.name;
  rank.value = '0';
  itemStore.clearItems();
}

function addMod(): void {
  if (!selectedMod.value) return;
  emit('add', {
    uniqueName: selectedMod.value.uniqueName,
    name: selectedMod.value.name,
    rank: parsedRank.value,
  });
  selectedMod.value = null;
  search.value = '';
  rank.value = '0';
  itemStore.clearItems();
}

function cancel(): void {
  selectedMod.value = null;
  search.value = '';
  rank.value = '0';
  itemStore.clearItems();
  emit('cancel');
}
</script>

<template>
  <Teleport to="body">
    <div
      class="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      @click.self="cancel"
    >
      <AppCard class="w-full max-w-lg overflow-hidden">
        <div class="flex items-center justify-between border-b border-border p-4">
          <h3 class="text-lg font-bold text-text-primary">Add Mod</h3>
          <button
            type="button"
            class="rounded p-1 text-text-tertiary transition-colors hover:bg-bg-tertiary hover:text-text-primary"
            @click="cancel"
          >
            <X :size="20" weight="bold" />
          </button>
        </div>

        <div class="p-4">
          <AppInput
            v-model="search"
            label="Search mod"
            placeholder="e.g. Serration"
            autocomplete="off"
          />

          <div v-if="itemStore.isLoading" class="py-4 text-center">
            <Spinner class="mx-auto animate-spin text-accent-blue" :size="24" weight="bold" />
          </div>

          <div
            v-else-if="itemStore.items.length > 0"
            class="mt-2 max-h-60 overflow-y-auto rounded-lg border border-border bg-bg-tertiary/50"
          >
            <button
              v-for="item in itemStore.items"
              :key="item.uniqueName"
              type="button"
              class="flex w-full items-center justify-between px-3 py-2 text-left text-sm text-text-primary transition-colors hover:bg-bg-tertiary"
              :class="{
                'bg-accent-blue-subtle text-accent-blue':
                  selectedMod?.uniqueName === item.uniqueName,
              }"
              @click="selectMod(item)"
            >
              {{ item.name }}
              <Check v-if="selectedMod?.uniqueName === item.uniqueName" :size="16" weight="bold" />
            </button>
          </div>

          <div v-else-if="search && !itemStore.isLoading" class="mt-2 text-sm text-text-tertiary">
            No mods found.
          </div>

          <div v-if="selectedMod" class="mt-4">
            <AppInput
              v-model="rank"
              type="number"
              :label="`Rank (0-${maxRank})`"
              :max="maxRank"
              min="0"
            />
          </div>
        </div>

        <div class="flex justify-end gap-3 border-t border-border p-4">
          <AppButton variant="secondary" @click="cancel">Cancel</AppButton>
          <AppButton :disabled="!selectedMod" @click="addMod">Add Mod</AppButton>
        </div>
      </AppCard>
    </div>
  </Teleport>
</template>
