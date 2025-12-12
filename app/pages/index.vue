<script setup lang="ts">
import Image from "../../public/images/Main.png"

definePageMeta({
  layout: "default"
})
</script>

<template>
  <div class="relative grid h-full w-full place-items-center border">
    <ui-button class="absolute right-1/4 top-5 w-28 translate-x-4" to="/admin" rounded color="white">Admin</ui-button>
    <img alt="Main Image" :src="Image" />
  </div>
</template>
