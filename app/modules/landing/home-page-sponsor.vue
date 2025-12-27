<script setup lang="ts">
import { Vue3Marquee } from "vue3-marquee"

const mediaPartners = [
  "/images/partners/cnn.png",
  "/images/partners/dunyo.png",
  "/images/partners/tvr.png",
  "/images/partners/daryo.png",
  "/images/partners/euronews.png",
  "/images/partners/hudson.png"
]

const partners = [
  "/images/partners/bcg.png",
  "/images/partners/eurouz.png",
  "/images/partners/eb.png",
  "/images/partners/oecd.png",
  "/images/partners/america-uzbek.png",
  "/images/partners/amcham-uzbekistan.png"
]
</script>

<template>
  <section class="w-full bg-[#012D5C] py-10 text-white">
    <!-- Tiff sponsors -->
    <div class="container mb-16">
      <h3 class="mb-6 text-center text-3xl font-semibold uppercase text-secondary-400">Tiff sponsors</h3>
      <div class="grid grid-cols-3 gap-10">
        <div class="space-y-4">
          <div class="platinuim rounded-md p-4 text-center text-lg font-semibold">Platinum Sponsor</div>
          <div class="rounded-md bg-primary-950 p-10 text-center text-lg">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Numquam dolor, voluptate cupiditate odit eius quod
            consequuntur illum in voluptates sed eligendi harum repellat vitae ea doloribus laudantium a veniam
            repellendus.
          </div>
        </div>
        <div class="space-y-4">
          <div class="gold rounded-md p-4 text-center text-lg font-semibold">Gold Sponsor</div>
          <div class="rounded-md bg-primary-950 p-10 text-center text-lg">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Numquam dolor, voluptate cupiditate odit eius quod
            consequuntur illum in voluptates sed eligendi harum repellat vitae ea doloribus laudantium a veniam
            repellendus.
          </div>
        </div>
        <div class="space-y-4">
          <div class="bronze rounded-md p-4 text-center text-lg font-semibold">Bronze Sponsor</div>
          <div class="rounded-md bg-primary-950 p-10 text-center text-lg">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Numquam dolor, voluptate cupiditate odit eius quod
            consequuntur illum in voluptates sed eligendi harum repellat vitae ea doloribus laudantium a veniam
            repellendus.
          </div>
        </div>
      </div>
    </div>

    <!-- Medai partners -->
    <div class="container mb-16">
      <h3 class="mb-6 text-center text-3xl font-semibold uppercase text-secondary-400">MEDIA PARTNERS</h3>
      <client-only>
        <vue3-marquee gradient-length="30%" pause-on-hover clone gradient :duration="30" :gradient-color="[1, 45, 92]">
          <div v-for="(logo, id) in mediaPartners" class="mx-4 rounded-md bg-white px-4 py-2" :key="id">
            <img class="w-fukk h-full object-cover" alt="partners" :src="logo" />
          </div>
        </vue3-marquee>
      </client-only>
    </div>

    <!-- Medai partners -->
    <div class="container">
      <h3 class="mb-6 text-center text-3xl font-semibold uppercase text-secondary-400">PARTNERS</h3>
      <client-only>
        <vue3-marquee gradient-length="30%" pause-on-hover clone gradient :duration="30" :gradient-color="[1, 45, 92]">
          <div v-for="(logo, id) in partners" class="mx-4 rounded-md bg-white px-4 py-2" :key="id">
            <img class="w-fukk h-full object-cover" alt="partners" :src="logo" />
          </div>
        </vue3-marquee>
      </client-only>
    </div>
  </section>
</template>

<style scoped>
.platinuim {
  background: linear-gradient(82.36deg, #e5e5e5 -18.82%, #afafaf 22.58%, #c2c2c2 67.74%, #ffffff 106.62%);
}

.gold {
  background:
    /* radial-gradient(93.49% 546.22% at 6.51% 51.02%, #b6b6b6 0%, #838383 50%, #ececec 75%, #d0d0d0 100%) */
      /* warning: gradient uses a rotation that is not supported by CSS and may not behave as expected */ linear-gradient(
    82.36deg,
    #f0c858 -18.82%,
    #e5bb51 22.58%,
    #b9681d 67.74%,
    #e5bb51 106.62%
  );
}

.bronze {
  background:
    /* radial-gradient(93.49% 546.22% at 6.51% 51.02%, #b6b6b6 0%, #838383 50%, #ececec 75%, #d0d0d0 100%) */
      /* warning: gradient uses a rotation that is not supported by CSS and may not behave as expected */ linear-gradient(
    82.36deg,
    #ffcc97 -18.82%,
    #c97455 22.58%,
    #ac6444 67.74%,
    #ffcd98 106.62%
  );
}
</style>
