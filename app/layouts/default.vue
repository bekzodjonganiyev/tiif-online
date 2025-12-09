<script setup lang="ts">
</script>

<template>
  <div class="flex min-h-screen flex-col overflow-hidden">
    <header></header>

    <main class="grow">
      <slot />
    </main>

    <footer></footer>

  </div>
</template>
