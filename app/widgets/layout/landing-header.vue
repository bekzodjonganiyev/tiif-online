<script setup lang="ts">
import LogoWhite from "@/shared/assets/icons/svg/logo-white.svg"
import { ProfileButton } from "@/modules/profile"

const navLinks = [
  {
    name: "About forum",
    href: "/about-forum/forum-venue",
    children: [
      { name: "Forum vanue", href: "/about-forum/forum-venue" },
      { name: "Exhibition", href: "/about-forum/exhibition" },
      { name: "Faq", href: "/about-forum/faq" },
      { name: "Organizing Committee", href: "/about-forum/organizing-committeee" }
    ]
  },
  { name: "Agenda", href: "/agenda" },
  { name: "Speakers", href: "/speakers" },
  {
    name: "Participants",
    href: "/participants/general-participants",
    children: [
      { name: "General participants", href: "/participants/general-participants" },
      { name: "Participation as a speaker", href: "/participants/participants-as-speaker" },
      { name: "Entry to uzbeksitsan", href: "/participants/enrty-to-uzbekistan" },
      { name: "Why Uzbekistan", href: "/participants/why-uzbekistan" },
      { name: "Vehicle Rental", href: "/participants/vehicle-rental" },
      { name: "Hotels", href: "/participants/hotels" },
      { name: "Restaurants", href: "/participants/restaurants" }
    ]
  },
  { name: "Sponsorship", href: "#" },
  {
    name: "Media",
    href: "/media/news",
    children: [
      { name: "News", href: "/media/news" },
      { name: "Acknowladgment policy", href: "/media/acknowladgment-policy" },
      { name: "Media Accreditation", href: "/media/media-accreditation" },
      { name: "Videos", href: "/media/videos" }
    ]
  },
  { name: "Contact", href: "/contact" }
]
</script>

<template>
  <header class="fixed top-0 z-30 w-full bg-[#00387499] backdrop-blur-sm">
    <nav class="container flex h-16 items-center justify-between px-4">
      <nuxt-link to="/">
        <logo-white />
      </nuxt-link>

      <ul class="flex gap-4">
        <li v-for="link in navLinks" class="group relative uppercase" :key="link.name">
          <nuxt-link class="h-full w-full rounded-sm py-1.5 text-white transition-all" :to="link.href">
            {{ link.name }}
          </nuxt-link>

          <!-- Sub menu indicator -->
          <span v-if="link.children?.length" class="absolute left-1/2 top-4 h-1 w-0 -translate-x-4 transform bg-white">
            <icon class="text-secondary-400o" name="fig:tringle" />
          </span>

          <ul
            v-if="link.children?.length"
            class="invisible absolute left-0 top-full mt-1 w-64 origin-top scale-95 rounded-md border border-white/50 bg-primary-950/80 opacity-0 shadow-xl backdrop-blur-md transition-all duration-150 ease-in-out group-hover:visible group-hover:scale-100 group-hover:opacity-100"
          >
            <li v-for="child in link.children" :key="child.name">
              <nuxt-link
                class="block rounded-md px-3 py-2 leading-4 text-white transition-colors hover:bg-white/30"
                :to="child.href"
              >
                {{ child.name }}
              </nuxt-link>
            </li>
          </ul>
        </li>
      </ul>

      <client-only>
        <profile-button />
      </client-only>
    </nav>
  </header>
</template>
