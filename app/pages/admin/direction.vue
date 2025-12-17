<script setup lang="ts">
import { DirectionList, DirectionModal } from "@/modules/direction"

definePageMeta({
  layout: "admin",
  private: true,
  middleware: ["admin-auth"]
})

const { t } = useI18n()
useHead({ title: t("labels.direction") })
</script>

<template>
  <section class="flex w-full flex-col gap-4">
    <page-header :label="$t('labels.direction')" :description="$t('descriptions.direction')" />
    <direction-list />
    <direction-modal />
  </section>
</template>
