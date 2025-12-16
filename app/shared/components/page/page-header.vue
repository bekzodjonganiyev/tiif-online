<script setup lang="ts">
interface IProps {
  label: string
  description: string
}

defineProps<IProps>()
</script>

<template>
  <div class="border-b bg-gray-50 p-4 dark:border-gray-800 dark:bg-gray-900">
    <div class="app-container">
      <div class="flex flex-col items-start gap-3 lg:flex-row lg:gap-8">
        <div>
          <h3 class="text-xl font-bold">
            {{ label }}
          </h3>
          <p class="text-sm text-gray-500 dark:text-gray-400">
            {{ description }}
          </p>
        </div>

        <div class="flex shrink-0 flex-wrap gap-3 sm:flex-row sm:items-center lg:ml-auto">
          <slot />
        </div>
      </div>
    </div>
  </div>
</template>
