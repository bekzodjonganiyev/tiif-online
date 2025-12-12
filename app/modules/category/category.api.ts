import { type ICategory, type ICategoryImage, type ICategoryList, CategoryDTO } from "@/modules/category"

export const useCategoryApi = () => {
  const { $http } = useNuxtApp()
  const BASE_URL = "/admin/participant-categories"
  const DOC_BASE_URL = "/files"

  const getCategoryList = (params?: any): AsyncResponseContainer<ICategoryList[]> => {
    return $http.$get(BASE_URL, { params })
  }

  const getCategory = (id: number): AsyncResponseContainer<ICategory> => {
    return $http.$get(`${BASE_URL}/${id}`)
  }

  const saveCategory = (payload: CategoryDTO): AsyncResponseContainer => {
    return $http.$post(BASE_URL, payload)
  }

  const updateCategory = (payload: CategoryDTO): AsyncResponseContainer<ICategory> => {
    return $http.$put(`${BASE_URL}/${payload.id}`, payload)
  }

  const deleteCategory = (id: number): AsyncResponseContainer => {
    return $http.$delete(`${BASE_URL}/${id}`)
  }

  const uploadCategoryImage = (payload: FormData): AsyncResponseContainer<ICategoryImage> => {
    return $http.$post(`${DOC_BASE_URL}/upload`, payload)
  }

  const deleteCategoryImage = (id: number): AsyncResponseContainer => {
    return $http.$delete(`${DOC_BASE_URL}/delete/${id}`)
  }

  return {
    getCategoryList,
    getCategory,
    saveCategory,
    updateCategory,
    deleteCategory,
    uploadCategoryImage,
    deleteCategoryImage
  }
}
