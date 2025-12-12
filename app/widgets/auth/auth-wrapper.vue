<script setup lang="ts">
import Logo from "~/shared/assets/icons/svg/logo.svg"
// import { AdminThemeSwitcher } from "@/modules/layout"

interface IProps {
  heading: string
  description: string
}

defineProps<IProps>()
</script>

<template>
  <section class="bg-radial grid min-h-dvh place-items-center">
    <div class="z-10 mx-auto flex h-full w-full max-w-md flex-col p-4 sm:h-auto">
      <div class="mb-4 flex grow items-center gap-3">
        <nuxt-link-locale to="/">
          <logo class="h-28 w-28" />
        </nuxt-link-locale>

        <!-- <admin-theme-switcher class="ml-auto" /> -->
      </div>

      <h1 class="mb-2 text-2xl font-bold md:text-3xl">{{ heading }}</h1>

      <p class="mb-6 text-sm text-gray-600 md:text-base dark:text-gray-400">
        {{ description }}
      </p>

      <slot />
      <div class="grow" />
    </div>
  </section>
</template>
