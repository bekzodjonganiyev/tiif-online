<template>
  <div class="group overflow-hidden rounded-lg">
    <!-- Post Image -->
    <div class="relative h-52 w-full">
      <img
        class="h-full w-full object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
        :src="image.url"
        :alt="title"
      />
    </div>

    <!-- Post Content -->
    <div class="space-y-4 bg-white/10 p-4">
      <!-- Date and Views -->
      <div class="flex items-center justify-between gap-4 text-sm">
        <div class="flex items-center gap-1">
          <icon class="text-xl" name="fig:date" />
          <span>{{ date }}</span>
        </div>

        <div class="flex items-center gap-1">
          <icon class="text-xl" name="fig:eye" />
          <span>{{ views }}</span>
          <icon class="cursor-pointer text-xl hover:scale-105" name="fig:share-1" />
        </div>
      </div>

      <!-- Title -->
      <h3 class="line-clamp-3 h-14 text-base font-medium leading-none text-white md:text-lg">
        {{ title }}
      </h3>

      <!-- More Details Button -->
      <ui-button class="w-full !bg-white/20 !text-white hover:!bg-white/30" :to="`/media/news/${id}`">
        <span>More details</span>
        <icon class="text-xl" name="fig:share-2" />
      </ui-button>
    </div>
  </div>
</template>

<script setup lang="ts">
interface PostCardProps {
  id: number
  title: string
  views: number
  image: {
    url: string
    id: number
  }
  date: string
}

defineProps<PostCardProps>()
</script>
