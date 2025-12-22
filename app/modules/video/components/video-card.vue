<template>
  <div
    class="group relative cursor-pointer overflow-hidden rounded-lg shadow-lg transition-transform hover:scale-105"
    @click="handleClick"
  >
    <!-- Video Thumbnail -->
    <img class="h-full w-full object-cover" alt="Video thumbnail" :src="thumb" />

    <!-- Overlay -->
    <div class="absolute inset-0 bg-black bg-opacity-0 transition-all duration-300 group-hover:bg-opacity-30"></div>

    <!-- Play Icon -->
    <div class="absolute inset-0 flex items-center justify-center">
      <!-- <div
        class="flex h-20 w-20 rotate-45 transform items-center justify-center bg-yellow-500 bg-opacity-90 transition-transform group-hover:scale-110"
      > -->
      <icon class="text-8xl" name="fig:play" />
      <!-- </div> -->
    </div>
  </div>
</template>

<script setup lang="ts">
interface VideoCardProps {
  thumb: string
  url: string
}

const props = defineProps<VideoCardProps>()

const handleClick = () => {
  window.open(props.url, "_blank")
}
</script>
