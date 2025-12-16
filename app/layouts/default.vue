<script setup lang="ts"></script>

<template>
  <div class="flex min-h-screen flex-col overflow-hidden">
    <header>Header</header>

    <main class="grow">
      <slot />
    </main>

    <footer>Footer</footer>
  </div>
</template>
