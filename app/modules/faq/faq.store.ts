import { DirectionParamsDTO, type IDirection } from "@/modules/direction"

export const useDirectionStore = defineStore("direction", () => {
  const listState = createListState<IDirection>()
  const params = createListParams<DirectionParamsDTO>(new DirectionParamsDTO())

  return { ...listState, params }
})
