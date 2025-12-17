<script setup lang="ts">
import { RentalList, RentalModal } from "@/modules/rental"

definePageMeta({
  layout: "admin",
  private: true,
  middleware: ["admin-auth"]
})

const { t } = useI18n()
useHead({ title: t("labels.rental") })
</script>

<template>
  <section class="flex w-full flex-col gap-4">
    <page-header :label="$t('labels.rental')" :description="$t('descriptions.rental')" />
    <rental-list />
    <rental-modal />
  </section>
</template>
