<script setup lang="ts">
import { VideoCard } from "@/modules/video"

const videos = [
  {
    thumb: "/images/video-item.png",
    url: "https://www.youtube.com/watch?v=1a2b3c4d"
  },
  {
    thumb: "/images/video-item.png",
    url: "https://www.youtube.com/watch?v=5e6f7g8h"
  },
  {
    thumb: "/images/video-item.png",
    url: "https://www.youtube.com/watch?v=9i0j1k2l"
  },
  {
    thumb: "/images/video-item.png",
    url: "https://www.youtube.com/watch?v=3m4n5o6p"
  },
  {
    thumb: "/images/video-item.png",
    url: "https://www.youtube.com/watch?v=7q8r9s0t"
  },
  {
    thumb: "/images/video-item.png",
    url: "https://www.youtube.com/watch?v=u1v2w3x4"
  }
]
</script>

<template>
  <div class="grid h-full w-full">
    <page-hero title="Videos" :image="'/images/media.png'" />
    <page-content>
      <div class="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        <video-card v-for="(video, id) in videos" v-bind="video" :key="id" />
      </div>
    </page-content>
  </div>
</template>
