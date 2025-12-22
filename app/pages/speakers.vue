<script setup lang="ts">
import { SpeakerCard } from "@/modules/speaker"
import Image from "../../public/images/registration.png"

const speakers = [
  {
    image: "/images/speakers/alex-johnson.jpg",
    fullName: "Alex Johnson",
    position: "Chief Technology Officer"
  },
  {
    image: "/images/speakers/sophia-lee.jpg",
    fullName: "Sophia Lee",
    position: "Product Manager"
  },
  {
    image: "/images/speakers/daniel-brown.jpg",
    fullName: "Daniel Brown",
    position: "Senior Software Engineer"
  },
  {
    image: "/images/speakers/emily-clark.jpg",
    fullName: "Emily Clark",
    position: "UX/UI Designer"
  },
  {
    image: "/images/speakers/michael-smith.jpg",
    fullName: "Michael Smith",
    position: "Data Science Lead"
  },
  {
    image: "/images/speakers/olivia-wilson.jpg",
    fullName: "Olivia Wilson",
    position: "Digital Marketing Strategist"
  },
  {
    image: "/images/speakers/sophia-lee.jpg",
    fullName: "Sophia Lee",
    position: "Product Manager"
  },
  {
    image: "/images/speakers/daniel-brown.jpg",
    fullName: "Daniel Brown",
    position: "Senior Software Engineer"
  },
  {
    image: "/images/speakers/emily-clark.jpg",
    fullName: "Emily Clark",
    position: "UX/UI Designer"
  },
  {
    image: "/images/speakers/michael-smith.jpg",
    fullName: "Michael Smith",
    position: "Data Science Lead"
  },
  {
    image: "/images/speakers/olivia-wilson.jpg",
    fullName: "Olivia Wilson",
    position: "Digital Marketing Strategist"
  },
  {
    image: "/images/speakers/olivia-wilson.jpg",
    fullName: "Olivia Wilson",
    position: "Digital Marketing Strategist"
  }
]
</script>

<template>
  <div class="grid h-full w-full">
    <page-hero title="Speakers" description="The speakers of the conference" :image="'/images/speaker.png'" />
    <page-content>
      <speaker-card v-bind="speakers[0]!" />

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
        <speaker-card v-for="(speaker, id) in speakers" v-bind="speaker" :key="id" />
      </div>
    </page-content>
  </div>
</template>
