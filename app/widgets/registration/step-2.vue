<script setup lang="ts">
import { useRegistrationStore } from "./registration.store"

const el = useTemplateRef<HTMLElement | null>("el")
const { arrivedState } = useScroll(el)

const store = useRegistrationStore()
const { validations } = storeToRefs(store)

// Validate this step here
watch(
  () => arrivedState.bottom,
  () => {
    validations.value.step_2 = arrivedState.bottom
  }
)
</script>

<template>
  <page-text
    class="h-96 overflow-y-scroll"
    ref="el"
    title="Privacy Policy for Tashkent International Forum IV (10-11-12 June 2025)"
  >
    <p class="mb-10">
      This Privacy Policy outlines the practices and procedures regarding the collection, use, and protection of
      personal information for the Tashkent International Forum IV scheduled on 10–11–12 June 2025. By accessing and
      using our website and participating in the forum, you agree to the terms outlined in this Privacy Policy.
    </p>
    <p class="mb-10">
      Information Collection: We may collect personal information such as name, email address, contact number,
      organization, and professional details during the registration process. Non-personal information like IP
      addresses, browser information, and usage statistics may be automatically collected through cookies and similar
      technologies.
    </p>

    <p class="mb-10">
      Use of Information: Personal information is collected for the purpose of event registration, communication, and
      providing forum-related updates. Non-personal information is used to analyze website usage, improve user
      experience, and for statistical purposes.
    </p>

    <p class="mb-10">
      Information Sharing: We do not sell, trade, or rent personal information to third parties. Personal information
      may be shared with event sponsors, partners, or service providers to facilitate forum-related activities.
    </p>

    <p class="mb-10">
      Security: We implement reasonable security measures to protect personal information from unauthorized access,
      disclosure, alteration, and destruction.
    </p>

    <p class="mb-10">
      Data Retention: Personal information will be retained for the duration necessary to fulfill the purposes outlined
      in this Privacy Policy unless a longer retention period is required or permitted by law.
    </p>

    <p class="mb-10">
      Third-Party Links: Our website may contain links to third-party websites. We are not responsible for the privacy
      practices or content of these websites.
    </p>

    <p class="mb-10">
      Consent: By providing your personal information, you consent to the collection, use, and sharing of information as
      described in this Privacy Policy.
    </p>

    <p>
      Changes to Privacy Policy: We reserve the right to update or modify this Privacy Policy at any time. Changes will
      be effective upon posting on our website.
    </p>
  </page-text>
</template>
