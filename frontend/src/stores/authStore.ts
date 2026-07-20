import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { login, register, logout, fetchCurrentUser, refreshSession } from '@/api/auth';
import type { User, LoginCredentials, RegisterCredentials } from '@/types';

export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(null);
  const isLoading = ref(false);
  const error = ref<string | null>(null);
  const isAuthenticated = computed(() => user.value !== null);

  function setUser(value: User | null): void {
    user.value = value;
  }

  function clearError(): void {
    error.value = null;
  }

  async function initialize(): Promise<void> {
    isLoading.value = true;
    error.value = null;
    try {
      const { user: currentUser } = await refreshSession();
      setUser(currentUser);
    } catch {
      setUser(null);
    } finally {
      isLoading.value = false;
    }
  }

  async function logIn(credentials: LoginCredentials): Promise<void> {
    isLoading.value = true;
    error.value = null;
    try {
      const { user: currentUser } = await login(credentials);
      setUser(currentUser);
    } catch (err) {
      error.value = getErrorMessage(err);
      throw err;
    } finally {
      isLoading.value = false;
    }
  }

  async function signUp(credentials: RegisterCredentials): Promise<void> {
    isLoading.value = true;
    error.value = null;
    try {
      const { user: currentUser } = await register(credentials);
      setUser(currentUser);
    } catch (err) {
      error.value = getErrorMessage(err);
      throw err;
    } finally {
      isLoading.value = false;
    }
  }

  async function logOut(): Promise<void> {
    isLoading.value = true;
    try {
      await logout();
    } finally {
      setUser(null);
      isLoading.value = false;
    }
  }

  async function loadUser(): Promise<void> {
    try {
      const currentUser = await fetchCurrentUser();
      setUser(currentUser);
    } catch {
      setUser(null);
    }
  }

  return {
    user,
    isLoading,
    error,
    isAuthenticated,
    setUser,
    clearError,
    initialize,
    logIn,
    signUp,
    logOut,
    loadUser,
  };
});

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
