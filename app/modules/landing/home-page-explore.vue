<script setup lang="ts">
import Union from "@/shared/assets/icons/svg/home-page-explore-union.svg"
</script>

<template>
  <section class="relative overflow-hidden">
    <div>
      <img class="-mb-[68px] w-full" src="/images/home-page-explore/new-uzb.png" alt="Tiif online" />
    </div>

    <div class="absolute top-1/3 flex w-full items-center justify-between">
      <h2 class="text-3xl font-semibold text-secondary-400">
        Explore the
        <br />
        Investment Portal
      </h2>
      <div>
        <a
          class="mb-4 block rounded-md border border-secondary-300 bg-white/5 p-2"
          href="https://invest.gov.uz"
          target="_blank"
        >
          <img src="/images/invest-uzb.png" alt="Ivestment portal" />
        </a>
        <p class="text-right text-lg font-light leading-5">
          The Big Country
          <br />
          with Big
          <br />
          opportunities
        </p>
      </div>
    </div>

    <union class="absolute -bottom-1/2 z-0 h-full w-full" />
  </section>
</template>
