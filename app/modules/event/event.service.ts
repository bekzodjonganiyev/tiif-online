import { debounce } from "lodash-es"
import { useEventApi, useEventStore } from "@/modules/event"
import { EventDTO } from "@/modules/event"

export const useEventService = () => {
  const { $toast } = useNuxtApp()
  const { t } = useI18n()
  const modal = useModal()
  const alert = useAlert()

  const api = useEventApi()
  const store = useEventStore()

  const getEvents = (params?: any) => {
    store.loading = true

    api
      .getEventList(params)
      .then(({ data }) => (store.items = data))
      .finally(() => (store.loading = false))
  }

  const filterEvents = () => {
    store.params.page = 0
    getEvents()
  }

  const debouncedFilterEvents = debounce(filterEvents, 600)

  const getEvent = (id: number, form: Ref<EventDTO>, loading: Ref<boolean>) => {
    loading.value = true

    api
      .getEvent(id)
      .then((res) => {
        console.log(res)
        form.value = new EventDTO(res.data)
      })
      .finally(() => (loading.value = false))
  }

  const saveEvent = (form: Ref<EventDTO>, loading: Ref<boolean>) => {
    loading.value = true

    const action = form.value.id ? api.updateEvent : api.saveEvent

    action(form.value)
      .then(() => {
        modal.hide("event")
        $toast.success(t("messages.success.saved"))
        getEvents()
      })
      .finally(() => (loading.value = false))
  }

  const deleteEvent = (id: number) => {
    alert.confirmDelete().then(() => {
      store.loading = true

      api
        .deleteEvent(id)
        .then(() => {
          $toast.success(t("messages.success.deleted"))
          getEvents()
        })
        .finally(() => (store.loading = false))
    })
  }

  return { getEvents, getEvent, saveEvent, deleteEvent, filterEvents, debouncedFilterEvents }
}
