<script setup lang="ts">
import FooterUnionRight from "@/shared/assets/icons/svg/footer-union-left.svg"
import FooterUnionLeft from "@/shared/assets/icons/svg/footer-union-right.svg"
</script>

<template>
  <footer
    class="relative grid min-h-[500px] w-full place-items-center overflow-hidden border-t-2 border-secondary-400 bg-primary-950 py-10 text-white"
  >
    <!-- O'ng va chap tomondagi Naqshlar -->
    <footer-union-left class="absolute bottom-0 left-0 h-full" />
    <footer-union-right class="absolute bottom-0 right-0" />

    <!-- Content -->
    <div>
      <div class="mb-5 flex items-center justify-center gap-3 md:gap-5">
        <nuxt-link class="grid place-items-center rounded-md bg-white/10 p-2" href="#">
          <icon class="text-xl md:text-2xl" name="fig:x" />
        </nuxt-link>
        <nuxt-link class="grid place-items-center rounded-md bg-white/10 p-2" href="#">
          <icon class="text-xl md:text-2xl" name="fig:insta" />
        </nuxt-link>
        <nuxt-link class="grid place-items-center rounded-md bg-white/10 p-2" href="#">
          <icon class="text-xl md:text-2xl" name="fig:youtube" />
        </nuxt-link>
        <nuxt-link to="/">
          <icon class="text-6xl md:text-8xl" name="fig:logo" />
        </nuxt-link>
        <nuxt-link class="grid place-items-center rounded-md bg-white/10 p-2" href="#">
          <icon class="text-xl md:text-2xl" name="fig:telegram" />
        </nuxt-link>
        <nuxt-link class="grid place-items-center rounded-md bg-white/10 p-2" href="#">
          <icon class="text-xl md:text-2xl" name="fig:facebook" />
        </nuxt-link>
        <nuxt-link class="grid place-items-center rounded-md bg-white/10 p-2" href="#">
          <icon class="text-xl md:text-2xl" name="fig:linkedin" />
        </nuxt-link>
      </div>

      <p class="mb-5 text-center font-medium md:text-2xl">Tashkent International Investment Forum © 2026</p>

      <div class="flex items-end justify-center gap-8 max-md:flex-col">
        <div class="flex flex-col items-center gap-2 rounded-md bg-white/10 p-4 max-md:w-full">
          <icon class="text-3xl" name="fig:committee" />

          <span class="mt-2 text-center font-light">Organizing Committee</span>

          <div>
            <a href="tel:+998999999999">+998 (33) 806 33 29</a>
            <br />
            <a href="tel:+998999999999">+998 (95) 031 13 33</a>
          </div>
        </div>

        <div class="flex flex-col items-center gap-2 rounded-md bg-white/10 p-4 max-md:w-full">
          <icon class="text-2xl" name="fig:call" />

          <span class="mt-2 text-center font-light">Call centere</span>

          <div>
            <a href="tel:+998999999999">71 202 02 10</a>
          </div>
        </div>

        <div class="flex flex-col items-center gap-2 rounded-md bg-white/10 p-4 max-md:w-full">
          <div class="flex items-center gap-2">
            <icon class="text-2xl" name="fig:telegram" />
            <icon class="text-2xl" name="fig:whatsapp" />
          </div>

          <span class="mt-2 text-center font-light">Telegram & Whatsapp</span>

          <div>
            <a href="tel:+998999999999">+998 (33) 806 33 29</a>
            <br />
            <a href="tel:+998999999999">+998 (95) 031 13 33</a>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>
