<script setup lang="ts">
import { usePostStore, usePostService } from "@/modules/post"
import type { IPostList } from "@/modules/post"
import { PostListMenu } from "@/modules/post"

const { t } = useI18n()
const modal = useModal()

const store = usePostStore()
const service = usePostService()
const { loading, items, params } = storeToRefs(store)

const cols = computed<ITableCol<IPostList>[]>(() => [
  {
    name: "id",
    label: t("labels.sequence"),
    width: "40px",
    dataClass: "text-center"
  },
  {
    name: "title",
    label: t("labels.post_title")
  },
  {
    name: "image",
    label: t("labels.preview")
  },
  {
    name: "views",
    label: t("labels.views")
  },
  {
    name: "date",
    label: t("labels.date_published")
  },
  {
    name: "status",
    label: t("labels.status"),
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

const showPostModal = () => {
  modal.show("post")
}

onMounted(() => service.getPostList())
</script>

<template>
  <div class="grow p-4">
    <!-- Header -->
    <div class="app-container mb-4">
      <div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <ui-search-input
          v-model="params.search"
          class="w-full sm:w-auto"
          @input="service.debouncedFilterPosts"
          @enter="service.filterPosts"
        />

        <ui-button :label="$t('actions.add')" @click="showPostModal" />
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
        <template #image="{ row }">
          <ui-avatar size="size-10" font-size="text-base" :src="row.image?.url" :label="row.title" />
        </template>
        <template #status="{ row }">
          <ui-badge
            :label="row.status ? $t('labels.active') : $t('labels.inactive')"
            :color="row.status ? 'success' : 'danger'"
          />
        </template>
        <template #actions="{ row }">
          <post-list-menu :id="row.id" :name="row.title" />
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
    @change="service.getPostList"
  />
</template>
