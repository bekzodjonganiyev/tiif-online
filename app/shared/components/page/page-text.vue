<script setup lang="ts">
defineProps<{ title: string }>()
</script>

<template>
  <div class="w-full rounded-lg bg-white/10 p-6 text-white">
    <h1 class="mb-4 font-semibold md:text-2xl">{{ title }}</h1>
    <div class="mb-4 h-0.5 w-full bg-secondary-200"></div>
    <slot />
  </div>
</template>
