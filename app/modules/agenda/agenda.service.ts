import { debounce } from "lodash-es"
import { useAgendaApi, useAgendaStore } from "@/modules/agenda"
import { AgendaDTO } from "@/modules/agenda"

export const useAgendaService = () => {
  const { $toast } = useNuxtApp()
  const { t } = useI18n()
  const modal = useModal()
  const alert = useAlert()

  const api = useAgendaApi()
  const store = useAgendaStore()

  const getAgendaList = (params?: any) => {
    store.loading = true

    api
      .getAgendaList(params)
      .then(({ data }) => (store.items = data))
      .finally(() => (store.loading = false))
  }

  const filterAgendas = () => {
    store.params.page = 0
    getAgendaList()
  }

  const debouncedFilterAgendas = debounce(filterAgendas, 600)

  const getAgenda = (id: number, form: Ref<AgendaDTO>, loading: Ref<boolean>) => {
    loading.value = true

    api
      .getAgenda(id)
      .then((res) => {
        form.value = new AgendaDTO(res.data)
      })
      .finally(() => (loading.value = false))
  }

  const saveAgenda = (form: Ref<AgendaDTO>, loading: Ref<boolean>) => {
    loading.value = true

    const action = form.value.id ? api.updateAgenda : api.saveAgenda

    action(form.value)
      .then(() => {
        modal.hide("agenda")
        $toast.success(t("messages.success.saved"))
        getAgendaList()
      })
      .finally(() => (loading.value = false))
  }

  const deleteAgenda = (id: number) => {
    alert.confirmDelete().then(() => {
      store.loading = true

      api
        .deleteAgenda(id)
        .then(() => {
          $toast.success(t("messages.success.deleted"))
          getAgendaList()
        })
        .finally(() => (store.loading = false))
    })
  }

  return { getAgendaList, getAgenda, saveAgenda, deleteAgenda, filterAgendas, debouncedFilterAgendas }
}
