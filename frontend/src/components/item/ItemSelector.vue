<script setup lang="ts">
import { ref, watch, computed, onMounted } from 'vue';
import {
  PhMagnifyingGlass as MagnifyingGlass,
  PhSpinner as Spinner,
  PhCheck as Check,
} from '@phosphor-icons/vue';
import { useItemStore } from '@/stores/itemStore';
import AppInput from '@/components/ui/AppInput.vue';

const props = defineProps<{
  modelValue: string;
  category: string;
}>();

const emit = defineEmits<{
  (e: 'update:modelValue', uniqueName: string): void;
}>();

const itemStore = useItemStore();
const search = ref('');
let debounceTimer: ReturnType<typeof setTimeout> | null = null;

const categoryMap: Record<string, string> = {
  WARFRAME: 'Warframes',
  PRIMARY: 'Primary',
  SECONDARY: 'Secondary',
  MELEE: 'Melee',
};

const mappedCategory = computed(() => categoryMap[props.category] ?? props.category);

const selectedItemName = computed(() => {
  const item = itemStore.items.find((i) => i.uniqueName === props.modelValue);
  return item?.name ?? '';
});

onMounted(async () => {
  if (mappedCategory.value) {
    await itemStore.searchItems(mappedCategory.value);
  }
});

watch(
  () => props.category,
  async () => {
    search.value = '';
    if (mappedCategory.value) {
      await itemStore.searchItems(mappedCategory.value);
    } else {
      itemStore.clearItems();
    }
  }
);

watch(
  () => search.value,
  () => {
    if (debounceTimer) {
      clearTimeout(debounceTimer);
    }
    debounceTimer = setTimeout(async () => {
      if (mappedCategory.value) {
        await itemStore.searchItems(mappedCategory.value, search.value);
      }
    }, 300);
  }
);

function selectItem(uniqueName: string): void {
  emit('update:modelValue', uniqueName);
  const item = itemStore.items.find((i) => i.uniqueName === uniqueName);
  search.value = item?.name ?? '';
}
</script>

<template>
  <div class="relative">
    <AppInput v-model="search" label="Item" placeholder="Search item..." autocomplete="off">
      <template #prefix>
        <MagnifyingGlass
          class="absolute left-3 top-1/2 -translate-y-1/2 text-text-tertiary"
          :size="16"
        />
      </template>
    </AppInput>

    <p v-if="selectedItemName" class="mt-1.5 text-sm text-text-secondary">
      Selected: <span class="font-semibold text-text-primary">{{ selectedItemName }}</span>
    </p>

    <div v-if="itemStore.isLoading" class="py-2">
      <Spinner class="animate-spin text-accent-blue" :size="20" weight="bold" />
    </div>

    <div
      v-else-if="itemStore.items.length > 0"
      class="absolute z-10 mt-1 w-full overflow-y-auto rounded-lg border border-border bg-bg-secondary shadow-lg"
      :class="itemStore.items.length > 5 ? 'max-h-60' : ''"
    >
      <button
        v-for="item in itemStore.items"
        :key="item.uniqueName"
        type="button"
        class="flex w-full items-center justify-between px-3 py-2 text-left text-sm text-text-primary transition-colors hover:bg-bg-tertiary"
        :class="{ 'bg-accent-blue-subtle text-accent-blue': item.uniqueName === modelValue }"
        @click="selectItem(item.uniqueName)"
      >
        {{ item.name }}
        <Check v-if="item.uniqueName === modelValue" :size="16" weight="bold" />
      </button>
    </div>

    <div v-else-if="search && !itemStore.isLoading" class="mt-1 text-sm text-text-tertiary">
      No items found.
    </div>
  </div>
</template>
