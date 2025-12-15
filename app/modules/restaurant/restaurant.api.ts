import { type IRestaurant, type IRestaurantImage, type IRestaurantList, RestaurantDTO } from "@/modules/restaurant"

export const useRestaurantApi = () => {
  const { $http } = useNuxtApp()
  const BASE_URL = "/admin/participant-categories"
  const DOC_BASE_URL = "/files"

  const getRestaurantList = (params?: any): AsyncResponseContainer<IRestaurantList[]> => {
    return $http.$get(BASE_URL, { params })
  }

  const getRestaurant = (id: number): AsyncResponseContainer<IRestaurant> => {
    return $http.$get(`${BASE_URL}/${id}`)
  }

  const saveRestaurant = (payload: RestaurantDTO): AsyncResponseContainer => {
    return $http.$post(BASE_URL, payload)
  }

  const updateRestaurant = (payload: RestaurantDTO): AsyncResponseContainer<IRestaurant> => {
    return $http.$put(`${BASE_URL}/${payload.id}`, payload)
  }

  const deleteRestaurant = (id: number): AsyncResponseContainer => {
    return $http.$delete(`${BASE_URL}/${id}`)
  }

  const uploadRestaurantImage = (payload: FormData): AsyncResponseContainer<IRestaurantImage> => {
    return $http.$post(`${DOC_BASE_URL}/upload`, payload)
  }

  const deleteRestaurantImage = (id: number): AsyncResponseContainer => {
    return $http.$delete(`${DOC_BASE_URL}/delete/${id}`)
  }

  return {
    getRestaurantList,
    getRestaurant,
    saveRestaurant,
    updateRestaurant,
    deleteRestaurant,
    uploadRestaurantImage,
    deleteRestaurantImage
  }
}
