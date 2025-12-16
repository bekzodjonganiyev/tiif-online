<script setup lang="ts">
import { useRentalStore, useRentalService } from "@/modules/rental"
import type { IRental } from "@/modules/rental"
import { RentalListMenu } from "@/modules/rental"

const { t } = useI18n()
const modal = useModal()

const store = useRentalStore()
const service = useRentalService()
const { loading, items, params } = storeToRefs(store)

const cols = computed<ITableCol<IRental>[]>(() => [
  {
    name: "id",
    label: t("labels.sequence"),
    width: "40px",
    dataClass: "text-center"
  },
  {
    name: "image",
    label: t("labels.logo")
  },
  {
    name: "name",
    label: t("labels.company_name")
  },
  {
    name: "with_driver",
    label: t("labels.with_driver")
  },
  {
    name: "sort",
    label: t("labels.sort_order")
  },
  {
    name: "status",
    label: t("labels.status")
  },
  {
    name: "actions",
    label: t("labels.actions"),
    labelClass: "justify-end",
    headClass: "right-0",
    dataClass: "right-0",
    fixed: true,
    width: "80px"
  }
])

const showRentalModal = () => {
  modal.show("rental")
}

onMounted(() => service.getRentalList())
</script>

<template>
  <div class="grow p-4">
    <!-- Header -->
    <div class="app-container mb-4">
      <div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <ui-search-input
          v-model="params.search"
          class="w-full sm:w-auto"
          @input="service.debouncedFilterRentals"
          @enter="service.filterRentals"
        />

        <ui-button :label="$t('actions.add')" @click="showRentalModal" />
      </div>
    </div>

    <!-- Table -->
    <div class="app-container">
      <ui-table
        no-wrap
        rounded
        striped
        :cols="cols"
        :rows="items"
        :loading="loading"
        :empty-text="$t('messages.info.data_not_found')"
      >
        <template #icon="{ row }">
          <ui-avatar size="size-10" font-size="text-base" :src="row.image?.url" :label="row.name" />
        </template>
        <template #status="{ row }">
          <ui-badge
            :label="row.status ? $t('labels.active') : $t('labels.inactive')"
            :color="row.status ? 'success' : 'danger'"
          />
        </template>
        <template #actions="{ row }">
          <rental-list-menu :id="row.id" :name="row.name" />
        </template>
      </ui-table>
    </div>
  </div>

  <!-- Footer -->
  <ui-table-footer
    v-model:page="params.page"
    v-model:per-page="params.per_page"
    class="stuck"
    :total="params.total"
    @change="service.getRentalList"
  />
</template>
