<script setup lang="ts">
import { useHotelStore, useHotelService } from "@/modules/hotel"
import type { IHotel } from "@/modules/hotel"
import { HotelListMenu } from "@/modules/hotel"

const { t } = useI18n()
const modal = useModal()

const store = useHotelStore()
const service = useHotelService()
const { loading, items, params } = storeToRefs(store)

const cols = computed<ITableCol<IHotel>[]>(() => [
  {
    name: "id",
    label: t("labels.sequence"),
    width: "40px",
    dataClass: "text-center"
  },
  {
    name: "image",
    label: t("labels.image")
  },
  {
    name: "name",
    label: t("labels.hotel_name")
  },
  {
    name: "url",
    label: t("labels.website")
  },
  {
    name: "city",
    label: t("labels.city")
  },
  {
    name: "promo_code",
    label: t("labels.promo_code")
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

const showHotelModal = () => {
  modal.show("hotel")
}

onMounted(() => service.getHotelList())
</script>

<template>
  <div class="grow p-4">
    <!-- Header -->
    <div class="app-container mb-4">
      <div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <ui-search-input
          v-model="params.search"
          class="w-full sm:w-auto"
          @input="service.debouncedFilterHotels"
          @enter="service.filterHotels"
        />

        <ui-button :label="$t('actions.add')" @click="showHotelModal" />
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
          <hotel-list-menu :id="row.id" :name="row.name" />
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
    @change="service.getHotelList"
  />
</template>
