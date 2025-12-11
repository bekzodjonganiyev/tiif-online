import { type ISession, SessionDTO } from "@/modules/session"

export const useSessionApi = () => {
  const { $http } = useNuxtApp()
  const BASE_URL = "/admin/sessions"

  const getSessions = (params?: any): AsyncResponseContainer<ISession[]> => {
    return $http.$get(BASE_URL, { params })
  }

  const getSession = (id: number): AsyncResponseContainer<ISession> => {
    return $http.$get(`${BASE_URL}/${id}`)
  }

  const saveSession = (payload: SessionDTO): AsyncResponseContainer => {
    return $http.$post(BASE_URL, payload)
  }

  const updateSession = (payload: SessionDTO): AsyncResponseContainer<ISession> => {
    return $http.$put(`${BASE_URL}/${payload.id}`, payload)
  }

  const deleteSession = (id: number): AsyncResponseContainer => {
    return $http.$delete(`${BASE_URL}/${id}`)
  }

  return { getSessions, getSession, saveSession, updateSession, deleteSession }
}
