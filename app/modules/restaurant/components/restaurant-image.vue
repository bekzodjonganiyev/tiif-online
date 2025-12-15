<script setup lang="ts">
import { useRestaurantService, useRestaurantStore } from "@/modules/restaurant"

defineProps<{ label: string }>()

const { open, onChange, reset } = useFileDialog({ accept: "image/*" })

const restaurantService = useRestaurantService()
const restaurantStore = useRestaurantStore()

const { image } = storeToRefs(restaurantStore)

onChange(async (files) => {
  if (files?.length) {
    const file = files.item(0)!
    const url = await readFileAsync(file)
    image.value = { id: Date.now(), url, file, isLocal: true }
  }
})
</script>

<template>
  <div class="mb-4 flex items-start gap-4">
    <ui-avatar size="size-24" font-size="text-4xl" :src="image.url" :label="label" />

    <ui-form-group :label="$t('labels.restaurant_icon')">
      <div class="mt-2 flex items-center gap-2">
        <ui-button variant="white" color="secondary" size="sm" :label="$t('actions.upload')" @click="() => open()" />

        <ui-button
          v-if="image.url"
          variant="white"
          color="danger"
          size="sm"
          :label="$t('actions.remove')"
          @click="restaurantService.deleteRestaurantImage(image.id, image.isLocal, () => reset())"
        />
      </div>
    </ui-form-group>
  </div>
</template>
