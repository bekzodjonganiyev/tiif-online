import { RentalParamsDTO, type IRentalList, type IRentalImage } from "@/modules/rental"

export const useRentalStore = defineStore("rental", () => {
  const listState = createListState<IRentalList>()
  const params = createListParams<RentalParamsDTO>(new RentalParamsDTO())
  const image = ref<IRentalImage>({} as IRentalImage)

  return { ...listState, params, image }
})
