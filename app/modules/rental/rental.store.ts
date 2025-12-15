import { RentalParamsDTO, type IRental, type IRentalImage } from "@/modules/rental"

export const useRentalStore = defineStore("rental", () => {
  const listState = createListState<IRental>()
  const params = createListParams<RentalParamsDTO>(new RentalParamsDTO())
  const image = ref<IRentalImage>({} as IRentalImage)

  return { ...listState, params, image }
})
