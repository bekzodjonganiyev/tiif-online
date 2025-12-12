<script setup lang="ts">
import { useEventStore, useEventService } from "@/modules/event"
import type { IEventList } from "@/modules/event"
import { EventListMenu } from "@/modules/event"

const { t } = useI18n()
const modal = useModal()

const store = useEventStore()
const service = useEventService()
const { loading, items, params } = storeToRefs(store)

const cols = computed<ITableCol<IEventList>[]>(() => [
  {
    name: "id",
    label: t("labels.sequence"),
    width: "40px",
    dataClass: "text-center"
  },
  {
    name: "title",
    label: t("labels.event_title")
  },
  {
    name: "event_dates",
    label: t("labels.event_date_range"),
    dataClass: "text-center",
    width: "220px"
  },
  {
    name: "early_price",
    label: t("labels.early_price"),
    dataClass: "text-right",
    width: "100px"
  },
  {
    name: "registration_window",
    label: t("labels.registration_window"),
    dataClass: "text-center",
    width: "220px"
  },
  {
    name: "status",
    label: t("labels.status"),
    dataClass: "text-center",
    width: "80px"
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

const showEventModal = () => {
  modal.show("event")
  console.log("OKA")
}

onMounted(() => service.getEvents())
</script>

<template>
  <div class="grow p-4">
    <!-- Header -->
    <div class="app-container mb-4">
      <div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <ui-search-input
          v-model="params.search"
          class="w-full sm:w-auto"
          @input="service.debouncedFilterEvents"
          @enter="service.filterEvents"
        />

        <ui-button :label="$t('actions.add')" @click="showEventModal" />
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
        <template #actions="{ row }">
          <event-list-menu :id="row.id" :name="row.title" />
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
    @change="service.getEvents"
  />
</template>
