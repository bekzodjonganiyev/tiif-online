<script setup lang="ts">
import { LandingHeader } from "@/widgets/layout"
import { LandingFooter } from "@/modules/layout"
</script>

<template>
  <div class="flex min-h-dvh flex-col overflow-x-hidden">
    <landing-header />

    <main class="grow">
      <slot />
    </main>

    <landing-footer />
  </div>
</template>
