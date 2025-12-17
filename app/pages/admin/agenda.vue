<script setup lang="ts">
import { AgendaList, AgendaModal } from "@/modules/agenda"

definePageMeta({
  layout: "admin",
  private: true,
  middleware: ["admin-auth"]
})

const { t } = useI18n()
useHead({ title: t("labels.agenda") })
</script>

<template>
  <section class="flex w-full flex-col gap-4">
    <page-header :label="$t('labels.agenda')" :description="$t('descriptions.agenda')" />
    <agenda-list />
    <agenda-modal />
  </section>
</template>
