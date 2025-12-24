<script setup lang="ts">
defineProps<{ icon: string; label: string }>()
</script>

<template>
  <div class="grid place-items-center rounded-md bg-white/10 p-4">
    <div>
      <img :src="icon" :alt="label" />
      <p>{{ label }}</p>
    </div>

    <icon class="absolute bottom-0 left-1/2 text-3xl" name="fig:tringle" />
  </div>
</template>
