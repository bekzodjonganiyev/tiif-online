import { type IEvent, type IEventList, EventDTO } from "@/modules/event"

export const useEventApi = () => {
  const { $http } = useNuxtApp()
  const BASE_URL = "/admin/events"

  const getEventList = (params?: any): AsyncResponseContainer<IEventList[]> => {
    return $http.$get(BASE_URL, { params })
  }

  const getEvent = (id: number): AsyncResponseContainer<IEvent> => {
    return $http.$get(`${BASE_URL}/${id}`)
  }

  const saveEvent = (payload: EventDTO): AsyncResponseContainer => {
    return $http.$post(BASE_URL, payload)
  }

  const updateEvent = (payload: EventDTO): AsyncResponseContainer<IEvent> => {
    return $http.$put(`${BASE_URL}/${payload.id}`, payload)
  }

  const deleteEvent = (id: number): AsyncResponseContainer => {
    return $http.$delete(`${BASE_URL}/${id}`)
  }

  return { getEventList, getEvent, saveEvent, updateEvent, deleteEvent }
}
