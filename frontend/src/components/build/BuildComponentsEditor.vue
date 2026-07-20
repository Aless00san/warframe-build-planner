<script setup lang="ts">
import { ref, computed } from 'vue';
import { PhPlus as Plus, PhMinus as Minus } from '@phosphor-icons/vue';
import ModSelector from './ModSelector.vue';
import ModGrid from './ModGrid.vue';
import AppInput from '@/components/ui/AppInput.vue';
import AppButton from '@/components/ui/AppButton.vue';
import type { BuildComponents, ModSlot, BuildType } from '@/types';

const props = defineProps<{
  modelValue: BuildComponents | undefined;
  type?: BuildType;
}>();

const emit = defineEmits<{
  (e: 'update:modelValue', value: BuildComponents): void;
}>();

const defaultComponents: BuildComponents = {
  mods: [],
  arcanes: [],
  formaCount: 0,
  polarities: [],
};

const showModSelector = ref(false);
const selectedSlotIndex = ref<number | null>(null);

const components = computed({
  get: () => props.modelValue ?? { ...defaultComponents },
  set: (value) => emit('update:modelValue', value),
});

const isWarframe = computed(() => props.type === 'WARFRAME');
const maxMods = computed(() => {
  if (isWarframe.value) return 15;
  return 8;
});

const modSlots = computed(() => {
  const slots = Array.from({ length: maxMods.value }, (_, i) => {
    const mod = components.value.mods[i];
    return mod
      ? {
          uniqueName: mod.uniqueName,
          name: mod.name,
          rank: mod.rank,
          imageUrl: undefined,
        }
      : undefined;
  });
  return slots.filter((s): s is NonNullable<typeof s> => s !== undefined);
});

const arcanesText = computed({
  get: () => components.value.arcanes.join(', '),
  set: (value) => {
    components.value = {
      ...components.value,
      arcanes: value
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
    };
  },
});

const polaritiesText = computed({
  get: () => components.value.polarities.join(', '),
  set: (value) => {
    components.value = {
      ...components.value,
      polarities: value
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
    };
  },
});

function openModSelector(index: number): void {
  selectedSlotIndex.value = index;
  showModSelector.value = true;
}

function addMod(mod: ModSlot): void {
  const index = selectedSlotIndex.value ?? components.value.mods.length;
  const mods = [...components.value.mods];
  mods[index] = mod;
  components.value = {
    ...components.value,
    mods: mods.filter(Boolean),
  };
  showModSelector.value = false;
  selectedSlotIndex.value = null;
}

function removeMod(index: number): void {
  const mods = [...components.value.mods];
  mods.splice(index, 1);
  components.value = { ...components.value, mods };
}

function updateModRank(index: number, rank: number): void {
  const mods = components.value.mods.map((mod, i) => (i === index ? { ...mod, rank } : mod));
  components.value = { ...components.value, mods };
}

function adjustForma(delta: number): void {
  const newValue = Math.max(0, (components.value.formaCount ?? 0) + delta);
  components.value = { ...components.value, formaCount: newValue };
}
</script>

<template>
  <div class="flex flex-col gap-6">
    <!-- Mod grid section -->
    <div>
      <h3 class="mb-3 text-lg font-bold text-text-primary">Mod Slots</h3>
      <div class="flex flex-col gap-4 md:flex-row md:items-start">
        <div class="surface rounded-xl p-4">
          <ModGrid
            :rows="2"
            :cols="4"
            :top-row-slots="isWarframe ? 2 : 0"
            :slots="modSlots"
            :arcane-count="isWarframe ? 2 : 0"
            arcane-position="right"
            size="lg"
            interactive
            @slot-click="openModSelector"
          />
        </div>

        <div class="flex-1">
          <p class="mb-2 text-sm text-text-secondary">
            Click an empty slot to add a mod. Click a filled slot to replace it.
          </p>
          <div v-if="components.mods.length === 0" class="text-sm text-text-tertiary">
            No mods selected.
          </div>
          <ul v-else class="flex flex-col gap-2">
            <li
              v-for="(mod, index) in components.mods"
              :key="`${mod.uniqueName}-${index}`"
              class="flex items-center justify-between rounded-lg border border-border bg-bg-tertiary/50 px-3 py-2"
            >
              <div class="flex items-center gap-3">
                <span class="text-sm font-medium text-text-primary">{{ mod.name }}</span>
                <input
                  :value="mod.rank"
                  type="number"
                  min="0"
                  max="10"
                  class="w-16 rounded border border-border bg-bg-secondary px-2 py-1 text-sm text-text-primary focus:border-border-focus focus:outline-none"
                  @change="updateModRank(index, Number(($event.target as HTMLInputElement).value))"
                />
              </div>
              <button
                type="button"
                class="rounded p-1 text-text-tertiary transition-colors hover:bg-accent-red/10 hover:text-accent-red"
                @click="removeMod(index)"
              >
                <Minus :size="16" weight="bold" />
              </button>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Resources & extras -->
    <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
      <div class="flex flex-col gap-1.5">
        <label class="text-sm font-medium text-text-secondary">Forma Count</label>
        <div class="flex items-center gap-2">
          <AppButton type="button" variant="secondary" size="sm" @click="adjustForma(-1)">
            <Minus :size="14" weight="bold" />
          </AppButton>
          <span
            class="flex h-10 min-w-[3rem] items-center justify-center rounded-lg border border-border bg-bg-secondary px-3 font-semibold text-text-primary"
          >
            {{ components.formaCount }}
          </span>
          <AppButton type="button" variant="secondary" size="sm" @click="adjustForma(1)">
            <Plus :size="14" weight="bold" />
          </AppButton>
        </div>
      </div>

      <AppInput v-model="arcanesText" label="Arcanes (comma-separated)" />
      <AppInput v-model="polaritiesText" label="Polarities (comma-separated)" />
      <AppInput v-model="components.helminth" label="Helminth Ability" />
    </div>

    <ModSelector v-if="showModSelector" @add="addMod" @cancel="showModSelector = false" />
  </div>
</template>
