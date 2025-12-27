import { ApplicationParamsDto, type IApplication } from "@/modules/applications"

export const useApplicationStore = defineStore("measurement", () => {
  const listState = createListState<IApplication>()
  const params = createListParams<ApplicationParamsDto>(new ApplicationParamsDto())

  return { ...listState, params }
})
