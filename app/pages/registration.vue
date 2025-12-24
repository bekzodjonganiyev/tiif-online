<script setup lang="ts">
import RegisterForm from "~/modules/landing/register-form.vue"
</script>

<template>
  <div class="grid">
    <page-hero title="Registration" :image="'/images/registration.png'" />
    <page-content>
      <RegisterForm />
    </page-content>
  </div>
</template>
