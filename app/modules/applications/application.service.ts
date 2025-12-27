// import { debounce } from "lodash-es"
import { useApplicationApi, useApplicationStore } from "@/modules/applications"
// import { ApplicationDTO } from "@/modules/applications"

export const useApplicationService = () => {
  // const { $toast } = useNuxtApp()
  // const { t } = useI18n()
  // const modal = useModal()
  // const alert = useAlert()

  const api = useApplicationApi()
  const store = useApplicationStore()

  const getApplicationList = (params?: any) => {
    store.loading = true

    api
      .getApplicationList(params)
      .then(({ data }) => (store.items = data))
      .finally(() => (store.loading = false))
  }

  // const filterApplications = () => {
  //   store.params.page = 0
  //   getApplications()
  // }

  // const debouncedFilterApplications = debounce(filterApplications, 600)

  // const getApplication = (id: number, form: Ref<ApplicationDTO>, loading: Ref<boolean>) => {
  //   loading.value = true

  //   api
  //     .getApplication(id)
  //     .then((res) => {
  //       form.value = new ApplicationDTO(res.data)
  //     })
  //     .finally(() => (loading.value = false))
  // }

  // const saveApplication = (form: Ref<ApplicationDTO>, loading: Ref<boolean>) => {
  //   loading.value = true

  //   const action = form.value.id ? api.updateApplication : api.saveApplication

  //   action(form.value)
  //     .then(() => {
  //       modal.hide("application")
  //       $toast.success(t("messages.success.saved"))
  //       getApplications()
  //     })
  //     .finally(() => (loading.value = false))
  // }

  // const deleteApplication = (id: number) => {
  //   alert.confirmDelete().then(() => {
  //     store.loading = true

  //     api
  //       .deleteApplication(id)
  //       .then(() => {
  //         $toast.success(t("messages.success.deleted"))
  //         getApplications()
  //       })
  //       .finally(() => (store.loading = false))
  //   })
  // }

  return {
    getApplicationList /*, getApplication, saveApplication, deleteApplication, filterApplications, debouncedFilterApplications*/
  }
}
