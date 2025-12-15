import { VideoParamsDTO, type IVideo } from "@/modules/video"

export const useVideoStore = defineStore("video", () => {
  const listState = createListState<IVideo>()
  const params = createListParams<VideoParamsDTO>(new VideoParamsDTO())

  return { ...listState, params }
})
