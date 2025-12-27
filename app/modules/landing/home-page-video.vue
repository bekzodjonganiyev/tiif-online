<script setup lang="ts">
// import LeftUnion from "@/shared/assets/icons/svg/home-page-video-union-left.svg"
// import RightUnion from "@/shared/assets/icons/svg/home-page-video-union-right.svg"

const statistics = [
  {
    label: "Heads of States and Governments",
    value: "7"
  },
  {
    label: "Speakers and Moderators",
    value: "200+"
  },
  {
    label: "International Guests",
    value: "3000+"
  },
  {
    label: "Partners and Sponsors",
    value: "30+"
  },
  {
    label: "Countries Represented",
    value: "95+"
  },
  {
    label: "Total Audience",
    value: "1 bln."
  },
  {
    label: "Total Value of Agreements",
    value: "30 bln. $"
  }
]
</script>

<template>
  <section class="relative mb-16">
    <div class="mb-16 grid grid-cols-2 place-items-center gap-10">
      <!-- Title and desc -->
      <div>
        <h2 class="mb-4 text-3xl font-semibold text-secondary-400">
          Tashkent
          <br />
          International
          <br />
          Investment Forum
        </h2>
        <p class="text-lg font-light">
          The Tashkent International Investment Forum is an internationally recognised space that platforms the
          high-growth potential of Uzbekistan and other Central Asian markets.
        </p>
      </div>
      <!-- Video -->
      <div class="relative">
        <img src="/images/home-page-video-union.png" alt="Tiif online" />
        <icon
          class="absolute left-2 top-1/2 -translate-y-1/2 cursor-pointer text-7xl text-secondary-400 hover:opacity-80"
          name="fig:play"
        />
      </div>
      <!-- Description -->
      <div class="col-span-full">
        <p>
          Uzbekistan stands at an important moment in its history. With foreign direct investment in the country
          fast-growing, it is targeting further dynamic growth and development. As it continues to pursue an ambitious
          program of reform and economic modernisation, the Government recognises the vital role that foreign investment
          plays in driving sustainable progress.
        </p>
        <br />
        <p>
          The Forum convenes investors from across the globe to showcase the significant investment opportunities that
          Uzbekistan presents across various sectors including energy, infrastructure, agriculture, tourism, mining and
          the digital economy. Inaugurated in 2022, the Tashkent International Investment Forum was launched to foster
          collaboration and deal-making with international partners as the region pursues its long-term goals of
          sustainable growth and development.
        </p>
        <br />
        <p>
          The Forum provides foreign investors with a gateway into the New Uzbekistan: the big country with big
          opportunities.
        </p>
      </div>
    </div>

    <!-- Statistics -->
    <div class="flex w-full flex-wrap items-start justify-around max-xl:gap-4">
      <div v-for="item in statistics" class="flex w-40 flex-col items-center justify-center gap-1" :key="item.label">
        <span class="text-3xl font-semibold text-secondary-300">{{ item.value }}</span>
        <span class="text-center text-xs font-light uppercase">{{ item.label }}</span>
      </div>
    </div>

    <!-- Absolute unions -->
    <!-- <left-union class="absolute right-[90%] bottom-[15%] " />
    <right-union class="absolute top-1/4 left-[90%] " /> -->
  </section>
</template>
