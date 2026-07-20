import { defineStore } from 'pinia';
import { ref, watch, onMounted } from 'vue';

type Theme = 'dark' | 'light';

const STORAGE_KEY = 'tennoforge-theme';

function getInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'dark';

  const stored = window.localStorage.getItem(STORAGE_KEY) as Theme | null;
  if (stored === 'dark' || stored === 'light') {
    return stored;
  }

  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

function applyTheme(theme: Theme): void {
  if (typeof document === 'undefined') return;
  document.documentElement.setAttribute('data-theme', theme);
}

export const useThemeStore = defineStore('theme', () => {
  const theme = ref<Theme>(getInitialTheme());

  function setTheme(value: Theme): void {
    theme.value = value;
  }

  const toggleTheme = (): void => {
    theme.value = theme.value === 'dark' ? 'light' : 'dark';
  };

  onMounted(() => {
    applyTheme(theme.value);
  });

  watch(theme, (value) => {
    applyTheme(value);
    window.localStorage.setItem(STORAGE_KEY, value);
  });

  return {
    theme,
    isDark: (): boolean => theme.value === 'dark',
    setTheme,
    toggleTheme,
  };
});
