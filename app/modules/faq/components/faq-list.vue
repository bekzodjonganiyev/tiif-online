<script setup lang="ts">
import { useDirectionStore, useDirectionService } from "@/modules/direction"
import type { IDirection } from "@/modules/direction"
import { DirectionListMenu } from "@/modules/direction"

const { t } = useI18n()
const modal = useModal()

const store = useDirectionStore()
const service = useDirectionService()
const { loading, items, params } = storeToRefs(store)

const cols = computed<ITableCol<IDirection>[]>(() => [
  {
    name: "id",
    label: t("labels.sequence"),
    width: "40px",
    dataClass: "text-center"
  },
  {
    name: "title",
    label: t("labels.direction_title")
  },
  {
    name: "status",
    label: t("labels.status"),
    formatter: (value: boolean) => (value ? t("labels.active") : t("labels.inactive"))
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

const showDirectionModal = () => {
  modal.show("direction")
}

onMounted(() => service.getDirectionList())
</script>

<template>
  <div class="grow p-4">
    <!-- Header -->
    <div class="app-container mb-4">
      <div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <ui-search-input
          v-model="params.search"
          class="w-full sm:w-auto"
          @input="service.debouncedFilterDirections"
          @enter="service.filterDirections"
        />

        <ui-button :label="$t('actions.add')" @click="showDirectionModal" />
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
        <template #status="{ row }">
          <ui-badge
            :label="row.status ? $t('labels.active') : $t('labels.inactive')"
            :color="row.status ? 'success' : 'danger'"
          />
        </template>
        <template #actions="{ row }">
          <direction-list-menu :id="row.id" :name="row.title" />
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
    @change="service.getDirectionList"
  />
</template>
