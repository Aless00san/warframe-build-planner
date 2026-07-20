<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/authStore';
import AppCard from '@/components/ui/AppCard.vue';
import AppInput from '@/components/ui/AppInput.vue';
import AppButton from '@/components/ui/AppButton.vue';
import { PhHexagon as Hexagon, PhSpinner as Spinner } from '@phosphor-icons/vue';

const router = useRouter();
const auth = useAuthStore();

const email = ref('');
const username = ref('');
const password = ref('');
const confirmPassword = ref('');
const validationError = ref<string | null>(null);

async function handleSubmit(): Promise<void> {
  validationError.value = null;
  auth.clearError();

  if (password.value !== confirmPassword.value) {
    validationError.value = 'Passwords do not match';
    return;
  }

  if (password.value.length < 8) {
    validationError.value = 'Password must be at least 8 characters';
    return;
  }

  try {
    await auth.signUp({
      email: email.value,
      username: username.value,
      password: password.value,
    });
    await router.push({ name: 'home' });
  } catch {
    // error is already captured in auth.error
  }
}
</script>

<template>
  <div class="flex min-h-[60vh] items-center justify-center py-8">
    <div class="w-full max-w-md">
      <div class="mb-8 text-center">
        <div class="mb-3 flex justify-center">
          <div
            class="flex h-14 w-14 items-center justify-center rounded-xl bg-accent-blue text-white"
          >
            <Hexagon :size="32" weight="fill" />
          </div>
        </div>
        <h1 class="text-2xl font-extrabold text-text-primary">Join TENNOFORGE</h1>
        <p class="mt-1 text-sm text-text-secondary">Create an account to share your builds.</p>
      </div>

      <AppCard class="p-6">
        <form class="flex flex-col gap-4" @submit.prevent="handleSubmit">
          <AppInput
            v-model="email"
            type="email"
            label="Email"
            placeholder="email@example.com"
            autocomplete="email"
            required
          />
          <AppInput
            v-model="username"
            label="Username"
            placeholder="TennoOperator"
            autocomplete="username"
            required
          />
          <AppInput
            v-model="password"
            type="password"
            label="Password"
            placeholder="••••••••"
            autocomplete="new-password"
            required
          />
          <AppInput
            v-model="confirmPassword"
            type="password"
            label="Confirm password"
            placeholder="••••••••"
            autocomplete="new-password"
            required
          />

          <AppCard
            v-if="validationError || auth.error"
            class="border-accent-red/30 bg-accent-red/10 p-3"
          >
            <p class="text-sm text-accent-red">{{ validationError || auth.error }}</p>
          </AppCard>

          <AppButton type="submit" class="w-full" :disabled="auth.isLoading">
            <Spinner v-if="auth.isLoading" class="animate-spin" :size="18" weight="bold" />
            Sign up
          </AppButton>
        </form>

        <p class="mt-4 text-center text-sm text-text-secondary">
          Already have an account?
          <RouterLink
            :to="{ name: 'login' }"
            class="font-semibold text-accent-blue hover:underline"
          >
            Log in
          </RouterLink>
        </p>
      </AppCard>
    </div>
  </div>
</template>
