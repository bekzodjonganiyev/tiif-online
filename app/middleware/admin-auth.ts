import { useUserService } from "@/modules/user"

export default defineNuxtRouteMiddleware(async (to) => {
  const localePath = useLocalePath()
  const { getUser } = useUserService()
  const { $adminSession } = useNuxtApp()

  const hasToken = localStorage.getItem("admin_token")
  const isPrivate = to.meta.private || true
  const unauthorized = isPrivate && !hasToken

  // skip middleware on server
  if (import.meta.server) {
    return
  }

  if (isPrivate) {
    if (!$adminSession.loaded.value) {
      // await promise
      $adminSession.loaded.value = true
    }

    if (hasToken && !$adminSession.user.value) {
      await getUser()
    }

    if (unauthorized) return navigateTo(localePath("/auth/admin/sign-in"))

    // if (to.meta?.permission && !$session.user.value?.permission?.includes(<string>to.meta.permission)) {
    //   throw showError({ statusCode: 403, statusMessage: "Forbidden" })
    // }
  }
})
