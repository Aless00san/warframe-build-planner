import { defineStore } from 'pinia';
import { ref } from 'vue';

export interface BuildItem {
  id: string;
  name: string;
  type: string;
  visibility: string;
  itemId: string;
}

export const useBuildStore = defineStore('build', () => {
  const builds = ref<BuildItem[]>([]);
  const currentBuild = ref<BuildItem | null>(null);

  return {
    builds,
    currentBuild,
  };
});
