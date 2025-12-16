<script setup lang="ts">
import { useSpeakerStore, useSpeakerService } from "@/modules/speaker"
import type { ISpeaker } from "@/modules/speaker"
import { SpeakerListMenu } from "@/modules/speaker"

const { t } = useI18n()
const modal = useModal()

const store = useSpeakerStore()
const service = useSpeakerService()
const { loading, items, params } = storeToRefs(store)

const cols = computed<ITableCol<ISpeaker>[]>(() => [
  {
    name: "id",
    label: t("labels.sequence"),
    width: "40px",
    dataClass: "text-center"
  },
  {
    name: "photo",
    label: t("labels.photo")
  },
  {
    name: "full_name",
    label: t("labels.full_name")
  },
  {
    name: "position",
    label: t("labels.position")
  },
  {
    name: "sort",
    label: t("labels.sort_order"),
    width: "80px"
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

const showSpeakerModal = () => {
  modal.show("speaker")
}

onMounted(() => service.getSpeakerList())
</script>

<template>
  <div class="grow p-4">
    <!-- Header -->
    <div class="app-container mb-4">
      <div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <ui-search-input
          v-model="params.search"
          class="w-full sm:w-auto"
          @input="service.debouncedFilterSpeakers"
          @enter="service.filterSpeakers"
        />

        <ui-button :label="$t('actions.add')" @click="showSpeakerModal" />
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
        <template #photo="{ row }">
          <ui-avatar size="size-10" font-size="text-base" :src="row.photo?.url" :label="row.full_name" />
        </template>
        <template #status="{ row }">
          <ui-badge
            :label="row.status ? $t('labels.active') : $t('labels.inactive')"
            :color="row.status ? 'success' : 'danger'"
          />
        </template>
        <template #actions="{ row }">
          <speaker-list-menu :id="row.id" :name="row.full_name" />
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
    @change="service.getSpeakerList"
  />
</template>
