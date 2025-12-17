<script setup lang="ts">
import { type ApexOptions } from "apexcharts"

definePageMeta({
  layout: "admin",
  private: true,
  middleware: ["admin-auth"]
})

// const { t } = useI18n()

// const fakeData = [
//   {
//     month: "2025-01",
//     averageAcceptingTime: { hh: 0, mm: 42, ss: 10 },
//     averageDeliveringTime: { hh: 3, mm: 15, ss: 0 },
//     averageCompletedTime: { hh: 4, mm: 20, ss: 30 }
//   },
//   {
//     month: "2025-02",
//     averageAcceptingTime: { hh: 0, mm: 38, ss: 45 },
//     averageDeliveringTime: { hh: 2, mm: 50, ss: 15 },
//     averageCompletedTime: { hh: 3, mm: 45, ss: 20 }
//   },
//   {
//     month: "2025-03",
//     averageAcceptingTime: { hh: 0, mm: 55, ss: 5 },
//     averageDeliveringTime: { hh: 4, mm: 5, ss: 0 },
//     averageCompletedTime: { hh: 5, mm: 10, ss: 10 }
//   },
//   {
//     month: "2025-04",
//     averageAcceptingTime: { hh: 0, mm: 47, ss: 30 },
//     averageDeliveringTime: { hh: 3, mm: 25, ss: 40 },
//     averageCompletedTime: { hh: 4, mm: 40, ss: 50 }
//   },
//   {
//     month: "2025-05",
//     averageAcceptingTime: { hh: 0, mm: 50, ss: 0 },
//     averageDeliveringTime: { hh: 4, mm: 10, ss: 0 },
//     averageCompletedTime: { hh: 5, mm: 33, ss: 20 }
//   },
//   {
//     month: "2025-06",
//     averageAcceptingTime: { hh: 0, mm: 40, ss: 0 },
//     averageDeliveringTime: { hh: 3, mm: 45, ss: 10 },
//     averageCompletedTime: { hh: 4, mm: 55, ss: 10 }
//   },
//   {
//     month: "2025-07",
//     averageAcceptingTime: { hh: 0, mm: 36, ss: 50 },
//     averageDeliveringTime: { hh: 4, mm: 20, ss: 0 },
//     averageCompletedTime: { hh: 5, mm: 25, ss: 40 }
//   },
//   {
//     month: "2025-08",
//     averageAcceptingTime: { hh: 0, mm: 45, ss: 15 },
//     averageDeliveringTime: { hh: 3, mm: 50, ss: 30 },
//     averageCompletedTime: { hh: 4, mm: 55, ss: 45 }
//   },
//   {
//     month: "2025-09",
//     averageAcceptingTime: { hh: 0, mm: 41, ss: 5 },
//     averageDeliveringTime: { hh: 3, mm: 30, ss: 0 },
//     averageCompletedTime: { hh: 4, mm: 20, ss: 0 }
//   },
//   {
//     month: "2025-10",
//     averageAcceptingTime: { hh: 0, mm: 39, ss: 45 },
//     averageDeliveringTime: { hh: 4, mm: 0, ss: 30 },
//     averageCompletedTime: { hh: 5, mm: 10, ss: 30 }
//   },
//   {
//     month: "2025-11",
//     averageAcceptingTime: { hh: 0, mm: 46, ss: 20 },
//     averageDeliveringTime: { hh: 3, mm: 10, ss: 10 },
//     averageCompletedTime: { hh: 4, mm: 20, ss: 0 }
//   },
//   {
//     month: "2025-12",
//     averageAcceptingTime: { hh: 0, mm: 53, ss: 30 },
//     averageDeliveringTime: { hh: 4, mm: 5, ss: 0 },
//     averageCompletedTime: { hh: 5, mm: 30, ss: 10 }
//   }
// ]

// const series = computed(() => [
//   {
//     name: t("labels.average_accepting_time"),
//     data: fakeData.map((item) =>
//       showInSeconds(item.averageAcceptingTime.hh, item.averageAcceptingTime.mm, item.averageAcceptingTime.ss)
//     )
//   },
//   {
//     name: t("labels.average_delivering_time"),
//     data: fakeData.map((item) =>
//       showInSeconds(item.averageCompletedTime.hh, item.averageCompletedTime.mm, item.averageCompletedTime.ss)
//     )
//   },
//   {
//     name: t("labels.average_completed_time"),
//     data: fakeData.map((item) =>
//       showInSeconds(item.averageDeliveringTime.hh, item.averageDeliveringTime.mm, item.averageDeliveringTime.ss)
//     )
//   }
// ])

// const chartOptions = computed<ApexOptions>(() => ({
//   chart: {
//     type: "bar",
//     height: 350,
//     zoom: {
//       allowMouseWheelZoom: false
//     },
//     toolbar: {
//       show: false
//     },
//     background: "transparent"
//   },
//   plotOptions: {
//     bar: {
//       horizontal: false,
//       columnWidth: "55%",
//       borderRadius: 5,
//       borderRadiusApplication: "end"
//     }
//   },
//   dataLabels: {
//     enabled: false
//   },
//   stroke: {
//     show: true,
//     width: 2,
//     colors: ["transparent"]
//   },
//   xaxis: {
//     categories: ["Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct"]
//   },
//   yaxis: {
//     labels: {
//       formatter: function (val) {
//         return secondsToHMS(val).h + " ч " + secondsToHMS(val).m + " мин " + secondsToHMS(val).s + " сек"
//       }
//     }
//   },
//   fill: {
//     opacity: 1
//   },
//   tooltip: {
//     y: {
//       formatter: function (val) {
//         return secondsToHMS(val).h + " ч " + secondsToHMS(val).m + " мин " + secondsToHMS(val).s + " сек"
//       }
//     }
//   },
//   theme: {
//     mode: isDark.value ? "dark" : "light"
//   }
// }))
</script>

<template>
  <div class="container py-10">
    <!-- <div class="mb-10 flex items-center justify-between">
      <h2 class="text-lg">
        {{ t("labels.average_status_duration") }}
      </h2>
    </div>
    <client-only>
      <apexchart type="bar" height="350" :options="chartOptions" :series="series"></apexchart>
    </client-only> -->
  </div>
</template>

<style scoped></style>
