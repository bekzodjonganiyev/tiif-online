<script setup lang="ts">
import { breakpointsTailwind } from "@vueuse/core"
import { UserAvatar } from "@/modules/user"

const { sm } = useBreakpoints(breakpointsTailwind)
const { $adminSession } = useNuxtApp()
const { confirmSignOut } = useAlert()
const { user } = $adminSession

const onSignOut = () => confirmSignOut().then(() => $adminSession.clear())
</script>

<template>
  <ui-dropdown auto-size :distance="16">
    <div class="flex cursor-pointer items-center gap-2">
      <user-avatar />

      <div v-if="sm" class="max-w-64 text-xs">
        <p class="truncate font-bold">{{ fullName(user?.name!, user?.surname!) }}</p>
        <p class="truncate text-gray-600 dark:text-gray-400">{{ user?.email }}</p>
      </div>
    </div>

    <template #body>
      <!-- <ui-dropdown-item
        icon-name="lucide:user-round"
        icon-class="text-lg"
        to="/admin/settings/user"
        :label="$t('labels.profile')"
      />

      <hr class="dark:border-gray-800" /> -->

      <ui-dropdown-item
        color="danger"
        icon-name="lucide:log-out"
        icon-class="text-lg"
        :label="$t('actions.sign_out')"
        @click="onSignOut"
      />
    </template>
  </ui-dropdown>
</template>
