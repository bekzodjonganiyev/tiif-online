<script setup lang="ts">
import { SidebarMenu } from "vue-sidebar-menu"
import { breakpointsTailwind } from "@vueuse/core"
import type { SidebarItem } from "vue-sidebar-menu"

import LogoSymbol from "@/shared/assets/icons/svg/logo-symbol.svg"
import LogoText from "@/shared/assets/icons/svg/logo-text.svg"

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
    title: t("labels.applications"),
    icon: { element: "icon", class: "text-xl", attributes: { name: "lucide:layout-dashboard" } },
    href: localePath("/admin/applications")
  },
  {
    title: t("labels.media"),
    icon: { element: "icon", class: "text-xl", attributes: { name: "lucide:layout-dashboard" } },
    child: [
      {
        title: t("labels.post"),
        icon: { element: "icon", class: "text-xl", attributes: { name: "lucide:newspaper" } },
        href: localePath("/admin/post")
      },
      {
        title: t("labels.video"),
        icon: { element: "icon", class: "text-xl", attributes: { name: "lucide:video" } },
        href: localePath("/admin/video")
      }
    ]
  },
  {
    title: t("labels.services"),
    icon: { element: "icon", class: "text-xl", attributes: { name: "lucide:layout-dashboard" } },
    child: [
      {
        title: t("labels.hotel"),
        icon: { element: "icon", class: "text-xl", attributes: { name: "lucide:hotel" } },
        href: localePath("/admin/hotel")
      },
      {
        title: t("labels.restaurant"),
        icon: { element: "icon", class: "text-xl", attributes: { name: "lucide:utensils" } },
        href: localePath("/admin/restaurant")
      },
      {
        title: t("labels.rental"),
        icon: { element: "icon", class: "text-xl", attributes: { name: "lucide:car-front" } },
        href: localePath("/admin/rental")
      }
    ]
  },
  {
    title: t("labels.forum"),
    icon: { element: "icon", class: "text-xl", attributes: { name: "lucide:layout-dashboard" } },
    child: [
      {
        title: t("labels.session"),
        icon: { element: "icon", class: "text-xl", attributes: { name: "lucide:user" } },
        href: localePath("/admin/session")
      },
      {
        title: t("labels.event"),
        icon: { element: "icon", class: "text-xl", attributes: { name: "lucide:calendar" } },
        href: localePath("/admin/event")
      },
      {
        title: t("labels.direction"),
        icon: { element: "icon", class: "text-xl", attributes: { name: "lucide:compass" } },
        href: localePath("/admin/direction")
      },
      {
        title: t("labels.category"),
        icon: { element: "icon", class: "text-xl", attributes: { name: "lucide:tags" } },
        href: localePath("/admin/category")
      },

      {
        title: t("labels.agenda"),
        icon: { element: "icon", class: "text-xl", attributes: { name: "lucide:calendar-days" } },
        href: localePath("/admin/agenda")
      },
      {
        title: t("labels.faq"),
        icon: { element: "icon", class: "text-xl", attributes: { name: "lucide:help-circle" } },
        href: localePath("/admin/faq")
      },

      {
        title: t("labels.speaker"),
        icon: { element: "icon", class: "text-xl", attributes: { name: "lucide:file-user" } },
        href: localePath("/admin/speaker")
      }
    ]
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
          <div class="app-sidebar-header h-[61px] bg-slate-100">
            <nuxt-link-locale class="flex shrink-0 items-center gap-2" to="/">
              <logo-symbol class="transition-transform duration-300" :class="{ 'translate-x-[5px]': isCollapsed }" />
              <logo-text v-if="!isCollapsed" />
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
