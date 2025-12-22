<script setup lang="ts">
import PostCard from "@/modules/post/components/post-card.vue"

const posts: any[] = [
  {
    id: 1,
    title: "How AI Is Transforming Modern Web Development",
    views: 1245,
    image: {
      id: 101,
      url: "/images/video-item.png"
    },
    date: "2025-01-12"
  },
  {
    id: 2,
    title: "Next.js 15 App Router: Best Practices in 2025",
    views: 987,
    image: {
      id: 102,
      url: "/images/video-item.png"
    },
    date: "2025-01-18"
  },
  {
    id: 3,
    title: "Vue 3 + TypeScript: Clean Architecture Guide",
    views: 1560,
    image: {
      id: 103,
      url: "/images/video-item.png"
    },
    date: "2025-01-25"
  },
  {
    id: 4,
    title: "Tailwind CSS Tips for Building Scalable UI",
    views: 734,
    image: {
      id: 104,
      url: "/images/video-item.png"
    },
    date: "2025-02-02"
  },
  {
    id: 5,
    title: "SEO Optimization Techniques for Modern Websites",
    views: 2031,
    image: {
      id: 105,
      url: "/images/video-item.png"
    },
    date: "2025-02-10"
  },
  {
    id: 6,
    title: "Building Secure Auth with JWT in Next.js",
    views: 1189,
    image: {
      id: 106,
      url: "/images/video-item.png"
    },
    date: "2025-02-15"
  }
]
</script>

<template>
  <div class="grid h-full w-full">
    <page-hero title="News" :image="'/images/media.png'" />
    <page-content>
      <div class="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        <post-card v-for="post in posts" v-bind="post" :key="post.id" />
      </div>
    </page-content>
  </div>
</template>
