import { debounce } from "lodash-es"
import { useRestaurantApi, useRestaurantStore, type IRestaurantImage } from "@/modules/restaurant"
import { RestaurantDTO } from "@/modules/restaurant"

export const useRestaurantService = () => {
  const { $toast } = useNuxtApp()
  const { t } = useI18n()
  const modal = useModal()
  const alert = useAlert()

  const api = useRestaurantApi()
  const store = useRestaurantStore()

  const { image } = storeToRefs(store)

  const getRestaurantList = (params?: any) => {
    store.loading = true
    api
      .getRestaurantList(params)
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

  const filterRestaurants = () => {
    store.params.page = 0
    getRestaurantList()
  }

  const debouncedFilterRestaurants = debounce(filterRestaurants, 600)

  const getRestaurant = (id: number, form: Ref<RestaurantDTO>, loading: Ref<boolean>) => {
    loading.value = true
    api
      .getRestaurant(id)
      .then((res) => {
        form.value = new RestaurantDTO(res.data)
        image.value = { url: res.data.image?.url, id: res.data.image?.id, isLocal: false, file: undefined }
      })
      .finally(() => (loading.value = false))
  }

  const saveRestaurant = async (form: Ref<RestaurantDTO>, loading: Ref<boolean>) => {
    loading.value = true

    // Save or update based on ID
    const action = form.value.id ? api.updateRestaurant : api.saveRestaurant

    // Upload image and set fileId
    if (image.value.file) {
      form.value.image = await uploadRestaurantImage()
    }

    action(form.value)
      .then(() => {
        modal.hide("restaurant")
        $toast.success(t("messages.success.saved"))
        getRestaurantList()
      })
      .finally(() => (loading.value = false))
  }

  const deleteRestaurant = (id: number) => {
    alert.confirmDelete().then(() => {
      store.loading = true

      api
        .deleteRestaurant(id)
        .then(() => {
          $toast.success(t("messages.success.deleted"))
          getRestaurantList()
        })
        .finally(() => (store.loading = false))
    })
  }

  const uploadRestaurantImage = async () => {
    try {
      const formData = new FormData()
      formData.append("file", image.value.file!)
      const res = await api.uploadRestaurantImage(formData)
      return res.data.id
    } catch (error) {
      console.error(error)
      return undefined
    }
  }
  const deleteRestaurantImage = (id: number, isLocale?: boolean, cb?: () => void) => {
    const filterFileList = () => (image.value = <IRestaurantImage>{})

    if (isLocale) {
      cb?.()
      filterFileList()
    } else api.deleteRestaurantImage(id).then(filterFileList)
  }

  return {
    getRestaurantList,
    getRestaurant,
    saveRestaurant,
    deleteRestaurant,
    filterRestaurants,
    debouncedFilterRestaurants,
    uploadRestaurantImage,
    deleteRestaurantImage
  }
}
