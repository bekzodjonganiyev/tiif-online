<script setup lang="ts">
import LogoWhite from "@/shared/assets/icons/svg/logo-white.svg"
import { ProfileButton } from "@/modules/profile"

const navLinks = [
  { name: "About forum", href: "/about-forum/forum-venue" },
  { name: "Agenda", href: "/agenda" },
  { name: "Speakers", href: "/speakers" },
  { name: "Participants", href: "/participants/general-participants" },
  { name: "Sponsorship", href: "#" },
  { name: "Media", href: "/media/news" },
  { name: "Contact", href: "/contact" }
]
</script>

<template>
  <header class="fixed top-0 z-30 w-full bg-[#00387499] backdrop-blur-sm">
    <nav class="container flex h-16 items-center justify-between px-4">
      <nuxt-link to="/">
        <logo-white />
      </nuxt-link>

      <ul class="flex space-x-4">
        <li v-for="link in navLinks" :key="link.name">
          <nuxt-link class="uppercase text-white hover:underline" :to="link.href">{{ link.name }}</nuxt-link>
        </li>
      </ul>

      <client-only>
        <profile-button />
      </client-only>
    </nav>
  </header>
</template>
