<script setup lang="ts">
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
  <!-- bg-video component here - TODO -->
  <section
    class="relative h-[100vh] min-h-[500px] w-full bg-cover bg-[position:30%_30%] bg-no-repeat object-cover sm:bg-[position:40%_40%] lg:bg-[position:100%_50%]"
    :style="{ backgroundImage: `url('/images/main.png')` }"
  >
    <div class="grid h-full w-full place-items-center bg-primary-950/60 backdrop-brightness-95">
      <div class="flex flex-col items-center gap-[3dvh] text-center text-white [@media(max-height:704px)]:mt-auto">
        <!-- Logo -->
        <icon class="text-[200px]" name="fig:logo-vertical" />

        <!-- Date -->
        <div class="text-center uppercase">
          <span class="block text-4xl font-semibold">June 10-13, 2026</span>
          <span class="block text-lg">Tashkent, Uzbekistan</span>
        </div>

        <!-- Registration button -->
        <div
          class="relative w-[600px] before:absolute before:left-0 before:top-0 before:h-[3px] before:w-full before:bg-[radial-gradient(50%_93.44%_at_50%_0%,_#CCAA77_64.64%,_rgba(204,170,119,0)_100%)]"
        >
          <ui-button
            class="rounded-t-none !bg-secondary-400 uppercase !text-white hover:!bg-secondary-500"
            variant="solid"
            size="lg"
            label="Registration"
            to="/registration"
          />
        </div>

        <!-- Agenda -->
        <ui-button
          class="!bg-white/30 !text-white hover:!bg-white/50"
          variant="flat"
          size="lg"
          color="secondary"
          label="AGENDA"
          to="/agenda"
          rounded
        />
        <!-- <count-timer /> here - TODO -->
        <div class="w-44 border border-secondary-300 py-8"></div>

        <!-- <forum-statistics /> here - TODO -->
        <div class="[@media(max-height:760px)]:hiddena flex w-full flex-wrap items-start justify-center gap-4">
          <div
            v-for="item in statistics"
            class="flex w-40 flex-col items-center justify-center gap-1"
            :key="item.label"
          >
            <span class="text-3xl font-semibold text-secondary-300">{{ item.value }}</span>
            <span class="text-xs font-light uppercase">{{ item.label }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- <div class="absolute bottom-0 w-full grid place-items-center z-20"> - TODO
        <div class="flex flex-col items-center gap-4">
          Pause video
          <button>
            <icon class="text-3xl" name="fig:sound-mute" />
          </button>
          Have question message
          <span>
            If you have questions, or require assistance please contact the Organizing Committee or
            <span class="text-secondary-400">info@tiif.online</span>
          </span>
        </div>
    </div> -->

    <!-- <div class="absolute bottom-0 h-44 w-full bg-primary-gradient"></div> - TODO -->
  </section>
</template>
