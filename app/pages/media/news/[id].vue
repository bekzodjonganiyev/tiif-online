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
    <page-hero title="News Detail Page Title" :image="'/images/post-item.png'" />
    <page-content>
      <div class="grid grid-cols-1 items-start gap-8 lg:grid-cols-4">
        <!-- Post detail -->
        <div class="col-span-full md:col-span-3">
          <img class="h-full w-full rounded-md object-cover" src="/images/post-item.png" alt="Post item" />

          <!-- Date and Views -->
          <div class="mb-4 flex items-center justify-between gap-4 text-sm">
            <div class="flex items-center gap-1">
              <icon class="text-xl" name="fig:date" />
              <span>{{ "12.12.2025" }}</span>
            </div>

            <div class="flex items-center gap-1">
              <icon class="text-xl" name="fig:eye" />
              <span>{{ 122 }}</span>
              <icon class="cursor-pointer text-xl hover:scale-105" name="fig:share-1" />
            </div>
          </div>

          <!-- Title -->
          <p class="mb-4 text-lg font-semibold md:text-2xl">{{ "News detail page title" }}</p>
          <!-- Content -->
          <div
            v-html="
              `<p class='text-white'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aut nulla voluptatem voluptate ipsam illum ducimus assumenda, dolorem, accusamus ipsum voluptates, molestiae placeat deleniti ipsa. Consequuntur sint incidunt voluptates quod accusantium amet vitae a facere officia aut rem cupiditate architecto omnis quis error sapiente eum optio dicta sed, asperiores velit! Sint, amet commodi. Temporibus similique doloribus autem quasi odio dolores repellendus sed. Distinctio fuga neque deleniti. Eius, quae. Ducimus quae culpa, quam magnam fugit molestias quisquam voluptatum quaerat doloremque ad in est animi odio ea veniam cupiditate nostrum nisi expedita? Veritatis quisquam id expedita praesentium blanditiis sit ipsa doloribus? Repellat, porro aliquid. Inventore quaerat fuga vel voluptatem cupiditate! Corporis illo totam illum voluptatibus esse deleniti, quaerat earum nemo cupiditate aut amet. Porro iusto quo odio accusamus commodi dolores, vel, voluptatem iste dolorem deserunt maxime accusantium? Iusto sit dicta consectetur! Vero ducimus repudiandae, quo incidunt aliquam saepe voluptate debitis autem voluptates quas. Sapiente, velit alias eveniet in deleniti illum error voluptates, tempore hic similique perspiciatis! Omnis tempora nam quasi fugiat dolorem harum quo fuga in inventore nostrum architecto, ex unde neque pariatur ad aliquid assumenda vel praesentium, ea rerum obcaecati tempore doloribus facere mollitia. Cumque, soluta illum adipisci architecto consequuntur error nulla tenetur numquam sequi accusamus! Alias harum, voluptates temporibus sint ullam eaque. Laborum obcaecati reiciendis voluptate, delectus voluptatem quae dolor unde velit quam, laudantium consequuntur aliquam quod rem harum. Hic cum inventore minus voluptatum atque fugiat cupiditate, magnam dolore commodi perspiciatis, corporis ipsum magni labore deleniti? Velit, deleniti dolor! Nulla doloremque quibusdam distinctio delectus laborum reprehenderit at rem, quisquam, numquam aliquam inventore asperiores facere praesentium placeat accusamus cum. Reiciendis quia debitis labore sequi laudantium reprehenderit aliquid possimus voluptatem velit illum dolor, dignissimos, officia minima neque nostrum quisquam perspiciatis eius magnam cum, unde dolorem et alias? Quaerat animi ab quod laboriosam cumque?</p>`
            "
            class="prose prose-sm mb-5 max-w-none space-y-6 md:prose-base"
          />
        </div>

        <!-- Other posts -->
        <div>
          <p class="mb-4 text-lg font-semibold md:text-2xl">Other news</p>
          <ul class="max-lg:flex max-lg:gap-4 lg:space-y-4">
            <li v-for="post in posts.slice(0, 3)" v-bind="post" :key="post.id">
              <post-card v-bind="post" />
            </li>
          </ul>
        </div>
      </div>
    </page-content>
  </div>
</template>
