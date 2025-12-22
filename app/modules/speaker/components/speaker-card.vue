<template>
  <div class="flex flex-col items-center p-8">
    <div class="relative mb-4 h-48 w-48">
      <img class="h-full w-full rounded-full object-cover shadow-lg" :src="imageUrl || defaultImage" :alt="fullName" />
    </div>

    <h2 class="text-xl font-semibold text-white">
      {{ fullName }}
    </h2>

    <p class="text-xs text-white">
      {{ position }}
    </p>
  </div>
</template>

<script setup lang="ts">
interface SpeakerCardProps {
  fullName: string
  position: string
  imageUrl?: string
}

defineProps<SpeakerCardProps>()

const defaultImage =
  'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"%3E%3Ccircle cx="200" cy="200" r="200" fill="%23e5e7eb"/%3E%3Cpath d="M200 80c-15 0-28 5-38 14s-15 21-15 35c0 15 5 27 15 37s23 14 38 14c16 0 29-5 39-14s15-22 15-37c0-14-5-26-15-35s-23-14-39-14zm0 140c-45 0-82 15-110 44v56h220v-56c-28-29-65-44-110-44z" fill="%23999"/%3E%3C/svg%3E'
</script>

<style scoped>
/* Additional styles if needed */
</style>
