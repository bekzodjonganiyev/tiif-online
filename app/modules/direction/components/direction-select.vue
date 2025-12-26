<script setup lang="ts">
import UiSelect from "@vueform/multiselect"
import type { IDirection } from "@/modules/direction"

const model = defineModel()

const { data, pending, error } = useFetchCustom<IDirection[]>(`/event/directions`)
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
        placeholder="Direction"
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
