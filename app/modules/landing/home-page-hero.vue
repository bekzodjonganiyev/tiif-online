<script setup lang="ts">
// import FlipClock from "./flip-clock.vue"
</script>

<template>
  <!-- bg-video component here - TODO -->
  <section
    class="relative h-[100vh] min-h-[500px] w-full bg-cover bg-[position:30%_30%] bg-no-repeat object-cover sm:bg-[position:40%_40%] lg:bg-[position:100%_50%]"
    data-aos="zoom-out"
    data-aos-delay="150"
    :style="{ backgroundImage: `url('/images/main.png')` }"
  >
    <div class="grid h-full w-full place-items-center bg-primary-950/60 backdrop-brightness-95">
      <div class="flex flex-col items-center gap-16 text-center text-white">
        <div class="flex items-center gap-10">
          <!-- Date -->
          <div class="text-center uppercase" data-aos="fade-right" data-aos-delay="200">
            <span class="block text-center text-4xl font-semibold">
              June 10-13,
              <br />
              2026
            </span>
            <span class="block text-lg">Tashkent, Uzbekistan</span>
          </div>

          <!-- Logo -->
          <icon class="text-[96px]" name="logo:logo-white" data-aos="fade-left" data-aos-delay="200" />
        </div>

        <div data-aos="fade-up" data-aos-delay="200">
          <!-- Forum Number/Title -->
          <h1 class="mb-2 text-6xl font-light italic text-secondary-400">5th Annıversary TIIF</h1>

          <!-- Registration button -->
          <div
            class="relative w-[650px] before:absolute before:left-0 before:top-0 before:h-[3px] before:w-full before:bg-[radial-gradient(50%_93.44%_at_50%_0%,_#CCAA77_64.64%,_rgba(204,170,119,0)_100%)]"
          >
            <ui-button
              class="rounded-t-none !bg-secondary-400 uppercase !text-white hover:!bg-secondary-500"
              variant="solid"
              size="lg"
              label="Registration"
              to="/registration"
            />
          </div>
        </div>

        <!-- <count-timer /> here - TODO -->
        <div class="border border-secondary-300">
          <!-- <flip-clock /> -->
        </div>
      </div>
    </div>

    <div class="absolute bottom-5 z-10 grid w-full place-items-center text-white">
      <div class="flex flex-col items-center gap-4">
        <!-- Pause video -->
        <button>
          <icon class="text-3xl" name="fig:sound-mute" />
        </button>
        <!-- Have question message -->
        <span class="text-slate-300">
          If you have questions, or require assistance please contact the Organizing Committee or
          <a class="text-secondary-400 underline-offset-2 hover:underline" href="mailto:info@tiif.online">
            info@tiif.online
          </a>
        </span>
      </div>
    </div>

    <div class="absolute bottom-0 h-44 w-full bg-primary-gradient"></div>
  </section>
</template>
