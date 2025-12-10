<script setup lang="ts">
// import { breakpointsTailwind } from "@vueuse/core"

import { UserMenu } from "@/modules/user"
import { AdminSidebarSwitcher, AdminThemeSwitcher, AppLanguage } from "@/modules/layout"

// const { sm } = useBreakpoints(breakpointsTailwind)
</script>

<template>
  <header class="app-header">
    <div class="app-header-container">
      <admin-sidebar-switcher />

      <slot />

      <div class="app-header-right">
        <app-language placement="bottom" />
        <admin-theme-switcher />

        <span class="hidden h-9 w-px bg-gray-200 sm:block dark:bg-gray-800" />

        <user-menu />

        <ui-icon-button size="md" variant="white" color="secondary" to="/admin">
          <icon class="text-xl" name="lucide:user" />
        </ui-icon-button>
      </div>
    </div>
  </header>
</template>
