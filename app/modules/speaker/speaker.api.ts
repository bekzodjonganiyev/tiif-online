import { type ISpeaker, type ISpeakerImage, type ISpeakerList, SpeakerDTO } from "@/modules/speaker"

export const useSpeakerApi = () => {
  const { $http } = useNuxtApp()
  const BASE_URL = "/admin/participant-categories"
  const DOC_BASE_URL = "/files"

  const getSpeakerList = (params?: any): AsyncResponseContainer<ISpeakerList[]> => {
    return $http.$get(BASE_URL, { params })
  }

  const getSpeaker = (id: number): AsyncResponseContainer<ISpeaker> => {
    return $http.$get(`${BASE_URL}/${id}`)
  }

  const saveSpeaker = (payload: SpeakerDTO): AsyncResponseContainer => {
    return $http.$post(BASE_URL, payload)
  }

  const updateSpeaker = (payload: SpeakerDTO): AsyncResponseContainer<ISpeaker> => {
    return $http.$put(`${BASE_URL}/${payload.id}`, payload)
  }

  const deleteSpeaker = (id: number): AsyncResponseContainer => {
    return $http.$delete(`${BASE_URL}/${id}`)
  }

  const uploadSpeakerImage = (payload: FormData): AsyncResponseContainer<ISpeakerImage> => {
    return $http.$post(`${DOC_BASE_URL}/upload`, payload)
  }

  const deleteSpeakerImage = (id: number): AsyncResponseContainer => {
    return $http.$delete(`${DOC_BASE_URL}/delete/${id}`)
  }

  return {
    getSpeakerList,
    getSpeaker,
    saveSpeaker,
    updateSpeaker,
    deleteSpeaker,
    uploadSpeakerImage,
    deleteSpeakerImage
  }
}
