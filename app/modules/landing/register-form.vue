<script setup lang="ts">
import Step1 from "./step-1.vue"
import Step2 from "./step-2.vue"
import Step3 from "./step-3.vue"

const mySteps = ref<Step[]>([
  {
    id: 1,
    label: "Choose participation role",
    buttonLabel: "Next",
    icon: "fig:user-2",
    component: Step1,
    isCompleted: false
  },
  {
    id: 2,
    label: "Privacy policy",
    buttonLabel: "Agree and continue",
    icon: "fig:shit",
    component: Step2,
    isCompleted: false
  },
  {
    id: 3,
    label: "Personal information",
    buttonLabel: "Submit",
    icon: "fig:user-3",
    component: Step3,
    isCompleted: false
  }
])

const { currentStep, next, step, goTo } = useStepper(mySteps)

const validateAndNavigate = (step: number) => {
  // Add your validation logic here
  goTo(step)
}
</script>

<template>
  <div class="flex w-full flex-col items-center gap-8">
    <!-- Indicator -->
    <div class="flex items-center justify-center gap-10">
      <div
        v-for="item in mySteps"
        class="flex cursor-pointer flex-col items-center gap-1"
        :key="item.id"
        @click="validateAndNavigate(item.id)"
      >
        <span
          class="grid h-14 w-14 place-items-center rounded-full bg-white/10"
          :class="{
            'bg-secondary-500': item.isCompleted,
            'border': currentStep === item.id && !item.isCompleted
          }"
        >
          <icon class="text-3xl" :name="item.icon" />
        </span>
        <span>{{ item.label }}</span>
      </div>
    </div>

    <!-- Current Step content -->
    <component v-if="step" :is="step.component" />

    <!-- Next button -->
    <ui-button @click="next">
      {{ step?.buttonLabel }}
    </ui-button>
  </div>
</template>
