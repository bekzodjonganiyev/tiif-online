<script setup lang="ts">
defineProps<{
  title: string
  image: string
  description?: string
}>()
</script>

<template>
  <section
    v-bind="$attrs"
    class="relative h-[20vh] min-h-[400px] w-full bg-cover bg-[position:30%_30%] bg-no-repeat object-cover sm:bg-[position:40%_40%] lg:bg-[position:100%_0%]"
    :style="{ backgroundImage: `url(${image})` }"
  >
    <!-- data-aos="zoom-out"
      data-aos-delay="50" -->

    <div class="absolute inset-0 grid h-full w-full place-items-center bg-primary-950/60 backdrop-brightness-95">
      <div class="text-center text-white">
        <h1 class="mb-2 text-4xl font-bold uppercase">{{ title }}</h1>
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
