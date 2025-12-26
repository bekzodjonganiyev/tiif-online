<script setup lang="ts">
import { useRegistrationStore } from "./registration.store"
import Step1 from "./step-1.vue"
import Step2 from "./step-2.vue"
import Step3 from "./step-3.vue"

const store = useRegistrationStore()
const { validations } = storeToRefs(store)

const el = useTemplateRef("el")
const { y } = useElementBounding(el)

const steps = computed<Step[]>(() => [
  {
    id: 1,
    label: "Choose participation role",
    buttonLabel: "Next",
    icon: "fig:user-2",
    component: Step1,
    isCompleted: false,
    isValid: validations.value.step_1 || false
  },
  {
    id: 2,
    label: "Privacy policy",
    buttonLabel: "Agree and continue",
    icon: "fig:shit",
    component: Step2,
    isCompleted: false,
    isValid: validations.value.step_2 || false
  },
  {
    id: 3,
    label: "Personal information",
    buttonLabel: "Submit",
    icon: "fig:user-3",
    component: Step3,
    isCompleted: false,
    isValid: validations.value.step_3 || false
  }
])

const { currentStep, next, step, goTo } = useStepper(steps)

const validateAndNavigate = (step: number) => {
  // Add your validation logic here
  // goTo(step)
  console.log(step)
}
</script>

<template>
  <div class="flex w-full flex-col items-center gap-8">
    <!-- Indicator -->
    <div class="min-w-7xl flex items-center justify-evenly gap-20 py-2" ref="el" :class="{ 'bg-white/10': y === 64 }">
      <div
        v-for="item in steps"
        class="flex cursor-pointer flex-col items-center gap-1"
        :key="item.id"
        @click="validateAndNavigate(item.id)"
      >
        <span
          class="grid h-14 w-14 place-items-center rounded-full bg-white/10"
          :class="{
            '!bg-secondary-500': item.isCompleted,
            'border': currentStep === item.id && !item.isCompleted
          }"
        >
          <icon class="text-3xl" :name="item.icon" />
        </span>
        <span>{{ item.label }}</span>
      </div>
    </div>

    <!-- <component v-if="step" :is="step.component" /> -->
    <!-- Current Step content -->
    <step-1 v-if="currentStep === 1" />
    <step-2 v-if="currentStep === 2" />
    <step-3 v-if="currentStep === 3" />

    <!-- Next button -->
    <div class="space-x-4">
      <ui-button v-if="currentStep > 1" label="Back" @click="goTo(currentStep - 1)" />
      <ui-button @click="next">
        {{ step?.buttonLabel }}
      </ui-button>
    </div>
  </div>
</template>
