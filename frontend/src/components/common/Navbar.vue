<script setup lang="ts">
import { ref, computed } from 'vue';
import { useRoute } from 'vue-router';
import {
  PhList as List,
  PhX as X,
  PhHexagon as Hexagon,
  PhUser as User,
  PhSignOut as SignOut,
  PhPlus as Plus,
} from '@phosphor-icons/vue';
import ThemeToggle from '@/components/ui/ThemeToggle.vue';
import AppButton from '@/components/ui/AppButton.vue';
import { useAuthStore } from '@/stores/authStore';

const auth = useAuthStore();
const route = useRoute();
const isMobileMenuOpen = ref(false);

interface NavLink {
  name: string;
  label: string;
}

const navLinks: NavLink[] = [
  { name: 'home', label: 'Home' },
  { name: 'builds', label: 'Builds' },
  { name: 'manage-builds', label: 'Manage Builds' },
  { name: 'profile', label: 'Profile' },
];

const visibleNavLinks = computed(() => {
  return navLinks.filter((link) => {
    if (link.name === 'manage-builds' || link.name === 'profile') {
      return auth.isAuthenticated;
    }
    return true;
  });
});

function isActive(name: string): boolean {
  return route.name === name;
}

function closeMobileMenu(): void {
  isMobileMenuOpen.value = false;
}
</script>

<template>
  <header class="sticky top-0 z-50 border-b border-border bg-bg-secondary/80 backdrop-blur-xl">
    <nav
      class="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 md:px-8 lg:px-12"
      aria-label="Main navigation"
    >
      <!-- Logo -->
      <RouterLink :to="{ name: 'home' }" class="flex items-center gap-2 focus-ring rounded-lg">
        <div class="flex h-9 w-9 items-center justify-center rounded-lg bg-accent-blue text-white">
          <Hexagon :size="22" weight="fill" />
        </div>
        <span class="text-lg font-extrabold tracking-tight text-text-primary">
          TENNO<span class="text-accent-blue">FORGE</span>
        </span>
      </RouterLink>

      <!-- Desktop nav -->
      <div class="hidden items-center gap-1 md:flex">
        <RouterLink
          v-for="link in visibleNavLinks"
          :key="link.name"
          :to="{
            name: link.name,
            params: link.name === 'profile' ? { username: auth.user?.username } : undefined,
          }"
          class="relative rounded-lg px-3 py-2 text-sm font-medium transition-colors"
          :class="
            isActive(link.name)
              ? 'text-text-primary'
              : 'text-text-secondary hover:bg-bg-tertiary hover:text-text-primary'
          "
        >
          {{ link.label }}
          <span
            v-if="isActive(link.name)"
            class="absolute bottom-0 left-1/2 h-0.5 w-5 -translate-x-1/2 rounded-full bg-accent-blue"
          />
        </RouterLink>
      </div>

      <!-- Desktop actions -->
      <div class="hidden items-center gap-2 md:flex">
        <ThemeToggle />

        <template v-if="auth.isAuthenticated">
          <AppButton :to="{ name: 'build-create' }" size="sm">
            <Plus :size="16" weight="bold" />
            New Build
          </AppButton>
          <button
            type="button"
            class="rounded-lg p-2 text-text-secondary transition-colors hover:bg-bg-tertiary hover:text-text-primary focus-ring"
            title="Log out"
            @click="auth.logOut()"
          >
            <SignOut :size="20" weight="bold" />
          </button>
        </template>

        <template v-else>
          <AppButton :to="{ name: 'login' }" variant="ghost" size="sm">Log in</AppButton>
          <AppButton :to="{ name: 'register' }" size="sm">Sign up</AppButton>
        </template>
      </div>

      <!-- Mobile menu button -->
      <div class="flex items-center gap-2 md:hidden">
        <ThemeToggle />
        <button
          type="button"
          class="rounded-lg p-2 text-text-secondary transition-colors hover:bg-bg-tertiary hover:text-text-primary focus-ring"
          aria-label="Toggle menu"
          @click="isMobileMenuOpen = !isMobileMenuOpen"
        >
          <X v-if="isMobileMenuOpen" :size="24" weight="bold" />
          <List v-else :size="24" weight="bold" />
        </button>
      </div>
    </nav>

    <!-- Mobile menu -->
    <div
      v-if="isMobileMenuOpen"
      class="border-t border-border bg-bg-secondary/95 backdrop-blur-xl md:hidden"
    >
      <div class="mx-auto max-w-[1440px] space-y-1 px-4 py-3">
        <RouterLink
          v-for="link in visibleNavLinks"
          :key="link.name"
          :to="{
            name: link.name,
            params: link.name === 'profile' ? { username: auth.user?.username } : undefined,
          }"
          class="flex items-center rounded-lg px-3 py-2.5 text-sm font-medium transition-colors"
          :class="
            isActive(link.name)
              ? 'bg-accent-blue-subtle text-accent-blue'
              : 'text-text-secondary hover:bg-bg-tertiary hover:text-text-primary'
          "
          @click="closeMobileMenu"
        >
          <User v-if="link.name === 'profile'" :size="18" class="mr-3" />
          <span v-else class="mr-3 w-[18px]" />
          {{ link.label }}
        </RouterLink>

        <div class="my-2 border-t border-border" />

        <template v-if="auth.isAuthenticated">
          <AppButton
            :to="{ name: 'build-create' }"
            class="w-full"
            size="md"
            @click="closeMobileMenu"
          >
            <Plus :size="18" weight="bold" />
            New Build
          </AppButton>
          <button
            type="button"
            class="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-text-secondary transition-colors hover:bg-bg-tertiary hover:text-text-primary"
            @click="
              auth.logOut();
              closeMobileMenu();
            "
          >
            <SignOut :size="18" weight="bold" />
            Log out
          </button>
        </template>

        <template v-else>
          <AppButton
            :to="{ name: 'login' }"
            variant="secondary"
            class="w-full"
            size="md"
            @click="closeMobileMenu"
          >
            Log in
          </AppButton>
          <AppButton :to="{ name: 'register' }" class="w-full" size="md" @click="closeMobileMenu">
            Sign up
          </AppButton>
        </template>
      </div>
    </div>
  </header>
</template>
