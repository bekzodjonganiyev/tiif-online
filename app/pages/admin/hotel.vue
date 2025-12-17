<script setup lang="ts">
import { HotelList, HotelModal } from "@/modules/hotel"

definePageMeta({
  layout: "admin",
  private: true,
  middleware: ["admin-auth"]
})

const { t } = useI18n()
useHead({ title: t("labels.hotel") })
</script>

<template>
  <section class="flex w-full flex-col gap-4">
    <page-header :label="$t('labels.hotel')" :description="$t('descriptions.hotel')" />
    <hotel-list />
    <hotel-modal />
  </section>
</template>
