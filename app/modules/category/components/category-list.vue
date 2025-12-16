<script setup lang="ts">
import { useCategoryStore, useCategoryService } from "@/modules/category"
import type { ICategoryList } from "@/modules/category"
import { CategoryListMenu } from "@/modules/category"

const { t } = useI18n()
const modal = useModal()

const store = useCategoryStore()
const service = useCategoryService()
const { loading, items, params } = storeToRefs(store)

const cols = computed<ITableCol<ICategoryList>[]>(() => [
  {
    name: "id",
    label: t("labels.sequence"),
    width: "40px",
    dataClass: "text-center"
  },
  {
    name: "icon",
    label: t("labels.category_icon"),
    width: "40px"
  },
  {
    name: "name",
    label: t("labels.category_title")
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

const showCategoryModal = () => {
  modal.show("category")
}

onMounted(() => service.getCategoryList())
</script>

<template>
  <div class="grow p-4">
    <!-- Header -->
    <div class="app-container mb-4">
      <div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <ui-search-input
          v-model="params.search"
          class="w-full sm:w-auto"
          @input="service.debouncedFilterCategorys"
          @enter="service.filterCategorys"
        />

        <ui-button :label="$t('actions.add')" @click="showCategoryModal" />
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
          <ui-avatar size="size-10" font-size="text-base" :src="row.icon?.url" :label="row.name" />
        </template>
        <template #status="{ row }">
          <ui-badge
            :label="row.status ? $t('labels.active') : $t('labels.inactive')"
            :color="row.status ? 'success' : 'danger'"
          />
        </template>
        <template #actions="{ row }">
          <category-list-menu :id="row.id" :name="row.name" />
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
    @change="service.getCategoryList"
  />
</template>
