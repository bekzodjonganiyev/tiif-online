<script setup lang="ts">
import { useSessionStore, useSessionService } from "@/modules/session"
import type { ISession } from "@/modules/session"
import { SessionListMenu } from "@/modules/session"

const { t } = useI18n()
const modal = useModal()

const store = useSessionStore()
const service = useSessionService()
const { loading, items, params } = storeToRefs(store)

const cols = computed<ITableCol<ISession>[]>(() => [
  {
    name: "id",
    label: t("labels.sequence"),
    width: "40px",
    dataClass: "text-center"
  },
  {
    name: "title",
    label: t("labels.session_title")
  },
  {
    name: "date",
    label: t("labels.session_date")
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
    fixed: true
  }
])

const showSessionModal = () => modal.show("session")

onMounted(() => service.getSessions())
</script>

<template>
  <div class="grow p-4">
    <!-- Header -->
    <div class="app-container mb-4">
      <div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <ui-search-input
          v-model="params.search"
          class="w-full sm:w-auto"
          @input="service.debouncedFilterSessions"
          @enter="service.filterSessions"
        />

        <ui-button :label="$t('actions.add')" @click="showSessionModal" />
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
          <session-list-menu :id="row.id" :name="row.title" />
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
    @change="service.getSessions"
  />
</template>
