<script setup lang="ts">
import UiSelect from "@vueform/multiselect"
import type { ISession } from "@/modules/session"

const model = defineModel()

const { data, pending, error } = useFetchCustom<ISession[]>(`/event/sessions`)
</script>

<template>
  <div>
    <template v-if="error">
      <div>{{ error.message }}</div>
    </template>

    <template v-else>
      <ui-select
        v-model="model"
        class="h-11 border-none !bg-white/10 placeholder:!text-white"
        placeholder="Session"
        :loading="pending"
        :options="data?.data.map((item) => ({ label: item.title, value: item.id }))"
      />
    </template>
  </div>
</template>

<style scoped>
:deep(.multiselect-dropdown) {
  @apply bg-white/10 backdrop-blur-sm !important;
}
</style>
