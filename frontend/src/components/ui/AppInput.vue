<script setup lang="ts">
import { computed } from 'vue';

const props = withDefaults(
  defineProps<{
    modelValue: string | undefined;
    label?: string;
    placeholder?: string;
    type?: 'text' | 'email' | 'password' | 'search' | 'number' | 'textarea';
    error?: string;
    required?: boolean;
    disabled?: boolean;
  }>(),
  {
    label: undefined,
    placeholder: undefined,
    type: 'text',
    error: undefined,
    required: false,
    disabled: false,
  }
);

const emit = defineEmits<{
  'update:modelValue': [value: string];
}>();

const inputValue = computed({
  get: () => props.modelValue ?? '',
  set: (value: string) => emit('update:modelValue', value),
});

const inputClasses =
  'w-full rounded-lg border border-border bg-bg-secondary px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-tertiary transition-colors focus:border-border-focus focus:outline-none focus:ring-2 focus:ring-accent-blue-subtle disabled:cursor-not-allowed disabled:opacity-60';
</script>

<template>
  <div class="flex flex-col gap-1.5">
    <label v-if="label" class="text-sm font-medium text-text-secondary">
      {{ label }}
      <span v-if="required" class="text-accent-red">*</span>
    </label>

    <div v-if="type === 'textarea'" class="relative">
      <slot name="prefix" />
      <textarea
        v-model="inputValue"
        :placeholder="placeholder"
        :disabled="disabled"
        :class="[inputClasses, 'min-h-[100px] resize-y']"
      />
    </div>
    <div v-else class="relative">
      <slot name="prefix" />
      <input
        v-model="inputValue"
        :type="type"
        :placeholder="placeholder"
        :disabled="disabled"
        :class="[$slots.prefix ? 'pl-9' : '', inputClasses]"
      />
    </div>

    <p v-if="error" class="text-xs text-accent-red">{{ error }}</p>
  </div>
</template>
