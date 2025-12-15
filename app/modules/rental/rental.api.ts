import { type IRental, type IRentalImage, type IRentalList, RentalDTO } from "@/modules/rental"

export const useRentalApi = () => {
  const { $http } = useNuxtApp()
  const BASE_URL = "/admin/participant-categories"
  const DOC_BASE_URL = "/files"

  const getRentalList = (params?: any): AsyncResponseContainer<IRentalList[]> => {
    return $http.$get(BASE_URL, { params })
  }

  const getRental = (id: number): AsyncResponseContainer<IRental> => {
    return $http.$get(`${BASE_URL}/${id}`)
  }

  const saveRental = (payload: RentalDTO): AsyncResponseContainer => {
    return $http.$post(BASE_URL, payload)
  }

  const updateRental = (payload: RentalDTO): AsyncResponseContainer<IRental> => {
    return $http.$put(`${BASE_URL}/${payload.id}`, payload)
  }

  const deleteRental = (id: number): AsyncResponseContainer => {
    return $http.$delete(`${BASE_URL}/${id}`)
  }

  const uploadRentalImage = (payload: FormData): AsyncResponseContainer<IRentalImage> => {
    return $http.$post(`${DOC_BASE_URL}/upload`, payload)
  }

  const deleteRentalImage = (id: number): AsyncResponseContainer => {
    return $http.$delete(`${DOC_BASE_URL}/delete/${id}`)
  }

  return {
    getRentalList,
    getRental,
    saveRental,
    updateRental,
    deleteRental,
    uploadRentalImage,
    deleteRentalImage
  }
}
