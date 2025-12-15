import { HotelParamsDTO, type IHotelList, type IHotelImage } from "@/modules/hotel"

export const useHotelStore = defineStore("hotel", () => {
  const listState = createListState<IHotelList>()
  const params = createListParams<HotelParamsDTO>(new HotelParamsDTO())
  const image = ref<IHotelImage>({} as IHotelImage)

  return { ...listState, params, image }
})
