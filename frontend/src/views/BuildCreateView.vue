<script setup lang="ts">
import { reactive, ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import {
  PhFloppyDisk as FloppyDisk,
  PhArrowLeft as ArrowLeft,
  PhSpinner as Spinner,
} from '@phosphor-icons/vue';
import { useBuildStore } from '@/stores/buildStore';
import AppButton from '@/components/ui/AppButton.vue';
import AppCard from '@/components/ui/AppCard.vue';
import AppInput from '@/components/ui/AppInput.vue';
import ItemSelector from '@/components/item/ItemSelector.vue';
import BuildComponentsEditor from '@/components/build/BuildComponentsEditor.vue';
import type { CreateBuildPayload } from '@/types';

const router = useRouter();
const buildStore = useBuildStore();

const buildTypes = ['WARFRAME', 'PRIMARY', 'SECONDARY', 'MELEE'] as const;
const visibilities = ['PRIVATE', 'UNLISTED', 'PUBLIC'] as const;

const form = reactive<CreateBuildPayload>({
  name: '',
  description: '',
  visibility: 'PRIVATE',
  type: 'WARFRAME',
  itemId: '',
  components: {
    mods: [],
    arcanes: [],
    formaCount: 0,
    polarities: [],
  },
});

const isSubmitting = ref(false);

const canSubmit = computed(() => {
  return form.name.trim().length > 0 && form.itemId.trim().length > 0 && !isSubmitting.value;
});

async function handleSubmit(): Promise<void> {
  if (!canSubmit.value) return;

  isSubmitting.value = true;
  buildStore.clearError();

  try {
    const created = await buildStore.create(form);
    await router.push({ name: 'build-detail', params: { id: created.id } });
  } finally {
    isSubmitting.value = false;
  }
}
</script>

<template>
  <div class="flex flex-col gap-6">
    <div class="flex items-center gap-4">
      <AppButton :to="{ name: 'builds' }" variant="ghost" size="sm">
        <ArrowLeft :size="16" weight="bold" />
        Back
      </AppButton>
      <h1 class="text-2xl font-extrabold text-text-primary md:text-3xl">Create Build</h1>
    </div>

    <form class="flex flex-col gap-6" @submit.prevent="handleSubmit">
      <!-- Basics -->
      <AppCard class="p-6">
        <h2 class="mb-4 text-lg font-bold text-text-primary">Build Info</h2>
        <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
          <AppInput
            v-model="form.name"
            label="Build Name"
            placeholder="e.g. Endgame Saryn"
            required
          />

          <div class="flex flex-col gap-1.5">
            <label class="text-sm font-medium text-text-secondary">Build Type</label>
            <select
              v-model="form.type"
              class="rounded-lg border border-border bg-bg-secondary px-3.5 py-2.5 text-sm text-text-primary focus:border-border-focus focus:outline-none focus:ring-2 focus:ring-accent-blue-subtle"
            >
              <option v-for="type in buildTypes" :key="type" :value="type">
                {{ type.charAt(0) + type.slice(1).toLowerCase() }}
              </option>
            </select>
          </div>
        </div>

        <div class="mt-4">
          <ItemSelector v-model="form.itemId" :category="form.type" />
        </div>

        <div class="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div class="flex flex-col gap-1.5">
            <label class="text-sm font-medium text-text-secondary">Visibility</label>
            <select
              v-model="form.visibility"
              class="rounded-lg border border-border bg-bg-secondary px-3.5 py-2.5 text-sm text-text-primary focus:border-border-focus focus:outline-none focus:ring-2 focus:ring-accent-blue-subtle"
            >
              <option v-for="v in visibilities" :key="v" :value="v">
                {{ v.charAt(0) + v.slice(1).toLowerCase() }}
              </option>
            </select>
            <p class="text-xs text-text-tertiary">
              Public builds appear in the feed. Private builds are only visible to you.
            </p>
          </div>
        </div>

        <div class="mt-4">
          <AppInput
            v-model="form.description"
            type="textarea"
            label="Description"
            placeholder="Describe your build, playstyle, or notes..."
          />
        </div>
      </AppCard>

      <!-- Components -->
      <AppCard class="p-6">
        <BuildComponentsEditor v-model="form.components" :type="form.type" />
      </AppCard>

      <!-- Error -->
      <AppCard v-if="buildStore.error" class="border-accent-red/30 bg-accent-red/10 p-4">
        <p class="text-sm text-accent-red">{{ buildStore.error }}</p>
      </AppCard>

      <!-- Actions -->
      <div class="flex flex-wrap items-center gap-3">
        <AppButton type="submit" :disabled="!canSubmit || isSubmitting">
          <Spinner v-if="isSubmitting" class="animate-spin" :size="16" weight="bold" />
          <FloppyDisk v-else :size="16" weight="bold" />
          Create Build
        </AppButton>
        <AppButton :to="{ name: 'builds' }" variant="secondary">Cancel</AppButton>
      </div>
    </form>
  </div>
</template>
