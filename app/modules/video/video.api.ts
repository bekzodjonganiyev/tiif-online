import { type IVideo, VideoDTO } from "@/modules/video"

export const useVideoApi = () => {
  const { $http } = useNuxtApp()
  const BASE_URL = "/admin/videos"

  const getVideoList = (params?: any): AsyncResponseContainer<IVideo[]> => {
    return $http.$get(BASE_URL, { params })
  }

  const getVideo = (id: number): AsyncResponseContainer<IVideo> => {
    return $http.$get(`${BASE_URL}/${id}`)
  }

  const saveVideo = (payload: VideoDTO): AsyncResponseContainer => {
    return $http.$post(BASE_URL, payload)
  }

  const updateVideo = (payload: VideoDTO): AsyncResponseContainer<IVideo> => {
    return $http.$put(`${BASE_URL}/${payload.id}`, payload)
  }

  const deleteVideo = (id: number): AsyncResponseContainer => {
    return $http.$delete(`${BASE_URL}/${id}`)
  }

  return { getVideoList, getVideo, saveVideo, updateVideo, deleteVideo }
}
