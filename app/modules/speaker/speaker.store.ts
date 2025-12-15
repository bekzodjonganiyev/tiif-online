import { SpeakerParamsDTO, type ISpeakerList, type ISpeakerImage } from "@/modules/speaker"

export const useSpeakerStore = defineStore("speaker", () => {
  const listState = createListState<ISpeakerList>()
  const params = createListParams<SpeakerParamsDTO>(new SpeakerParamsDTO())
  const image = ref<ISpeakerImage>({} as ISpeakerImage)

  return { ...listState, params, image }
})
