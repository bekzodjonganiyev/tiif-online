import { UserDTO, UserPasswordDTO } from "@/modules/user"

export const useUserApi = () => {
  const BASE_URL = "/user"
  const { $http } = useNuxtApp()

  const getUser = (): AsyncResponseContainer<ISessionUser> => {
    return $http.$post(BASE_URL)
  }

  const saveUser = (payload: UserDTO): AsyncResponseContainer<ISessionUser> => {
    return $http.$put(BASE_URL, payload)
  }

  const changeUserPassword = (payload: UserPasswordDTO): AsyncResponseContainer => {
    return $http.$post(`${BASE_URL}/change-password`, payload)
  }

  return { getUser, saveUser, changeUserPassword }
}
