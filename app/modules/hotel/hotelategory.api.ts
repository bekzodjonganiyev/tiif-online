import { type IHotel, type IHotelImage, HotelDTO } from "@/modules/hotel"

export const useHotelApi = () => {
  const { $http } = useNuxtApp()
  const BASE_URL = "/admin/hotels"
  const DOC_BASE_URL = "/files"

  const getHotelList = (params?: any): AsyncResponseContainer<IHotel[]> => {
    return $http.$get(BASE_URL, { params })
  }

  const getHotel = (id: number): AsyncResponseContainer<IHotel> => {
    return $http.$get(`${BASE_URL}/${id}`)
  }

  const saveHotel = (payload: HotelDTO): AsyncResponseContainer => {
    return $http.$post(BASE_URL, payload)
  }

  const updateHotel = (payload: HotelDTO): AsyncResponseContainer<IHotel> => {
    return $http.$put(`${BASE_URL}/${payload.id}`, payload)
  }

  const deleteHotel = (id: number): AsyncResponseContainer => {
    return $http.$delete(`${BASE_URL}/${id}`)
  }

  const uploadHotelImage = (payload: FormData): AsyncResponseContainer<IHotelImage> => {
    return $http.$post(`${DOC_BASE_URL}/upload`, payload)
  }

  const deleteHotelImage = (id: number): AsyncResponseContainer => {
    return $http.$delete(`${DOC_BASE_URL}/delete/${id}`)
  }

  return {
    getHotelList,
    getHotel,
    saveHotel,
    updateHotel,
    deleteHotel,
    uploadHotelImage,
    deleteHotelImage
  }
}
