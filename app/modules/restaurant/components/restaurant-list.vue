<script setup lang="ts">
import { useRestaurantStore, useRestaurantService } from "@/modules/restaurant"
import type { IRestaurant } from "@/modules/restaurant"
import { RestaurantListMenu } from "@/modules/restaurant"

const { t } = useI18n()
const modal = useModal()

const store = useRestaurantStore()
const service = useRestaurantService()
const { loading, items, params } = storeToRefs(store)

const cols = computed<ITableCol<IRestaurant>[]>(() => [
  {
    name: "id",
    label: t("labels.sequence"),
    width: "40px",
    dataClass: "text-center"
  },
  {
    name: "icon",
    label: t("labels.featured_image")
  },
  {
    name: "name",
    label: t("labels.restaurant_name")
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

const showRestaurantModal = () => {
  modal.show("restaurant")
}

onMounted(() => service.getRestaurantList())
</script>

<template>
  <div class="grow p-4">
    <!-- Header -->
    <div class="app-container mb-4">
      <div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <ui-search-input
          v-model="params.search"
          class="w-full sm:w-auto"
          @input="service.debouncedFilterRestaurants"
          @enter="service.filterRestaurants"
        />

        <ui-button :label="$t('actions.add')" @click="showRestaurantModal" />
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
          <restaurant-list-menu :id="row.id" :name="row.name" />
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
    @change="service.getRestaurantList"
  />
</template>
