<script setup lang="ts">
import { breakpointsTailwind } from "@vueuse/core"
import { useLayoutStore } from "@/modules/layout"

const store = useLayoutStore()
const breakpoints = useBreakpoints(breakpointsTailwind)
const isDesktop = breakpoints.greaterOrEqual("lg")

const icon = computed(() => {
  if (isDesktop.value) {
    return store.sidebarIsCollapsed ? "lucide:panel-left-open" : "lucide:panel-left-close"
  } else return store.sidebarIsShown ? "lucide:panel-left-close" : "lucide:panel-left-open"
})

const toggle = () => {
  if (isDesktop.value) store.sidebarIsCollapsed = !store.sidebarIsCollapsed
  else store.sidebarIsShown = !store.sidebarIsShown
}
</script>

<template>
  <ui-icon-button
    variant="white"
    color="secondary"
    icon-class="text-xl"
    :icon-name="icon"
    :label="$t('actions.toggle_sidebar')"
    @click="toggle"
  />
</template>
