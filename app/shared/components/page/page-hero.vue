<script setup lang="ts">
defineProps<{
  title: string
  image: string
  description?: string
}>()
</script>

<template>
  <section class="relative h-[500px] w-full" :style="{ backgroundImage: `url(${image})` }">
    <div class="absolute inset-0 grid h-full w-full place-items-center bg-primary-950/60 backdrop-brightness-95">
      <div class="text-center text-white">
        <h1 class="mb-2 text-4xl font-bold">{{ title }}</h1>
        <p v-if="description" class="max-w-xl">{{ description }}</p>
      </div>
    </div>

    <div class="absolute bottom-0 h-44 w-full bg-primary-gradient"></div>
  </section>
</template>

<style scoped>
section {
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  z-index: -1;
}
</style>
