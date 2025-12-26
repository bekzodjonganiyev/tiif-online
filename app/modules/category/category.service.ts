import { debounce } from "lodash-es"
import { useCategoryApi, useCategoryStore, type ICategoryImage } from "@/modules/category"
import { CategoryDTO } from "@/modules/category"

export const useCategoryService = () => {
  const { $toast } = useNuxtApp()
  const { t } = useI18n()
  const modal = useModal()
  const alert = useAlert()

  const api = useCategoryApi()
  const store = useCategoryStore()

  const { image } = storeToRefs(store)

  const getCategoryList = (params?: any) => {
    store.loading = true
    api
      .getCategoryList(params)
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

  const filterCategorys = () => {
    store.params.page = 0
    getCategoryList()
  }

  const debouncedFilterCategorys = debounce(filterCategorys, 600)

  const getCategory = (id: number, form: Ref<CategoryDTO>, loading: Ref<boolean>) => {
    loading.value = true
    api
      .getCategory(id)
      .then((res) => {
        form.value = new CategoryDTO(res.data)
        image.value = { url: res.data.icon?.url, id: res.data.icon?.id, isLocal: false, file: undefined }
      })
      .finally(() => (loading.value = false))
  }

  const saveCategory = async (form: Ref<CategoryDTO>, loading: Ref<boolean>) => {
    loading.value = true

    // Save or update based on ID
    const action = form.value.id ? api.updateCategory : api.saveCategory

    // Set existing image ID on update
    if (image.value.id) form.value.icon = image.value.id

    // Upload image and set fileId
    if (image.value.file) form.value.icon = await uploadCategoryImage()

    action(form.value)
      .then(() => {
        modal.hide("category")
        $toast.success(t("messages.success.saved"))
        getCategoryList()
      })
      .finally(() => (loading.value = false))
  }

  const deleteCategory = (id: number) => {
    alert.confirmDelete().then(() => {
      store.loading = true

      api
        .deleteCategory(id)
        .then(() => {
          $toast.success(t("messages.success.deleted"))
          getCategoryList()
        })
        .finally(() => (store.loading = false))
    })
  }

  const uploadCategoryImage = async () => {
    try {
      const formData = new FormData()
      formData.append("file", image.value.file!)
      const res = await api.uploadCategoryImage(formData)
      return res.data.id
    } catch (error) {
      console.error(error)
      return undefined
    }
  }
  const deleteCategoryImage = (id: number, isLocale?: boolean, cb?: () => void) => {
    const filterFileList = () => (image.value = <ICategoryImage>{})

    if (isLocale) {
      cb?.()
      filterFileList()
    } else api.deleteCategoryImage(id).then(filterFileList)
  }

  return {
    getCategoryList,
    getCategory,
    saveCategory,
    deleteCategory,
    filterCategorys,
    debouncedFilterCategorys,
    uploadCategoryImage,
    deleteCategoryImage
  }
}
