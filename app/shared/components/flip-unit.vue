<template>
  <div class="flex flex-col items-center gap-4">
    <div class="perspective-1000 relative h-32 w-24 md:h-40 md:w-32">
      <div
        class="absolute top-0 flex h-1/2 w-full items-end justify-center overflow-hidden rounded-t-xl border-b border-black/20 bg-white/10 backdrop-blur-md"
      >
        <span class="translate-y-1/2 text-5xl font-light leading-none text-white md:text-7xl">
          {{ formattedValue }}
        </span>
      </div>

      <div
        class="absolute bottom-0 flex h-1/2 w-full items-start justify-center overflow-hidden rounded-b-xl bg-white/10 backdrop-blur-md"
      >
        <span class="-translate-y-1/2 text-5xl font-light leading-none text-white md:text-7xl">
          {{ formattedValue }}
        </span>
      </div>

      <div class="absolute top-1/2 z-10 h-[1px] w-full bg-black/10"></div>

      <div class="absolute left-0 top-1/2 z-20 -ml-0.5 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-black/40"></div>
      <div class="absolute right-0 top-1/2 z-20 -mr-0.5 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-black/40"></div>
    </div>

    <span class="font-tracking-widest text-xs uppercase text-white/80 md:text-sm">
      {{ label }}
    </span>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue"

const props = defineProps<{
  value: number
  label: string
}>()

const formattedValue = computed(() => {
  return props.value.toString().padStart(2, "0")
})
</script>

<style scoped>
.perspective-1000 {
  perspective: 1000px;
}
</style>
