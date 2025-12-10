<script setup lang="ts">
import { breakpointsTailwind } from "@vueuse/core"
import type { SidebarItem } from "vue-sidebar-menu"

import { SidebarMenu } from "vue-sidebar-menu"
import { useLayoutStore } from "@/modules/layout"
import type { SidebarMenuList } from "@/modules/layout"

// Components

const { t } = useI18n()
const store = useLayoutStore()
const localePath = useLocalePath()
const breakpoints = useBreakpoints(breakpointsTailwind)

const isLaptop = breakpoints.greaterOrEqual("lg")
const isCollapsed = ref(store.sidebarIsCollapsed || false)

const menu = computed<SidebarMenuList>(() => [
  {
    title: t("labels.dashboard"),
    icon: { element: "icon", class: "text-xl", attributes: { name: "lucide:layout-dashboard" } },
    href: localePath("/admin")
  },
  {
    title: t("labels.measurements"),
    icon: { element: "icon", class: "text-xl", attributes: { name: "lucide:notebook" } },
    href: localePath("/admin/measurements")
  },
  {
    title: t("labels.countries"),
    icon: { element: "icon", class: "text-xl", attributes: { name: "lucide:notebook" } },
    href: localePath("/admin/countries")
  },
  {
    title: t("labels.regions"),
    icon: { element: "icon", class: "text-xl", attributes: { name: "lucide:notebook" } },
    href: localePath("/admin/regions")
  },
  {
    title: t("labels.banks"),
    icon: { element: "icon", class: "text-xl", attributes: { name: "lucide:notebook" } },
    href: localePath("/admin/banks")
  }
])

const onOverlayClick = () => (store.sidebarIsShown = false)

const onItemClick = (event: Event, item: SidebarItem) => {
  if (item.href) store.sidebarIsShown = false
}

const onMouseOver = () => {
  if (store.sidebarIsCollapsed) isCollapsed.value = false
}

const onMouseOut = () => {
  if (store.sidebarIsCollapsed) isCollapsed.value = true
}

watch(
  () => store.sidebarIsCollapsed,
  (value) => (isCollapsed.value = value || false)
)

watch(isLaptop, (value) => {
  if (store.sidebarIsCollapsed) {
    store.sidebarIsCollapsed = value
    isCollapsed.value = value
  }
})
</script>

<template>
  <div @mouseenter="onMouseOver" @mouseleave="onMouseOut">
    <transition name="app-sidebar-slide" mode="out-in">
      <sidebar-menu
        v-show="store.sidebarIsShown"
        class="app-sidebar lg:!flex"
        hide-toggle
        disable-hover
        width="256px"
        width-collapsed="65px"
        :menu="menu"
        :collapsed="isCollapsed"
        @item-click="onItemClick"
      >
        <template #header>
          <div class="app-sidebar-header h-[61px]">
            <nuxt-link-locale class="flex shrink-0 items-center" to="/">
              <span class="font-mono text-[39px] font-bold uppercase leading-none">D</span>
              <span class="font-mono text-[39px] font-bold uppercase leading-none text-primary-600">M</span>

              <transition name="fade">
                <div
                  v-if="!isCollapsed"
                  class="ml-3 flex flex-col justify-start font-mono text-xl font-semibold uppercase italic"
                >
                  <span class="leading-none">Data</span>
                  <span class="text-xs leading-none text-primary-600">Miit</span>
                </div>
              </transition>
            </nuxt-link-locale>
          </div>
        </template>

        <template #dropdown-icon>
          <icon class="text-lg" name="lucide:chevron-right" />
        </template>
      </sidebar-menu>
    </transition>
  </div>

  <!-- Overlay -->
  <transition name="app-sidebar-overlay" mode="out-in">
    <div v-if="store.sidebarIsShown && !isLaptop" class="app-sidebar-overlay" @click="onOverlayClick" />
  </transition>
</template>
