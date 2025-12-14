import { debounce } from "lodash-es"
import { usePostApi, usePostStore, type IPostImage } from "@/modules/post"
import { PostDTO } from "@/modules/post"

export const usePostService = () => {
  const { $toast } = useNuxtApp()
  const { t } = useI18n()
  const modal = useModal()
  const alert = useAlert()

  const api = usePostApi()
  const store = usePostStore()

  const { image } = storeToRefs(store)

  const getPostList = (params?: any) => {
    store.loading = true
    api
      .getPostList(params)
      .then(({ data /*pagination*/ }) => {
        store.items = data

        // if (pagination) {
        //   store.params.total = pagination.total
        //   store.params.page = pagination.current_page
        //   store.params.per_page = pagination.per_page
        // }
      })
      .finally(() => (store.loading = false))
  }

  const filterPosts = () => {
    store.params.page = 0
    getPostList()
  }

  const debouncedFilterPosts = debounce(filterPosts, 600)

  const getPost = (id: number, form: Ref<PostDTO>, loading: Ref<boolean>) => {
    loading.value = true
    api
      .getPost(id)
      .then((res) => {
        form.value = new PostDTO(res.data)
        image.value = { url: res.data.image?.url, id: res.data.image?.id, isLocal: false, file: undefined }
      })
      .finally(() => (loading.value = false))
  }

  const savePost = async (form: Ref<PostDTO>, loading: Ref<boolean>) => {
    loading.value = true

    // Save or update based on ID
    const action = form.value.id ? api.updatePost : api.savePost

    // Upload image and set fileId
    if (image.value.file) {
      form.value.image = await uploadPostImage()
    }

    action(form.value)
      .then(() => {
        modal.hide("post")
        $toast.success(t("messages.success.saved"))
        getPostList()
      })
      .finally(() => (loading.value = false))
  }

  const deletePost = (id: number) => {
    alert.confirmDelete().then(() => {
      store.loading = true

      api
        .deletePost(id)
        .then(() => {
          $toast.success(t("messages.success.deleted"))
          getPostList()
        })
        .finally(() => (store.loading = false))
    })
  }

  const uploadPostImage = async () => {
    try {
      const formData = new FormData()
      formData.append("file", image.value.file!)
      const res = await api.uploadPostImage(formData)
      return res.data.id
    } catch (error) {
      console.error(error)
      return undefined
    }
  }
  const deletePostImage = (id: number, isLocale?: boolean, cb?: () => void) => {
    const filterFileList = () => (image.value = <IPostImage>{})

    if (isLocale) {
      cb?.()
      filterFileList()
    } else api.deletePostImage(id).then(filterFileList)
  }

  return {
    getPostList,
    getPost,
    savePost,
    deletePost,
    filterPosts,
    debouncedFilterPosts,
    uploadPostImage,
    deletePostImage
  }
}
