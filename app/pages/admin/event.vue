<script setup lang="ts">
import { EventList, EventModal } from "@/modules/event"

definePageMeta({
  layout: "admin",
  private: true,
  middleware: ["admin-auth"]
})

const { t } = useI18n()
useHead({ title: t("labels.event") })
</script>

<template>
  <section class="flex w-full flex-col gap-4">
    <page-header :label="$t('labels.event')" :description="$t('descriptions.event')" />
    <event-list />
    <event-modal />
  </section>
</template>
