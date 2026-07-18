import { defineStore } from 'pinia';
import { ref } from 'vue';

export interface Item {
  uniqueName: string;
  name: string;
  category: string;
  imageUrl?: string;
}

export const useItemStore = defineStore('item', () => {
  const items = ref<Item[]>([]);

  return {
    items,
  };
});
