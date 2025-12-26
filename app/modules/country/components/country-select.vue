<script setup lang="ts">
import UiSelect from "@vueform/multiselect"
import type { ICountry } from "@/modules/country"

const model = defineModel()

const { data, pending, error } = useFetchCustom<ICountry[]>(`/event/countries`, { per_page: "total" })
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
        placeholder="Country"
        :loading="pending"
        :options="data?.data.map((item) => ({ label: item.name, value: item.id }))"
      />
    </template>
  </div>
</template>

<style scoped>
:deep(.multiselect-dropdown) {
  @apply bg-white/10 backdrop-blur-sm !important;
}
</style>
