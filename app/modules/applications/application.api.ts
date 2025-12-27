import type { IApplication } from "@/modules/applications"

export const useApplicationApi = () => {
  const { $http } = useNuxtApp()
  const BASE_URL = "/admin/applications"

  const getApplicationList = (params?: any): AsyncResponseContainer<IApplication[]> => {
    return $http.$get(BASE_URL, { params })
  }

  // const getApplication = (id: number): AsyncResponseContainer<IApplication> => {
  //   return $http.$get(`${BASE_URL}/${id}`)
  // }

  // const saveApplication = (payload: ApplicationDTO): AsyncResponseContainer => {
  //   return $http.$post(BASE_URL, payload)
  // }

  // const updateApplication = (payload: ApplicationDTO): AsyncResponseContainer<IApplication> => {
  //   return $http.$put(`${BASE_URL}/${payload.id}`, payload)
  // }

  // const deleteApplication = (id: number): AsyncResponseContainer => {
  //   return $http.$delete(`${BASE_URL}/${id}`)
  // }

  return { getApplicationList /*getApplication, saveApplication, updateApplication, deleteApplication*/ }
}
