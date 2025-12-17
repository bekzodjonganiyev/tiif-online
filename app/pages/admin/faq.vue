<script setup lang="ts">
import { FaqList, FaqModal } from "@/modules/faq"

definePageMeta({
  layout: "admin",
  private: true,
  middleware: ["admin-auth"]
})

const { t } = useI18n()
useHead({ title: t("labels.faq") })
</script>

<template>
  <section class="flex w-full flex-col gap-4">
    <page-header :label="$t('labels.faq')" :description="$t('descriptions.faq')" />
    <faq-list />
    <faq-modal />
  </section>
</template>
