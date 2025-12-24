<script setup lang="ts">
import { useLayoutStore } from "@/modules/layout"
import { AdminSidebar, AdminHeader } from "@/widgets/layout"

const store = useLayoutStore()
</script>

<template>
  <div>
    <admin-sidebar />

    <div class="duration-300 ease-in-out" :class="store.contentLgMargin">
      <div class="app-content">
        <admin-header />

        <main class="bg-white">
          <slot />
        </main>
      </div>
    </div>
  </div>
</template>
