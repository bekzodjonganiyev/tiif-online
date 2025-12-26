<template>
  <div class="space-y-4 rounded-md bg-white/10 p-4">
    <!-- Header -->
    <div class="flex items-center justify-between">
      <h3 class="text-lg text-white">{{ label }}</h3>
      <div class="flex items-center gap-2 text-sm text-gray-400">
        <span>(jpg/jpeg) Max size: 200 kb</span>
        <button class="flex h-5 w-5 items-center justify-center rounded-full bg-gray-600 text-xs text-white">i</button>
      </div>
    </div>

    <!-- Dropzone Area -->
    <div
      class="relative cursor-pointer rounded-lg border-2 border-dashed p-8 transition-colors"
      ref="dropZoneRef"
      :class="[
        isOverDropZone ? 'border-blue-500 bg-blue-500 bg-opacity-10' : 'border-white/30 bg-transparent',
        hasError ? 'border-red-500' : ''
      ]"
      @click="openFileDialog"
    >
      <div class="text-center text-gray-400">
        <p class="text-base">
          Drag & drop your file or
          <span class="text-blue-400 underline">Browse</span>
        </p>
      </div>
    </div>

    <!-- Error Message -->
    <div v-if="errorMessage" class="text-sm text-red-500">
      {{ errorMessage }}
    </div>

    <!-- Requirements and Preview -->
    <div class="flex items-start justify-between gap-8">
      <!-- Requirements List -->
      <ul class="flex-1 space-y-2 text-sm text-gray-300">
        <li class="flex items-start gap-2">
          <span class="mt-1">•</span>
          <span>Taken within the last 6 months</span>
        </li>
        <li class="flex items-start gap-2">
          <span class="mt-1">•</span>
          <span>Clear view or your face</span>
        </li>
        <li class="flex items-start gap-2">
          <span class="mt-1">•</span>
          <span>Natural, unedited (no filters or AI)</span>
        </li>
        <li class="flex items-start gap-2">
          <span class="mt-1">•</span>
          <span>Taken by someone else (not a selfie)</span>
        </li>
        <li class="flex items-start gap-2">
          <span class="mt-1">•</span>
          <span>Without glasses</span>
        </li>
        <li class="flex items-start gap-2">
          <span class="mt-1">•</span>
          <span>Plain white background (no shadows or textures)</span>
        </li>
      </ul>

      <!-- Image Preview -->
      <div v-if="uploadedImage" class="relative flex-shrink-0">
        <div class="relative overflow-hidden rounded-lg border-2 border-gray-600 bg-white" style="width: 140px">
          <img
            class="h-auto w-full object-cover"
            alt="Uploaded photo"
            style="aspect-ratio: 3.5/4.5"
            :src="uploadedImage.url"
          />

          <!-- Success Badge -->
          <!-- <div class="absolute left-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-green-500">
            <svg class="h-4 w-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
            </svg>
          </div> -->

          <!-- Delete Button -->
          <button
            class="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-red-500 transition-colors hover:bg-red-600"
            @click.stop="removeImage"
          >
            <svg class="h-4 w-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>
    </div>

    <input class="hidden" ref="fileInputRef" type="file" accept="image/jpeg,image/jpg" @change="onFileChange" />
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue"
import { useDropZone } from "@vueuse/core"

interface ImageDropzoneProps {
  label?: string
  maxSize?: number // in KB
}

const props = withDefaults(defineProps<ImageDropzoneProps>(), {
  label: "Upload Personal Photo",
  maxSize: 200
})

const emit = defineEmits<{
  upload: [file: File, url: string]
  remove: []
}>()

const dropZoneRef = ref<HTMLDivElement>()
const fileInputRef = ref<HTMLInputElement>()
const uploadedImage = ref<{ url: string; file: File } | null>(null)
const errorMessage = ref("")
const hasError = ref(false)

const validateImage = async (file: File): Promise<boolean> => {
  errorMessage.value = ""
  hasError.value = false

  // Validate file type
  if (!["image/jpeg", "image/jpg"].includes(file.type)) {
    errorMessage.value = "Only JPG/JPEG files are allowed"
    hasError.value = true
    return false
  }

  // Validate file size
  const fileSizeKB = file.size / 1024
  if (fileSizeKB > props.maxSize) {
    errorMessage.value = `File size must be less than ${props.maxSize} KB (current: ${Math.round(fileSizeKB)} KB)`
    hasError.value = true
    return false
  }

  // Validate image dimensions
  return new Promise((resolve) => {
    const img = new Image()
    const url = URL.createObjectURL(file)

    img.onload = () => {
      URL.revokeObjectURL(url)

      // Calculate aspect ratio (3.5:4.5 = 0.778)
      const aspectRatio = img.width / img.height
      const expectedRatio = 3.5 / 4.5
      const tolerance = 0.1

      if (Math.abs(aspectRatio - expectedRatio) > tolerance) {
        errorMessage.value = `Image aspect ratio should be 3.5:4.5 (portrait orientation)`
        hasError.value = true
        resolve(false)
      } else {
        resolve(true)
      }
    }

    img.onerror = () => {
      URL.revokeObjectURL(url)
      errorMessage.value = "Failed to load image"
      hasError.value = true
      resolve(false)
    }

    img.src = url
  })
}

const processFile = async (file: File) => {
  const isValid = await validateImage(file)

  if (isValid) {
    const url = URL.createObjectURL(file)
    uploadedImage.value = { url, file }
    emit("upload", file, url)
  }
}

const onDrop = (files: File[] | null) => {
  if (files && files.length > 0) {
    processFile(files[0]!)
  }
}

const { isOverDropZone } = useDropZone(dropZoneRef, {
  onDrop,
  dataTypes: ["image/jpeg", "image/jpg"]
})

const openFileDialog = () => {
  fileInputRef.value?.click()
}

const onFileChange = (event: Event) => {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]
  if (file) {
    processFile(file)
  }
}

const removeImage = () => {
  if (uploadedImage.value) {
    URL.revokeObjectURL(uploadedImage.value.url)
    uploadedImage.value = null
    errorMessage.value = ""
    hasError.value = false
    if (fileInputRef.value) {
      fileInputRef.value.value = ""
    }
    emit("remove")
  }
}
</script>
