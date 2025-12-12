import { CategoryParamsDTO, type ICategoryList, type ICategoryImage } from "@/modules/category"

export const useCategoryStore = defineStore("category", () => {
  const listState = createListState<ICategoryList>()
  const params = createListParams<CategoryParamsDTO>(new CategoryParamsDTO())
  const image = ref<ICategoryImage>({} as ICategoryImage)

  return { ...listState, params, image }
})
