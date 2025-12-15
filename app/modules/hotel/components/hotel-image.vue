<script setup lang="ts">
import { useHotelService, useHotelStore } from "@/modules/hotel"

defineProps<{ label: string }>()

const { open, onChange, reset } = useFileDialog({ accept: "image/*" })

const hotelService = useHotelService()
const hotelStore = useHotelStore()

const { image } = storeToRefs(hotelStore)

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

    <ui-form-group :label="$t('labels.featured_image')">
      <div class="mt-2 flex items-center gap-2">
        <ui-button variant="white" color="secondary" size="sm" :label="$t('actions.upload')" @click="() => open()" />

        <ui-button
          v-if="image.url"
          variant="white"
          color="danger"
          size="sm"
          :label="$t('actions.remove')"
          @click="hotelService.deleteHotelImage(image.id, image.isLocal, () => reset())"
        />
      </div>
    </ui-form-group>
  </div>
</template>
