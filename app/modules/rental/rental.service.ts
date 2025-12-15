import { debounce } from "lodash-es"
import { useRentalApi, useRentalStore, type IRentalImage } from "@/modules/rental"
import { RentalDTO } from "@/modules/rental"

export const useRentalService = () => {
  const { $toast } = useNuxtApp()
  const { t } = useI18n()
  const modal = useModal()
  const alert = useAlert()

  const api = useRentalApi()
  const store = useRentalStore()

  const { image } = storeToRefs(store)

  const getRentalList = (params?: any) => {
    store.loading = true
    api
      .getRentalList(params)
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

  const filterRentals = () => {
    store.params.page = 0
    getRentalList()
  }

  const debouncedFilterRentals = debounce(filterRentals, 600)

  const getRental = (id: number, form: Ref<RentalDTO>, loading: Ref<boolean>) => {
    loading.value = true
    api
      .getRental(id)
      .then((res) => {
        form.value = new RentalDTO(res.data)
        image.value = { url: res.data.image?.url, id: res.data.image?.id, isLocal: false, file: undefined }
      })
      .finally(() => (loading.value = false))
  }

  const saveRental = async (form: Ref<RentalDTO>, loading: Ref<boolean>) => {
    loading.value = true

    // Save or update based on ID
    const action = form.value.id ? api.updateRental : api.saveRental

    // Upload image and set fileId
    if (image.value.file) {
      form.value.image = await uploadRentalImage()
    }

    action(form.value)
      .then(() => {
        modal.hide("rental")
        $toast.success(t("messages.success.saved"))
        getRentalList()
      })
      .finally(() => (loading.value = false))
  }

  const deleteRental = (id: number) => {
    alert.confirmDelete().then(() => {
      store.loading = true

      api
        .deleteRental(id)
        .then(() => {
          $toast.success(t("messages.success.deleted"))
          getRentalList()
        })
        .finally(() => (store.loading = false))
    })
  }

  const uploadRentalImage = async () => {
    try {
      const formData = new FormData()
      formData.append("file", image.value.file!)
      const res = await api.uploadRentalImage(formData)
      return res.data.id
    } catch (error) {
      console.error(error)
      return undefined
    }
  }
  const deleteRentalImage = (id: number, isLocale?: boolean, cb?: () => void) => {
    const filterFileList = () => (image.value = <IRentalImage>{})

    if (isLocale) {
      cb?.()
      filterFileList()
    } else api.deleteRentalImage(id).then(filterFileList)
  }

  return {
    getRentalList,
    getRental,
    saveRental,
    deleteRental,
    filterRentals,
    debouncedFilterRentals,
    uploadRentalImage,
    deleteRentalImage
  }
}
