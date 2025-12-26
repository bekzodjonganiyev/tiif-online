import type { ICategory } from "./registration.model"

export const useRegistrationStore = defineStore("registration", () => {
  const validations = reactive({
    step_1: false,
    step_2: false,
    step_3: false
  })

  const category = ref<ICategory>()

  return { validations, category }
})
