import { type IAgenda, AgendaDTO } from "@/modules/agenda"

export const useAgendaApi = () => {
  const { $http } = useNuxtApp()
  const BASE_URL = "/admin/agendas"

  const getAgendaList = (params?: any): AsyncResponseContainer<IAgenda[]> => {
    return $http.$get(BASE_URL, { params })
  }

  const getAgenda = (id: number): AsyncResponseContainer<IAgenda> => {
    return $http.$get(`${BASE_URL}/${id}`)
  }

  const saveAgenda = (payload: AgendaDTO): AsyncResponseContainer => {
    return $http.$post(BASE_URL, payload)
  }

  const updateAgenda = (payload: AgendaDTO): AsyncResponseContainer<IAgenda> => {
    return $http.$put(`${BASE_URL}/${payload.id}`, payload)
  }

  const deleteAgenda = (id: number): AsyncResponseContainer => {
    return $http.$delete(`${BASE_URL}/${id}`)
  }

  return { getAgendaList, getAgenda, saveAgenda, updateAgenda, deleteAgenda }
}
