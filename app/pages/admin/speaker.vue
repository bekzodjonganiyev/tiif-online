<script setup lang="ts">
import { SpeakerList, SpeakerModal } from "@/modules/speaker"

definePageMeta({
  layout: "admin",
  private: true,
  middleware: ["admin-auth"]
})

const { t } = useI18n()
useHead({ title: t("labels.speaker") })
</script>

<template>
  <section class="flex w-full flex-col gap-4">
    <page-header :label="$t('labels.speaker')" :description="$t('descriptions.speaker')" />
    <speaker-list />
    <speaker-modal />
  </section>
</template>
