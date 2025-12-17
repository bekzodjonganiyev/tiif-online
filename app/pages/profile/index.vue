<script setup lang="ts">
definePageMeta({
  private: true,
  middleware: ["auth"]
})
</script>

<template>
  <div>
    <h1>User Profile</h1>
    <p>Name:</p>
    <p>Email:</p>
  </div>
</template>
