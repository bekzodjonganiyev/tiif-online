import { debounce } from "lodash-es"
import { useHotelApi, useHotelStore, type IHotelImage } from "@/modules/hotel"
import { HotelDTO } from "@/modules/hotel"

export const useHotelService = () => {
  const { $toast } = useNuxtApp()
  const { t } = useI18n()
  const modal = useModal()
  const alert = useAlert()

  const api = useHotelApi()
  const store = useHotelStore()

  const { image } = storeToRefs(store)

  const getHotelList = (params?: any) => {
    store.loading = true
    api
      .getHotelList(params)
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

  const filterHotels = () => {
    store.params.page = 0
    getHotelList()
  }

  const debouncedFilterHotels = debounce(filterHotels, 600)

  const getHotel = (id: number, form: Ref<HotelDTO>, loading: Ref<boolean>) => {
    loading.value = true
    api
      .getHotel(id)
      .then((res) => {
        form.value = new HotelDTO(res.data)
        image.value = { url: res.data.image?.url, id: res.data.image?.id, isLocal: false, file: undefined }
      })
      .finally(() => (loading.value = false))
  }

  const saveHotel = async (form: Ref<HotelDTO>, loading: Ref<boolean>) => {
    loading.value = true

    // Save or update based on ID
    const action = form.value.id ? api.updateHotel : api.saveHotel

    // Upload image and set fileId
    if (image.value.file) {
      form.value.image = await uploadHotelImage()
    }

    action(form.value)
      .then(() => {
        modal.hide("hotel")
        $toast.success(t("messages.success.saved"))
        getHotelList()
      })
      .finally(() => (loading.value = false))
  }

  const deleteHotel = (id: number) => {
    alert.confirmDelete().then(() => {
      store.loading = true

      api
        .deleteHotel(id)
        .then(() => {
          $toast.success(t("messages.success.deleted"))
          getHotelList()
        })
        .finally(() => (store.loading = false))
    })
  }

  const uploadHotelImage = async () => {
    try {
      const formData = new FormData()
      formData.append("file", image.value.file!)
      const res = await api.uploadHotelImage(formData)
      return res.data.id
    } catch (error) {
      console.error(error)
      return undefined
    }
  }
  const deleteHotelImage = (id: number, isLocale?: boolean, cb?: () => void) => {
    const filterFileList = () => (image.value = <IHotelImage>{})

    if (isLocale) {
      cb?.()
      filterFileList()
    } else api.deleteHotelImage(id).then(filterFileList)
  }

  return {
    getHotelList,
    getHotel,
    saveHotel,
    deleteHotel,
    filterHotels,
    debouncedFilterHotels,
    uploadHotelImage,
    deleteHotelImage
  }
}
