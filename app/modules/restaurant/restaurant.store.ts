import { RestaurantParamsDTO, type IRestaurantList, type IRestaurantImage } from "@/modules/restaurant"

export const useRestaurantStore = defineStore("restaurant", () => {
  const listState = createListState<IRestaurantList>()
  const params = createListParams<RestaurantParamsDTO>(new RestaurantParamsDTO())
  const image = ref<IRestaurantImage>({} as IRestaurantImage)

  return { ...listState, params, image }
})
