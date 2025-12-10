<script setup lang="ts">
import { AuthWrapper } from "@/widgets/auth"
import { AuthSignInForm } from "@/modules/auth"

const { t } = useI18n()
useHead({ title: t("actions.sign_in") })
definePageMeta({ layout: "blank", public: true })
</script>

<template>
  <auth-wrapper :heading="$t('actions.sign_in')" :description="$t('messages.info.welcome_message')">
    <auth-sign-in-form />
  </auth-wrapper>
</template>
