import { debounce } from "lodash-es"
import { useSessionApi, useSessionStore } from "@/modules/session"
import { SessionDTO } from "@/modules/session"

export const useSessionService = () => {
  const { $toast } = useNuxtApp()
  const { t } = useI18n()
  const modal = useModal()
  const alert = useAlert()

  const api = useSessionApi()
  const store = useSessionStore()

  const getSessions = (params?: any) => {
    store.loading = true

    api
      .getSessions(params)
      .then(({ data }) => (store.items = data))
      .finally(() => (store.loading = false))
  }

  const filterSessions = () => {
    store.params.page = 0
    getSessions()
  }

  const debouncedFilterSessions = debounce(filterSessions, 600)

  const getSession = (id: number, form: Ref<SessionDTO>, loading: Ref<boolean>) => {
    loading.value = true

    api
      .getSession(id)
      .then((res) => {
        console.log(res)
        form.value = new SessionDTO(res.data)
      })
      .finally(() => (loading.value = false))
  }

  const saveSession = (form: Ref<SessionDTO>, loading: Ref<boolean>) => {
    loading.value = true

    const action = form.value.id ? api.updateSession : api.saveSession

    action(form.value)
      .then(() => {
        modal.hide("session")
        $toast.success(t("messages.success.saved"))
        getSessions()
      })
      .finally(() => (loading.value = false))
  }

  const deleteSession = (id: number) => {
    alert.confirmDelete().then(() => {
      store.loading = true

      api
        .deleteSession(id)
        .then(() => {
          $toast.success(t("messages.success.deleted"))
          getSessions()
        })
        .finally(() => (store.loading = false))
    })
  }

  return { getSessions, getSession, saveSession, deleteSession, filterSessions, debouncedFilterSessions }
}
