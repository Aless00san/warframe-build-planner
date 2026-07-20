import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import {
  listBuilds,
  listMyBuilds,
  getBuild,
  createBuild,
  updateBuild,
  deleteBuild,
} from '@/api/builds';
import type { Build, CreateBuildPayload, UpdateBuildPayload } from '@/types';

export const useBuildStore = defineStore('build', () => {
  const builds = ref<Build[]>([]);
  const currentBuild = ref<Build | null>(null);
  const isLoading = ref(false);
  const error = ref<string | null>(null);

  const isCurrentBuildOwner = computed(() => {
    return false;
  });

  function clearError(): void {
    error.value = null;
  }

  function getErrorMessage(err: unknown): string {
    if (typeof err === 'object' && err !== null && 'response' in err) {
      const responseError = (err as { response?: { data?: { error?: { message?: string } } } })
        .response?.data?.error;
      if (responseError?.message) {
        return responseError.message;
      }
    }
    if (err instanceof Error) {
      return err.message;
    }
    return 'An unexpected error occurred';
  }

  async function fetchBuilds(): Promise<void> {
    isLoading.value = true;
    clearError();
    try {
      builds.value = await listBuilds();
    } catch (err) {
      error.value = getErrorMessage(err);
      throw err;
    } finally {
      isLoading.value = false;
    }
  }

  async function fetchMyBuilds(): Promise<void> {
    isLoading.value = true;
    clearError();
    try {
      builds.value = await listMyBuilds();
    } catch (err) {
      error.value = getErrorMessage(err);
      throw err;
    } finally {
      isLoading.value = false;
    }
  }

  async function fetchBuild(id: string): Promise<void> {
    isLoading.value = true;
    clearError();
    try {
      currentBuild.value = await getBuild(id);
    } catch (err) {
      error.value = getErrorMessage(err);
      throw err;
    } finally {
      isLoading.value = false;
    }
  }

  async function create(payload: CreateBuildPayload): Promise<Build> {
    isLoading.value = true;
    clearError();
    try {
      const build = await createBuild(payload);
      currentBuild.value = build;
      if (build.visibility === 'PUBLIC') {
        builds.value.unshift(build);
      }
      return build;
    } catch (err) {
      error.value = getErrorMessage(err);
      throw err;
    } finally {
      isLoading.value = false;
    }
  }

  async function update(id: string, payload: UpdateBuildPayload): Promise<Build> {
    isLoading.value = true;
    clearError();
    try {
      const build = await updateBuild(id, payload);
      currentBuild.value = build;
      const index = builds.value.findIndex((b) => b.id === id);
      if (index !== -1) {
        builds.value[index] = build;
      } else if (build.visibility === 'PUBLIC') {
        builds.value.unshift(build);
      }
      return build;
    } catch (err) {
      error.value = getErrorMessage(err);
      throw err;
    } finally {
      isLoading.value = false;
    }
  }

  async function remove(id: string): Promise<void> {
    isLoading.value = true;
    clearError();
    try {
      await deleteBuild(id);
      builds.value = builds.value.filter((b) => b.id !== id);
      if (currentBuild.value?.id === id) {
        currentBuild.value = null;
      }
    } catch (err) {
      error.value = getErrorMessage(err);
      throw err;
    } finally {
      isLoading.value = false;
    }
  }

  return {
    builds,
    currentBuild,
    isLoading,
    error,
    isCurrentBuildOwner,
    clearError,
    fetchBuilds,
    fetchMyBuilds,
    fetchBuild,
    create,
    update,
    remove,
  };
});
