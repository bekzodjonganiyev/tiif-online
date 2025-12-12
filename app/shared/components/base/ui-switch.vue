<template>
  <button
    role="switch"
    :class="[
      'relative inline-flex flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2',
      {
        // Checked/Active state styles (Ant Design blue)
        'bg-primary-600 focus:ring-primary-600': model,
        // Unchecked/Inactive state styles (Ant Design gray)
        'bg-gray-300 focus:ring-gray-400': !model,
        // Small size
        'h-5 w-9': size === 'small',
        // Default size
        'h-6 w-11': size === 'default',
        // Disabled state (lighter gray background, no pointer)
        'cursor-not-allowed opacity-50': disabled
      }
    ]"
    :aria-checked="model"
    :disabled="disabled"
    @click="toggle"
  >
    <span class="sr-only">Toggle</span>

    <span
      aria-hidden="true"
      :class="[
        'pointer-events-none inline-block transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out',
        {
          // Small size handle
          'h-4 w-4': size === 'small',
          // Default size handle
          'h-5 w-5': size === 'default',

          // Checked/Active state positioning
          'translate-x-4': model && size === 'small',
          'translate-x-5': model && size === 'default',

          // Unchecked/Inactive state positioning
          'translate-x-0': !model
        }
      ]"
    ></span>
  </button>
</template>

<script setup lang="ts">
// Define the valid type for the size prop
type SwitchSize = "default" | "small"

// 1. Define and bind the v-model property using defineModel
// The switch state must be a boolean.
const model = defineModel<boolean>({ default: false })

// 2. Define the props interface
interface SwitchProps {
  // Switch size: 'default' or 'small' (Ant Design compliant)
  size?: SwitchSize
  // Disabled state
  disabled?: boolean
}

// 3. Define the props and default values using withDefaults
const props = withDefaults(defineProps<SwitchProps>(), {
  size: "small",
  disabled: false
})

// Toggle function
const toggle = () => {
  // Only toggle if the switch is not disabled
  if (!props.disabled) {
    // Directly setting the value of the `model` Ref automatically triggers the update
    model.value = !model.value
  }
}
</script>
