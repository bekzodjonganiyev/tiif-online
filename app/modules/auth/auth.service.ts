import { useAuthApi } from "@/modules/auth"
import type { SignInDTO } from "@/modules/auth"

export const useAuthService = () => {
  const authApi = useAuthApi()
  const router = useRouter()
  const localePath = useLocalePath()
  // const reCaptcha = useReCaptcha()

  const signIn = async (payload: Ref<SignInDTO>, loading: Ref<boolean>) => {
    // On requesting process all function calls cancelled
    if (loading.value) return

    // const isLoaded = await reCaptcha?.recaptchaLoaded()
    // if (isLoaded) payload.value.hash = await reCaptcha?.executeRecaptcha("login")!

    loading.value = true

    authApi
      .signIn(payload.value)
      .then(({ data }) => {
        if (!data.access_token) return
        localStorage.setItem("admin_token", data.access_token)
        router.replace(localePath("/admin"))
      })
      .finally(() => (loading.value = false))
  }

  return { signIn }
}
