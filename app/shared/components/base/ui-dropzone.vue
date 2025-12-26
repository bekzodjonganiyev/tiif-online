<template>
  <div class="space-y-4">
    <!-- Header -->
    <div class="flex items-center justify-between">
      <h3 class="text-sm text-white">{{ label }}</h3>
      <div class="flex items-center gap-2 text-sm text-gray-400">
        <span>{{ acceptLabel }} Max size: {{ maxSizeMB }} mb</span>
        <button
          v-if="showInfo"
          class="flex h-5 w-5 items-center justify-center rounded-full bg-gray-600 text-xs text-white transition-colors hover:bg-gray-500"
        >
          i
        </button>
      </div>
    </div>

    <!-- Dropzone Area -->
    <div
      class="relative cursor-pointer rounded-lg border-2 border-dashed p-8 transition-colors"
      ref="dropZoneRef"
      :class="[
        isOverDropZone ? 'border-blue-500 bg-blue-500 bg-opacity-10' : 'border-gray-600 bg-transparent',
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
    <div v-if="errorMessage" class="flex items-start gap-2 text-sm text-red-500">
      <svg class="mt-0.5 h-5 w-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
        <path
          fill-rule="evenodd"
          d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
          clip-rule="evenodd"
        />
      </svg>
      <span>{{ errorMessage }}</span>
    </div>

    <!-- Uploaded File Preview -->
    <div v-if="uploadedFile" class="flex items-center justify-between rounded-lg bg-gray-800 bg-opacity-50 p-4">
      <div class="flex min-w-0 flex-1 items-center gap-3">
        <!-- File Icon -->
        <div class="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded bg-blue-500">
          <svg class="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"
            />
          </svg>
        </div>

        <!-- File Info -->
        <div class="min-w-0 flex-1">
          <p class="truncate text-sm font-medium text-white">{{ uploadedFile.name }}</p>
          <p class="text-xs text-gray-400">{{ formatFileSize(uploadedFile.size) }}</p>
        </div>

        <!-- Success Badge -->
        <!-- <div class="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-green-500">
          <svg class="h-4 w-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
          </svg>
        </div> -->
      </div>

      <!-- Delete Button -->
      <button
        class="ml-3 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-red-500 transition-colors hover:bg-red-600"
        @click="removeFile"
      >
        <svg class="h-4 w-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>

    <input class="hidden" ref="fileInputRef" type="file" :accept="accept" @change="onFileChange" />
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from "vue"
import { useDropZone } from "@vueuse/core"

interface FileDropzoneProps {
  label: string
  accept: string
  acceptLabel: string
  maxSizeMB?: number
  showInfo?: boolean
}

const props = withDefaults(defineProps<FileDropzoneProps>(), {
  maxSizeMB: 5,
  showInfo: true
})

const emit = defineEmits<{
  upload: [file: File]
  remove: []
}>()

const dropZoneRef = ref<HTMLDivElement>()
const fileInputRef = ref<HTMLInputElement>()
const uploadedFile = ref<File | null>(null)
const errorMessage = ref("")
const hasError = ref(false)

const maxSizeBytes = computed(() => props.maxSizeMB * 1024 * 1024)

const validateFile = (file: File): boolean => {
  errorMessage.value = ""
  hasError.value = false

  // Validate file type
  const acceptedTypes = props.accept.split(",").map((type) => type.trim())
  const fileExtension = "." + file.name.split(".").pop()?.toLowerCase()
  const mimeType = file.type

  const isValidType = acceptedTypes.some((type) => {
    if (type.startsWith(".")) {
      return fileExtension === type.toLowerCase()
    }
    if (type.includes("/*")) {
      const baseType = type.split("/")[0]
      return mimeType.startsWith(baseType + "/")
    }
    return mimeType === type
  })

  if (!isValidType) {
    errorMessage.value = `Invalid file type. Accepted types: ${props.acceptLabel}`
    hasError.value = true
    return false
  }

  // Validate file size
  if (file.size > maxSizeBytes.value) {
    const fileSizeMB = (file.size / (1024 * 1024)).toFixed(2)
    errorMessage.value = `File size must be less than ${props.maxSizeMB} MB (current: ${fileSizeMB} MB)`
    hasError.value = true
    return false
  }

  return true
}

const processFile = (file: File) => {
  const isValid = validateFile(file)

  if (isValid) {
    uploadedFile.value = file
    emit("upload", file)
  }
}

const onDrop = (files: File[] | null) => {
  if (files && files.length > 0) {
    processFile(files[0]!)
  }
}

const { isOverDropZone } = useDropZone(dropZoneRef, {
  onDrop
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

const removeFile = () => {
  uploadedFile.value = null
  errorMessage.value = ""
  hasError.value = false
  if (fileInputRef.value) {
    fileInputRef.value.value = ""
  }
  emit("remove")
}

const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return "0 Bytes"
  const k = 1024
  const sizes = ["Bytes", "KB", "MB", "GB"]
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + " " + sizes[i]
}
</script>
