<script setup lang="ts">
import { useApplicationStore, useApplicationService } from "@/modules/applications"
import type { IApplication } from "@/modules/applications"
// import { ApplicationListMenu } from "@/modules/applications"

const { t } = useI18n()
// const modal = useModal()

const store = useApplicationStore()
const service = useApplicationService()
const { loading, items, params } = storeToRefs(store)

const cols = computed<ITableCol<IApplication>[]>(() => [
  {
    name: "id",
    label: t("labels.sequence"),
    width: "40px",
    dataClass: "text-center"
  },
  {
    name: "photo_participant",
    label: t("labels.photo"),
    width: "80px",
    dataClass: "text-center"
  },
  {
    name: "full_name",
    label: t("labels.full_name")
  },
  {
    name: "organization",
    label: t("labels.organization")
  },
  {
    name: "category",
    label: t("labels.category"),
    width: "120px"
  },
  {
    name: "country",
    label: t("labels.country"),
    width: "150px"
  },
  {
    name: "status",
    label: t("labels.status"),
    width: "100px",
    dataClass: "text-center"
  },
  {
    name: "registration_date",
    label: t("labels.registration_date"),
    width: "150px",
    dataClass: "text-center"
  }
  //   {
  //     name: "actions",
  //     label: t("labels.actions"),
  //     labelClass: "justify-end",
  //     headClass: "right-0",
  //     dataClass: "right-0",
  //     fixed: true,
  //     width: "80px"
  //   }
])

// const showApplicationModal = () => modal.show("application")

onMounted(() => service.getApplicationList())
</script>

<template>
  <div class="grow p-4">
    <!-- Header -->
    <div class="app-container mb-4">
      <div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <ui-search-input v-model="params.search" class="w-full sm:w-auto" />
        <!-- @input="service.debouncedFilterApplications"
          @enter="service.filterApplications" -->

        <!-- <ui-button :label="$t('actions.add')" @click="showApplicationModal" /> -->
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
        <template #photo_participant="{ row }">
          <ui-avatar size="size-10" font-size="text-base" :src="row.photo_participant?.url" :label="row.full_name" />
        </template>
        <template #status="{ row }">
          <ui-badge
            :label="row.status ? $t('labels.active') : $t('labels.inactive')"
            :color="row.status ? 'success' : 'danger'"
          />
        </template>
        <template #actions="{ row }">
          <application-list-menu :id="row.id" :name="row.full_name" />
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
    @change="service.getApplicationList"
  />
</template>
