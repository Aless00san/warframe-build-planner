<script setup lang="ts">
import { useAuthStore } from '@/stores/authStore';

const auth = useAuthStore();
</script>

<template>
  <nav class="navbar is-primary" role="navigation" aria-label="main navigation">
    <div class="container">
      <div class="navbar-brand">
        <RouterLink :to="{ name: 'home' }" class="navbar-item has-text-weight-bold">
          Warframe Build Planner
        </RouterLink>
      </div>

      <div class="navbar-menu">
        <div class="navbar-start">
          <RouterLink :to="{ name: 'builds' }" class="navbar-item">Builds</RouterLink>
          <RouterLink :to="{ name: 'build-create' }" class="navbar-item">Create</RouterLink>
        </div>

        <div class="navbar-end">
          <div class="navbar-item">
            <div class="buttons">
              <template v-if="auth.isAuthenticated">
                <span class="button is-static">{{ auth.user?.username }}</span>
              </template>
              <template v-else>
                <RouterLink :to="{ name: 'register' }" class="button is-light">
                  Sign up
                </RouterLink>
                <RouterLink :to="{ name: 'login' }" class="button is-light">Log in</RouterLink>
              </template>
            </div>
          </div>
        </div>
      </div>
    </div>
  </nav>
</template>
