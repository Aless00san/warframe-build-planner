<script setup lang="ts">
import { reactive, ref, computed, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import {
  PhFloppyDisk as FloppyDisk,
  PhArrowLeft as ArrowLeft,
  PhSpinner as Spinner,
} from '@phosphor-icons/vue';
import { useBuildStore } from '@/stores/buildStore';
import { useAuthStore } from '@/stores/authStore';
import AppButton from '@/components/ui/AppButton.vue';
import AppCard from '@/components/ui/AppCard.vue';
import AppInput from '@/components/ui/AppInput.vue';
import ItemSelector from '@/components/item/ItemSelector.vue';
import BuildComponentsEditor from '@/components/build/BuildComponentsEditor.vue';
import type { BuildComponents, BuildType, BuildVisibility } from '@/types';

interface EditBuildForm {
  name: string;
  description: string;
  visibility: BuildVisibility;
  type: BuildType;
  itemId: string;
  components: BuildComponents;
}

const route = useRoute();
const router = useRouter();
const buildStore = useBuildStore();
const authStore = useAuthStore();

const buildId = computed(() => route.params.id as string);
const buildTypes = ['WARFRAME', 'PRIMARY', 'SECONDARY', 'MELEE'] as const;
const visibilities = ['PRIVATE', 'UNLISTED', 'PUBLIC'] as const;

const defaultComponents: BuildComponents = {
  mods: [],
  arcanes: [],
  formaCount: 0,
  polarities: [],
};

const form = reactive<EditBuildForm>({
  name: '',
  description: '',
  visibility: 'PRIVATE',
  type: 'WARFRAME',
  itemId: '',
  components: { ...defaultComponents },
});
const isSubmitting = ref(false);
const isLoading = ref(true);

const canSubmit = computed(() => !isSubmitting.value);

onMounted(async () => {
  isLoading.value = true;
  try {
    await buildStore.fetchBuild(buildId.value);
    const build = buildStore.currentBuild;
    if (!build) return;

    if (build.userId !== authStore.user?.id) {
      await router.push({ name: 'build-detail', params: { id: buildId.value } });
      return;
    }

    form.name = build.name;
    form.description = build.description ?? '';
    form.type = build.type;
    form.visibility = build.visibility;
    form.itemId = build.itemId;
    form.components = {
      ...defaultComponents,
      ...(build.components || {}),
    };
  } finally {
    isLoading.value = false;
  }
});

async function handleSubmit(): Promise<void> {
  if (!canSubmit.value) return;

  isSubmitting.value = true;
  buildStore.clearError();

  try {
    const updated = await buildStore.update(buildId.value, form);
    await router.push({ name: 'build-detail', params: { id: updated.id } });
  } finally {
    isSubmitting.value = false;
  }
}
</script>

<template>
  <div class="flex flex-col gap-6">
    <div class="flex items-center gap-4">
      <AppButton :to="{ name: 'build-detail', params: { id: buildId } }" variant="ghost" size="sm">
        <ArrowLeft :size="16" weight="bold" />
        Back
      </AppButton>
      <h1 class="text-2xl font-extrabold text-text-primary md:text-3xl">Edit Build</h1>
    </div>

    <div v-if="isLoading" class="surface rounded-xl py-16 text-center">
      <Spinner class="mx-auto animate-spin text-accent-blue" :size="32" weight="bold" />
      <p class="mt-3 text-text-secondary">Loading build...</p>
    </div>

    <form v-else class="flex flex-col gap-6" @submit.prevent="handleSubmit">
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
          Save Changes
        </AppButton>
        <AppButton :to="{ name: 'build-detail', params: { id: buildId } }" variant="secondary">
          Cancel
        </AppButton>
      </div>
    </form>
  </div>
</template>
