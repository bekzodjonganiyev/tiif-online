<script setup lang="ts">
defineProps<{
  disableNegativeMargin?: boolean
}>()
</script>

<template>
  <section class="w-full bg-primary-950 pb-20 text-white">
    <div v-bind="$attrs" class="container" :class="{ '-mt-32': !disableNegativeMargin }">
      <slot />
    </div>
  </section>
</template>

<style scoped></style>
