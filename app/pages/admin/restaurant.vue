<script setup lang="ts">
import { RestaurantList, RestaurantModal } from "@/modules/restaurant"

definePageMeta({
  layout: "admin",
  private: true,
  middleware: ["admin-auth"]
})

const { t } = useI18n()
useHead({ title: t("labels.restaurant") })
</script>

<template>
  <section class="flex w-full flex-col gap-4">
    <page-header :label="$t('labels.restaurant')" :description="$t('descriptions.restaurant')" />
    <restaurant-list />
    <restaurant-modal />
  </section>
</template>
