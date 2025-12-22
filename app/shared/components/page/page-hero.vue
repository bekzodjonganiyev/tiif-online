<script setup lang="ts">
defineProps<{
  title: string
  image: string
  description?: string
}>()
</script>

<template>
  <section
    class="relative h-[30vh] min-h-[500px] w-full bg-cover bg-[position:30%_30%] bg-no-repeat object-cover sm:bg-[position:40%_40%] lg:bg-[position:100%_10%]"
    :style="{ backgroundImage: `url(${image})` }"
  >
    <div class="absolute inset-0 grid h-full w-full place-items-center bg-primary-950/60 backdrop-brightness-95">
      <div class="text-center text-white">
        <h1 class="mb-2 text-4xl font-bold uppercase">{{ title }}</h1>
        <!-- <p v-if="description" class="max-w-xl text-center">{{ description }}</p> -->
        <div v-html="description" class="max-w-3xl text-center" />
      </div>
    </div>

    <div class="absolute bottom-0 h-44 w-full bg-primary-gradient"></div>
  </section>
</template>

<style scoped>
section {
  z-index: -1;
}
</style>
