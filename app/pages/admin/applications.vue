<script setup lang="ts">
import { ApplicationList /*, ApplicationModal */ } from "@/modules/applications"

definePageMeta({
  layout: "admin",
  private: true,
  middleware: ["admin-auth"]
})

const { t } = useI18n()
useHead({ title: t("labels.application") })
</script>

<template>
  <section class="flex w-full flex-col gap-4">
    <page-header :label="$t('labels.application')" :description="$t('descriptions.application')" />
    <application-list />
    <!-- <application-modal /> -->
  </section>
</template>
