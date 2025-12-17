<script setup lang="ts">
import { VideoList, VideoModal } from "@/modules/video"

definePageMeta({
  layout: "admin",
  private: true,
  middleware: ["admin-auth"]
})

const { t } = useI18n()
useHead({ title: t("labels.video") })
</script>

<template>
  <section class="flex w-full flex-col gap-4">
    <page-header :label="$t('labels.video')" :description="$t('descriptions.video')" />
    <video-list />
    <video-modal />
  </section>
</template>
