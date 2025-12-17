// import { useUserService } from "@/modules/user"

export default defineNuxtRouteMiddleware(async (to) => {
  const localePath = useLocalePath()
  // const { getUser } = useUserService()
  // const { $session } = useNuxtApp()

  const hasToken = localStorage.getItem("token")
  const isPrivate = to.meta.private || true
  const unauthorized = isPrivate && !hasToken

  // skip middleware on server
  if (import.meta.server) {
    return
  }

  if (unauthorized) {
    // real auth logic here for forum members
    return navigateTo(localePath("/auth/sign-in"))
  }

  // if (isPrivate) {
  //   if (!$session.loaded.value) {
  //     // await promise
  //     $session.loaded.value = true
  //   }

  //   if (hasToken && !$session.user.value) {
  //     await getUser()
  //   }

  //   if (unauthorized) return navigateTo(localePath("/auth/login"))

  //   if (to.meta?.permission && !$session.user.value?.permission?.includes(<string>to.meta.permission)) {
  //     throw showError({ statusCode: 403, statusMessage: "Forbidden" })
  //   }
  // }
})
