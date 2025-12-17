<script setup lang="ts">
const { $adminSession } = useNuxtApp()
const { user } = $adminSession
</script>

<template>
  <ui-avatar v-bind="$attrs" class="cursor-pointer" :label="fullName(user?.name!, user?.surname!)" />
</template>
