import { debounce } from "lodash-es"
import { useSpeakerApi, useSpeakerStore, type ISpeakerImage } from "@/modules/speaker"
import { SpeakerDTO } from "@/modules/speaker"

export const useSpeakerService = () => {
  const { $toast } = useNuxtApp()
  const { t } = useI18n()
  const modal = useModal()
  const alert = useAlert()

  const api = useSpeakerApi()
  const store = useSpeakerStore()

  const { image } = storeToRefs(store)

  const getSpeakerList = (params?: any) => {
    store.loading = true
    api
      .getSpeakerList(params)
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

  const filterSpeakers = () => {
    store.params.page = 0
    getSpeakerList()
  }

  const debouncedFilterSpeakers = debounce(filterSpeakers, 600)

  const getSpeaker = (id: number, form: Ref<SpeakerDTO>, loading: Ref<boolean>) => {
    loading.value = true
    api
      .getSpeaker(id)
      .then((res) => {
        form.value = new SpeakerDTO(res.data)
        image.value = { url: res.data.photo?.url, id: res.data.photo?.id, isLocal: false, file: undefined }
      })
      .finally(() => (loading.value = false))
  }

  const saveSpeaker = async (form: Ref<SpeakerDTO>, loading: Ref<boolean>) => {
    loading.value = true

    // Save or update based on ID
    const action = form.value.id ? api.updateSpeaker : api.saveSpeaker

    // Upload image and set fileId on save
    if (image.value.file) form.value.photo = await uploadSpeakerImage()

    // Set existing image ID on update
    if (image.value.id) form.value.photo = image.value.id

    action(form.value)
      .then(() => {
        modal.hide("speaker")
        $toast.success(t("messages.success.saved"))
        getSpeakerList()
      })
      .finally(() => (loading.value = false))
  }

  const deleteSpeaker = (id: number) => {
    alert.confirmDelete().then(() => {
      store.loading = true

      api
        .deleteSpeaker(id)
        .then(() => {
          $toast.success(t("messages.success.deleted"))
          getSpeakerList()
        })
        .finally(() => (store.loading = false))
    })
  }

  const uploadSpeakerImage = async () => {
    try {
      const formData = new FormData()
      formData.append("file", image.value.file!)
      const res = await api.uploadSpeakerImage(formData)
      return res.data.id
    } catch (error) {
      console.error(error)
      return undefined
    }
  }
  const deleteSpeakerImage = (id: number, isLocale?: boolean, cb?: () => void) => {
    const filterFileList = () => (image.value = <ISpeakerImage>{})

    if (isLocale) {
      cb?.()
      filterFileList()
    } else api.deleteSpeakerImage(id).then(filterFileList)
  }

  return {
    getSpeakerList,
    getSpeaker,
    saveSpeaker,
    deleteSpeaker,
    filterSpeakers,
    debouncedFilterSpeakers,
    uploadSpeakerImage,
    deleteSpeakerImage
  }
}
