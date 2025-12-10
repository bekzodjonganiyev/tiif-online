<script setup lang="ts">
import { ref, computed, onMounted, watch } from "vue"

// Using defineModel instead of modelValue prop and emits
const model = defineModel<File | undefined>()

interface Props {
  size?: "xs" | "sm" | "md" | "lg" | "xl" | "2xl"
  color?: "primary" | "secondary" | "success" | "warning" | "danger"
  placeholder?: string
  accept?: string
  disabled?: boolean
  clearable?: boolean
  previewSize?: number
}

const props = withDefaults(defineProps<Props>(), {
  accept: "image/*",
  size: "md",
  color: "primary",
  placeholder: "Upload avatar",
  previewSize: 120
})

const avatarPreview = ref<string>("")
const fileName = ref<string>("")
const input = ref<HTMLInputElement>()

const onClick = () => {
  if (!props.disabled) {
    input.value?.click()
  }
}

const onClear = () => {
  if (input.value?.value) input.value.value = ""
  model.value = undefined
  avatarPreview.value = ""
  fileName.value = ""
}

const handleFileChange = (file?: File) => {
  model.value = file
  setFileName(file)

  if (file && file.type.startsWith("image/")) {
    const reader = new FileReader()
    reader.onload = (e) => {
      avatarPreview.value = e.target?.result as string
    }
    reader.readAsDataURL(file)
  } else {
    avatarPreview.value = ""
  }
}

const setFileName = (file?: File) => {
  fileName.value = file?.name || ""
}

onMounted(() => {
  const element = document.createElement("input")
  element.type = "file"
  element.accept = props.accept || "image/*"

  element.onchange = () => {
    const file = element.files?.[0]
    if (file) {
      handleFileChange(file)
    }
  }

  input.value = element

  // Set initial preview if model value exists
  if (model.value instanceof File && model.value.type.startsWith("image/")) {
    const reader = new FileReader()
    reader.onload = (e) => {
      avatarPreview.value = e.target?.result as string
    }
    reader.readAsDataURL(model.value)
    setFileName(model.value)
  }
})

// Watch for external model changes
watch(
  model,
  (value) => {
    if (!value) {
      setFileName(undefined)
      avatarPreview.value = ""
    } else if (value instanceof File) {
      setFileName(value)

      if (value.type.startsWith("image/") && !avatarPreview.value) {
        const reader = new FileReader()
        reader.onload = (e) => {
          avatarPreview.value = e.target?.result as string
        }
        reader.readAsDataURL(value)
      }
    }
  },
  { immediate: true }
)

const avatarClasses = computed(() => ({
  [`ui-avatar-${props.size}`]: true,
  [`ui-avatar-${props.color}`]: true,
  "ui-avatar-disabled": props.disabled
}))

const containerClasses = computed(() => ({
  [`ui-avatar-input-${props.size}`]: true,
  [`ui-avatar-input-${props.color}`]: true,
  "ui-avatar-input-disabled": props.disabled
}))
</script>

<template>
  <div class="ui-avatar-input" :class="containerClasses">
    <div
      class="ui-avatar-preview"
      :style="{ width: `${previewSize}px`, height: `${previewSize}px` }"
      :class="avatarClasses"
      @click="onClick"
      @keydown.enter.space="onClick"
    >
      <img v-if="avatarPreview" class="ui-avatar-image" alt="Avatar preview" :src="avatarPreview" />
      <div v-else class="ui-avatar-placeholder">
        <slot name="placeholder">
          <i class="le-user text-2xl" />
          <span class="ui-avatar-upload-text">{{ placeholder }}</span>
        </slot>
      </div>

      <div v-if="!disabled" class="ui-avatar-overlay">
        <slot name="overlay-icon">
          <i class="le-camera text-xl" />
        </slot>
      </div>
    </div>

    <div v-if="fileName && clearable !== false" class="ui-avatar-actions">
      <div class="ui-avatar-filename">{{ fileName }}</div>
      <ui-icon-button
        icon-name="lucide:trash-2"
        type="button"
        variant="ghost"
        color="danger"
        size="sm"
        :disabled="disabled"
        @click="onClear"
      />
    </div>
  </div>
</template>

<style scoped>
.ui-avatar-input {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
}

.ui-avatar-preview {
  position: relative;
  border-radius: 50%;
  overflow: hidden;
  background-color: #f3f4f6;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  border: 2px solid transparent;
  transition: all 0.2s ease;
}

.ui-avatar-primary:hover {
  border-color: #3b82f6;
}

.ui-avatar-secondary:hover {
  border-color: #6b7280;
}

.ui-avatar-success:hover {
  border-color: #10b981;
}

.ui-avatar-warning:hover {
  border-color: #f59e0b;
}

.ui-avatar-danger:hover {
  border-color: #ef4444;
}

.ui-avatar-disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.ui-avatar-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.ui-avatar-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #9ca3af;
  height: 100%;
  width: 100%;
  padding: 0.5rem;
  text-align: center;
}

.ui-avatar-upload-text {
  font-size: 0.75rem;
  margin-top: 0.25rem;
}

.ui-avatar-overlay {
  position: absolute;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.2s ease;
  color: white;
}

.ui-avatar-preview:hover .ui-avatar-overlay {
  opacity: 1;
}

.ui-avatar-actions {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.ui-avatar-filename {
  font-size: 0.875rem;
  color: #6b7280;
  max-width: 200px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* Size variants */
.ui-avatar-xs {
  width: 32px;
  height: 32px;
}

.ui-avatar-sm {
  width: 48px;
  height: 48px;
}

.ui-avatar-md {
  width: 64px;
  height: 64px;
}

.ui-avatar-lg {
  width: 96px;
  height: 96px;
}

.ui-avatar-xl {
  width: 128px;
  height: 128px;
}

.ui-avatar-2xl {
  width: 160px;
  height: 160px;
}
</style>
