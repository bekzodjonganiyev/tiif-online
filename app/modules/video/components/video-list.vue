<script setup lang="ts">
import { useVideoStore, useVideoService } from "@/modules/video"
import type { IVideo } from "@/modules/video"
import { VideoListMenu } from "@/modules/video"

const { t } = useI18n()
const modal = useModal()

const store = useVideoStore()
const service = useVideoService()
const { loading, items, params } = storeToRefs(store)

const cols = computed<ITableCol<IVideo>[]>(() => [
  {
    name: "id",
    label: t("labels.sequence"),
    width: "40px",
    dataClass: "text-center"
  },
  {
    name: "video_url",
    label: t("labels.video_url")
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

const showVideoModal = () => {
  modal.show("video")
}

onMounted(() => service.getVideoList())
</script>

<template>
  <div class="grow p-4">
    <!-- Header -->
    <div class="app-container mb-4">
      <div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <ui-search-input
          v-model="params.search"
          class="w-full sm:w-auto"
          @input="service.debouncedFilterVideos"
          @enter="service.filterVideos"
        />

        <ui-button :label="$t('actions.add')" @click="showVideoModal" />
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
        <template #video_url="{ row }">
          <a class="underline hover:text-blue-600" target="_blank" rel="noopener noreferrer" :href="row.video_url">
            {{ row.video_url }}
          </a>
        </template>
        <template #status="{ row }">
          <ui-badge
            :label="row.status ? $t('labels.active') : $t('labels.inactive')"
            :color="row.status ? 'success' : 'danger'"
          />
        </template>
        <template #actions="{ row }">
          <video-list-menu :id="row.id" :name="row.video_url" />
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
    @change="service.getVideoList"
  />
</template>
