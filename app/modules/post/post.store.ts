import { PostParamsDTO, type IPostList, type IPostImage } from "@/modules/post"

export const usePostStore = defineStore("post", () => {
  const listState = createListState<IPostList>()
  const params = createListParams<PostParamsDTO>(new PostParamsDTO())
  const image = ref<IPostImage>({} as IPostImage)

  return { ...listState, params, image }
})
