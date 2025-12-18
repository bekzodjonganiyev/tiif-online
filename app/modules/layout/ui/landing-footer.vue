<script setup lang="ts">
import FooterUnionRight from "@/shared/assets/icons/svg/footer-union-left.svg"
import FooterUnionLeft from "@/shared/assets/icons/svg/footer-union-right.svg"
</script>

<template>
  <footer class="relative h-[500px] w-full overflow-hidden border-t-2 border-secondary-400 bg-primary-950 text-white">
    <footer-union-left class="absolute bottom-0 left-0 h-full" />
    <footer-union-right class="absolute bottom-0 right-0" />
  </footer>
</template>
