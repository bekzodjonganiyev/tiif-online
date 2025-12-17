<script setup lang="ts">
import { PostList, PostModal } from "@/modules/post"

definePageMeta({
  layout: "admin",
  private: true,
  middleware: ["admin-auth"]
})

const { t } = useI18n()
useHead({ title: t("labels.post") })
</script>

<template>
  <section class="flex w-full flex-col gap-4">
    <page-header :label="$t('labels.post')" :description="$t('descriptions.post')" />
    <post-list />
    <post-modal />
  </section>
</template>
