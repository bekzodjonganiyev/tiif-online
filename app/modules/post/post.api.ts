import { type IPost, type IPostImage, type IPostList, PostDTO } from "@/modules/post"

export const usePostApi = () => {
  const { $http } = useNuxtApp()
  const BASE_URL = "/admin/posts"
  const DOC_BASE_URL = "/files"

  const getPostList = (params?: any): AsyncResponseContainer<IPostList[]> => {
    return $http.$get(BASE_URL, { params })
  }

  const getPost = (id: number): AsyncResponseContainer<IPost> => {
    return $http.$get(`${BASE_URL}/${id}`)
  }

  const savePost = (payload: PostDTO): AsyncResponseContainer => {
    return $http.$post(BASE_URL, payload)
  }

  const updatePost = (payload: PostDTO): AsyncResponseContainer<IPost> => {
    return $http.$put(`${BASE_URL}/${payload.id}`, payload)
  }

  const deletePost = (id: number): AsyncResponseContainer => {
    return $http.$delete(`${BASE_URL}/${id}`)
  }

  const uploadPostImage = (payload: FormData): AsyncResponseContainer<IPostImage> => {
    return $http.$post(`${DOC_BASE_URL}/upload`, payload)
  }

  const deletePostImage = (id: number): AsyncResponseContainer => {
    return $http.$delete(`${DOC_BASE_URL}/delete/${id}`)
  }

  return {
    getPostList,
    getPost,
    savePost,
    updatePost,
    deletePost,
    uploadPostImage,
    deletePostImage
  }
}
