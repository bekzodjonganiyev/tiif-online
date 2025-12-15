import { debounce } from "lodash-es"
import { useVideoApi, useVideoStore } from "@/modules/video"
import { VideoDTO } from "@/modules/video"

export const useVideoService = () => {
  const { $toast } = useNuxtApp()
  const { t } = useI18n()
  const modal = useModal()
  const alert = useAlert()

  const api = useVideoApi()
  const store = useVideoStore()

  const getVideoList = (params?: any) => {
    store.loading = true

    api
      .getVideoList(params)
      .then(({ data }) => (store.items = data))
      .finally(() => (store.loading = false))
  }

  const filterVideos = () => {
    store.params.page = 0
    getVideoList()
  }

  const debouncedFilterVideos = debounce(filterVideos, 600)

  const getVideo = (id: number, form: Ref<VideoDTO>, loading: Ref<boolean>) => {
    loading.value = true

    api
      .getVideo(id)
      .then((res) => {
        form.value = new VideoDTO(res.data)
      })
      .finally(() => (loading.value = false))
  }

  const saveVideo = (form: Ref<VideoDTO>, loading: Ref<boolean>) => {
    loading.value = true

    const action = form.value.id ? api.updateVideo : api.saveVideo

    action(form.value)
      .then(() => {
        modal.hide("video")
        $toast.success(t("messages.success.saved"))
        getVideoList()
      })
      .finally(() => (loading.value = false))
  }

  const deleteVideo = (id: number) => {
    alert.confirmDelete().then(() => {
      store.loading = true

      api
        .deleteVideo(id)
        .then(() => {
          $toast.success(t("messages.success.deleted"))
          getVideoList()
        })
        .finally(() => (store.loading = false))
    })
  }

  return { getVideoList, getVideo, saveVideo, deleteVideo, filterVideos, debouncedFilterVideos }
}
