import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { listItems, getItem } from '@/api/items';
import type { Item } from '@/types';

export const useItemStore = defineStore('item', () => {
  const items = ref<Item[]>([]);
  const itemCache = ref<Record<string, Item>>({});
  const currentItem = ref<Item | null>(null);
  const isLoading = ref(false);
  const error = ref<string | null>(null);

  const itemByUniqueName = computed(() => {
    const map: Record<string, Item> = { ...itemCache.value };
    for (const item of items.value) {
      map[item.uniqueName] = item;
    }
    return map;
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

  async function searchItems(category: string, query = ''): Promise<void> {
    isLoading.value = true;
    clearError();
    try {
      items.value = await listItems(category, query);
    } catch (err) {
      error.value = getErrorMessage(err);
      throw err;
    } finally {
      isLoading.value = false;
    }
  }

  async function fetchItem(uniqueName: string): Promise<void> {
    if (itemCache.value[uniqueName]) {
      currentItem.value = itemCache.value[uniqueName];
      return;
    }

    isLoading.value = true;
    clearError();
    try {
      const item = await getItem(uniqueName);
      itemCache.value[uniqueName] = item;
      currentItem.value = item;
    } catch (err) {
      error.value = getErrorMessage(err);
      throw err;
    } finally {
      isLoading.value = false;
    }
  }

  async function getItemByUniqueName(uniqueName: string): Promise<Item | null> {
    if (itemByUniqueName.value[uniqueName]) {
      return itemByUniqueName.value[uniqueName];
    }
    try {
      const item = await getItem(uniqueName);
      itemCache.value[uniqueName] = item;
      return item;
    } catch {
      return null;
    }
  }

  function clearItems(): void {
    items.value = [];
  }

  return {
    items,
    itemCache,
    currentItem,
    isLoading,
    error,
    clearError,
    searchItems,
    fetchItem,
    getItemByUniqueName,
    clearItems,
    itemByUniqueName,
  };
});
