<script setup lang="ts">
import { UserMenu } from "@/modules/user"
import { AdminSidebarSwitcher /* AdminThemeSwitcher, LangSwitcher */ } from "@/modules/layout"
</script>

<template>
  <header class="app-header">
    <div class="app-header-container">
      <admin-sidebar-switcher />

      <slot />

      <div class="app-header-right">
        <!-- <lang-switcher placement="bottom" /> -->
        <!-- <admin-theme-switcher /> -->

        <!-- <span class="hidden h-9 w-px bg-gray-200 sm:block dark:bg-gray-800" /> -->

        <user-menu />
      </div>
    </div>
  </header>
</template>
