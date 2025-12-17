<script setup lang="ts">
import { CategoryList, CategoryModal } from "@/modules/category"

definePageMeta({
  layout: "admin",
  private: true,
  middleware: ["admin-auth"]
})

const { t } = useI18n()
useHead({ title: t("labels.category") })
</script>

<template>
  <section class="flex w-full flex-col gap-4">
    <page-header :label="$t('labels.category')" :description="$t('descriptions.category')" />
    <category-list />
    <category-modal />
  </section>
</template>
