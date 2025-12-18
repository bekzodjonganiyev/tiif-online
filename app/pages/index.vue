<script setup lang="ts">
import Image from "../../public/images/registration.png"

definePageMeta({
  layout: "default"
})
</script>

<template>
  <div class="grid h-full w-full place-items-center">
    <page-hero title="Welcome" description="Welcome to the registration page" :image="Image" />
    <ui-button class="" to="/admin" rounded color="white">Admin</ui-button>
  </div>
</template>
