import { type ISignInResponse, SignInDTO } from "@/modules/auth"

export const useAuthApi = () => {
  const BASE_URL = "/login"
  const { $http } = useNuxtApp()

  const signIn = (payload: SignInDTO): AsyncResponseContainer<ISignInResponse> => {
    return $http.$post(`${BASE_URL}`, payload)
  }

  return { signIn }
}
