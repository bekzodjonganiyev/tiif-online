<script setup lang="ts">
const { $session } = useNuxtApp()
const { user } = $session
</script>

<template>
  <ui-avatar v-bind="$attrs" class="cursor-pointer" :label="fullName(user?.name!, user?.surname!)" />
</template>
