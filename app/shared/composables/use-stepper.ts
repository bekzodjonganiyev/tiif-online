export const useStepper = (steps: Ref<Step[]>) => {
  const currentStepIndex = ref(0)

  // Returns the step object itself for easy rendering in <component :is="..." />
  const step = computed(() => steps.value[currentStepIndex.value])

  const currentStep = computed(() => currentStepIndex.value + 1)

  const isCompleted = computed(() => steps.value.every((s) => s.isCompleted))

  // 2. goTo function with safety check
  const goTo = (id: number) => {
    const index = steps.value.findIndex((s) => s.id === id)
    if (index !== -1) {
      currentStepIndex.value = index
    }
  }

  // 1. next function with "Object is possibly undefined" fix
  const next = () => {
    const activeStep = steps.value[currentStepIndex.value]

    // Fix: Explicitly check if activeStep exists before mutating
    if (!activeStep) return

    activeStep.isCompleted = true

    if (currentStepIndex.value < steps.value.length - 1) {
      currentStepIndex.value++
    }
  }

  return {
    step, // Current step object
    currentStep,
    isCompleted,
    next,
    goTo
  }
}
