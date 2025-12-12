import { debounce } from "lodash-es"
import { useDirectionApi, useDirectionStore } from "@/modules/direction"
import { DirectionDTO } from "@/modules/direction"

export const useDirectionService = () => {
  const { $toast } = useNuxtApp()
  const { t } = useI18n()
  const modal = useModal()
  const alert = useAlert()

  const api = useDirectionApi()
  const store = useDirectionStore()

  const getDirectionList = (params?: any) => {
    store.loading = true

    api
      .getDirectionList(params)
      .then(({ data }) => (store.items = data))
      .finally(() => (store.loading = false))
  }

  const filterDirections = () => {
    store.params.page = 0
    getDirectionList()
  }

  const debouncedFilterDirections = debounce(filterDirections, 600)

  const getDirection = (id: number, form: Ref<DirectionDTO>, loading: Ref<boolean>) => {
    loading.value = true

    api
      .getDirection(id)
      .then((res) => {
        console.log(res)
        form.value = new DirectionDTO(res.data)
      })
      .finally(() => (loading.value = false))
  }

  const saveDirection = (form: Ref<DirectionDTO>, loading: Ref<boolean>) => {
    loading.value = true

    const action = form.value.id ? api.updateDirection : api.saveDirection

    action(form.value)
      .then(() => {
        modal.hide("direction")
        $toast.success(t("messages.success.saved"))
        getDirectionList()
      })
      .finally(() => (loading.value = false))
  }

  const deleteDirection = (id: number) => {
    alert.confirmDelete().then(() => {
      store.loading = true

      api
        .deleteDirection(id)
        .then(() => {
          $toast.success(t("messages.success.deleted"))
          getDirectionList()
        })
        .finally(() => (store.loading = false))
    })
  }

  return { getDirectionList, getDirection, saveDirection, deleteDirection, filterDirections, debouncedFilterDirections }
}
