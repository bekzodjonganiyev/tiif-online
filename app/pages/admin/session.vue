<script setup lang="ts">
import { SessionList, SessionModal } from "@/modules/session"

definePageMeta({
  layout: "admin",
  private: true,
  middleware: ["admin-auth"]
})

const { t } = useI18n()
useHead({ title: t("labels.session") })
</script>

<template>
  <section class="flex w-full flex-col gap-4">
    <page-header :label="$t('labels.session')" :description="$t('descriptions.session')" />
    <session-list />
    <session-modal />
  </section>
</template>
