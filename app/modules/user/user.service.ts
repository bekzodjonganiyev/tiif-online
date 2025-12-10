import { useUserApi } from "@/modules/user"
import { UserDTO, UserPasswordDTO } from "@/modules/user"

export const useUserService = () => {
  const userApi = useUserApi()
  const { $session, $toast, $i18n } = useNuxtApp()

  const getUser = async () => {
    try {
      const { data } = await userApi.getUser()
      $session.user.value = data
      $session.loaded.value = true
    } catch (error: any) {
      console.log(error)
      const statusList = [401, 403, 502]

      if (statusList.includes(error?.status)) {
        $session.clear()
      }
    }
  }

  const saveUser = async (dto: Ref<UserDTO>, loading: Ref<boolean>) => {
    try {
      loading.value = true
      await userApi.saveUser(dto.value)
      await getUser()
      $toast.success($i18n.t("messages.success.saved"))
    } finally {
      loading.value = false
    }
  }

  const changeUserPassword = async (dto: Ref<UserPasswordDTO>, loading: Ref<boolean>) => {
    try {
      loading.value = true
      await userApi.changeUserPassword(dto.value)
      $toast.success($i18n.t("messages.success.saved"))
    } finally {
      loading.value = false
    }
  }

  return { getUser, saveUser, changeUserPassword }
}
