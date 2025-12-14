<script setup lang="ts">
import { usePostService, usePostStore } from "@/modules/post"

defineProps<{ label: string }>()

const { open, onChange, reset } = useFileDialog({ accept: "image/*" })

const service = usePostService()
const store = usePostStore()

const { image } = storeToRefs(store)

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
    <ui-avatar size="size-32" font-size="text-4xl" :src="image.url" :label="label" />

    <ui-form-group :label="$t('labels.post_image')">
      <div class="mt-2 flex items-center gap-2">
        <ui-button variant="white" color="secondary" size="sm" :label="$t('actions.upload')" @click="() => open()" />

        <ui-button
          v-if="image.url"
          variant="white"
          color="danger"
          size="sm"
          :label="$t('actions.remove')"
          @click="service.deletePostImage(image.id, image.isLocal, () => reset())"
        />
      </div>
    </ui-form-group>
  </div>
</template>
