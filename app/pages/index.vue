<script setup lang="ts">
import { HomePageHero } from "@/modules/landing"
import HomePageVideo from "~/modules/landing/home-page-video.vue"
import HomePageExplore from "~/modules/landing/home-page-explore.vue"
import HomePageSponsor from "~/modules/landing/home-page-sponsor.vue"

const router = useRouter()
</script>

<template>
  <div class="grid h-full w-full place-items-center">
    <home-page-hero />
    <page-content class="pb-0 pt-4" disable-negative-margin>
      <home-page-video />
      <home-page-explore />
    </page-content>
    <home-page-sponsor />
  </div>
</template>
