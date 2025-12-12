import { type IDirection, DirectionDTO } from "@/modules/direction"

export const useDirectionApi = () => {
  const { $http } = useNuxtApp()
  const BASE_URL = "/admin/directions"

  const getDirectionList = (params?: any): AsyncResponseContainer<IDirection[]> => {
    return $http.$get(BASE_URL, { params })
  }

  const getDirection = (id: number): AsyncResponseContainer<IDirection> => {
    return $http.$get(`${BASE_URL}/${id}`)
  }

  const saveDirection = (payload: DirectionDTO): AsyncResponseContainer => {
    return $http.$post(BASE_URL, payload)
  }

  const updateDirection = (payload: DirectionDTO): AsyncResponseContainer<IDirection> => {
    return $http.$put(`${BASE_URL}/${payload.id}`, payload)
  }

  const deleteDirection = (id: number): AsyncResponseContainer => {
    return $http.$delete(`${BASE_URL}/${id}`)
  }

  return { getDirectionList, getDirection, saveDirection, updateDirection, deleteDirection }
}
