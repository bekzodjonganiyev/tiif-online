<script setup lang="ts">
import { AuthWrapper } from "@/widgets/auth"
import { AuthSignInForm } from "@/modules/auth"

const { t } = useI18n()
useHead({ title: t("labels.sign_in") })
definePageMeta({ layout: "blank", public: true })
</script>

<template>
  <auth-wrapper :heading="$t('labels.sign_in')" :description="$t('messages.welcome_message')">
    <auth-sign-in-form />
  </auth-wrapper>
</template>
