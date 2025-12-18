<script setup lang="ts">
import LogoWhite from "@/shared/assets/icons/svg/logo-white.svg"
</script>

<template>
  <header class="fixed top-0 z-30 w-full bg-[#00387499] backdrop-blur-sm">
    <nav class="container flex h-16 items-center justify-between px-4">
      <!-- <div class="">Landing Header</div> -->
      <logo-white class="" />
      <ul class="flex space-x-4">
        <li><a class="text-white hover:underline" href="#">Home</a></li>
        <li><a class="text-white hover:underline" href="#">About</a></li>
        <li><a class="text-white hover:underline" href="#">Contact</a></li>
      </ul>
    </nav>
  </header>
</template>
