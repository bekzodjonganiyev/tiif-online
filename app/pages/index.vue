<script setup lang="ts">
definePageMeta({
  layout: "default"
})
</script>

<template>
  <div class="container grid h-full w-full place-items-center border">
    Tiff online landing
    <UiDropdown>
      <div>trigger</div>
      <template #body>
        <ui-dropdown-item
          icon-name="lucide:user-round"
          icon-class="text-lg"
          to="/admin/settings/user"
          :label="$t('labels.user')"
        />

        <hr class="dark:border-gray-800" />

        <ui-dropdown-item
          color="danger"
          icon-name="lucide:log-out"
          icon-class="text-lg"
          :label="$t('actions.sign_out')"
        />
      </template>
    </UiDropdown>
  </div>
</template>
