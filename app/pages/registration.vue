<script setup lang="ts">
import { RegistrationForm } from "@/widgets/registration"
</script>

<template>
  <div class="grid">
    <page-hero title="Registration" :image="'/images/registration.png'" />
    <page-content>
      <registration-form />
    </page-content>
  </div>
</template>
