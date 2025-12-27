<template>
  <div class="flex flex-col items-center justify-center p-8">
    <div class="flex items-start gap-4 md:gap-8">
      <flip-unit label="DAYS" :value="time.days" />
      <span class="mt-6 text-4xl font-bold text-white">:</span>
      <flip-unit label="HOURS" :value="time.hours" />
      <span class="mt-6 text-4xl font-bold text-white">:</span>
      <flip-unit label="MINUTES" :value="time.minutes" />
      <span class="mt-6 text-4xl font-bold text-white">:</span>
      <flip-unit label="SECONDS" :value="time.seconds" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from "vue"

interface TimeLeft {
  days: number
  hours: number
  minutes: number
  seconds: number
}

// Set your target date here
const targetDate = new Date()
targetDate.setDate(targetDate.getDate() + 1) // 24 hours from now

const time = ref<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 })
let timer: any = null

const updateCountdown = () => {
  const now = new Date().getTime()
  const distance = targetDate.getTime() - now

  if (distance < 0) {
    clearInterval(timer)
    return
  }

  time.value = {
    days: Math.floor(distance / (1000 * 60 * 60 * 24)),
    hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
    minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
    seconds: Math.floor((distance % (1000 * 60)) / 1000)
  }
}

onMounted(() => {
  updateCountdown()
  timer = setInterval(updateCountdown, 1000)
})

onUnmounted(() => {
  if (timer) clearInterval(timer)
})
</script>
