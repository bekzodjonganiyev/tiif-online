import { useUserApi } from "@/modules/user"
import { UserDTO, UserPasswordDTO } from "@/modules/user"

export const useUserService = () => {
  const userApi = useUserApi()
  const { $adminSession, $toast, $i18n } = useNuxtApp()

  const getUser = async () => {
    try {
      const { data } = await userApi.getUser()
      $adminSession.user.value = data
      $adminSession.loaded.value = true
    } catch (error: any) {
      const statusList = [401, 403, 502]

      if (statusList.includes(error?.status)) {
        $adminSession.clear()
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
