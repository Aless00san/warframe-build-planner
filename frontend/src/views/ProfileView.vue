<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { PhUser as User, PhShield as Shield } from '@phosphor-icons/vue';
import { useAuthStore } from '@/stores/authStore';
import AppCard from '@/components/ui/AppCard.vue';
import AppButton from '@/components/ui/AppButton.vue';
import AppBadge from '@/components/ui/AppBadge.vue';

const route = useRoute();
const auth = useAuthStore();

const username = computed(
  () => (route.params.username as string) || auth.user?.username || 'Unknown'
);
const isCurrentUser = computed(
  () => auth.isAuthenticated && auth.user?.username === username.value
);
const joinDate = computed(() => {
  return new Date().toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
});
</script>

<template>
  <div class="flex flex-col gap-6">
    <AppCard class="overflow-hidden">
      <div class="flex flex-col items-center gap-4 p-6 md:flex-row md:items-start">
        <div
          class="flex h-24 w-24 flex-shrink-0 items-center justify-center rounded-full bg-accent-blue/15 text-accent-blue"
        >
          <User :size="48" weight="bold" />
        </div>

        <div
          class="flex flex-1 flex-col items-center gap-2 text-center md:items-start md:text-left"
        >
          <div class="flex flex-wrap items-center gap-2">
            <h1 class="text-2xl font-extrabold text-text-primary md:text-3xl">{{ username }}</h1>
            <AppBadge v-if="isCurrentUser" variant="blue">
              <Shield :size="12" weight="bold" class="mr-1" />
              You
            </AppBadge>
          </div>
          <p class="text-sm text-text-secondary">Member since {{ joinDate }}</p>

          <div v-if="isCurrentUser" class="mt-2 flex flex-wrap gap-2">
            <AppButton :to="{ name: 'manage-builds' }" variant="secondary" size="sm">
              Manage Builds
            </AppButton>
          </div>
        </div>
      </div>
    </AppCard>

    <div class="grid grid-cols-1 gap-4 sm:grid-cols-3">
      <AppCard class="p-4 text-center">
        <p class="text-2xl font-extrabold text-text-primary">—</p>
        <p class="text-xs uppercase tracking-wider text-text-tertiary">Builds</p>
      </AppCard>
      <AppCard class="p-4 text-center">
        <p class="text-2xl font-extrabold text-text-primary">—</p>
        <p class="text-xs uppercase tracking-wider text-text-tertiary">Likes</p>
      </AppCard>
      <AppCard class="p-4 text-center">
        <p class="text-2xl font-extrabold text-text-primary">—</p>
        <p class="text-xs uppercase tracking-wider text-text-tertiary">Reputation</p>
      </AppCard>
    </div>
  </div>
</template>
