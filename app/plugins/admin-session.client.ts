export default defineNuxtPlugin(() => {
  const router = useRouter()
  const localePath = useLocalePath()

  const loaded = useState<boolean>("loaded", () => ref(false)) // User is loaded
  const loading = useState<boolean>("loading", () => ref(false)) // Flag for loading
  const user = useState<ISessionUser | undefined>("user")
  const loggedIn = computed(() => localStorage.getItem("admin_token") && user.value?.id)

  watch(loggedIn, (value) => {
    if (!value) {
      user.value = undefined
      localStorage.removeItem("admin_token")
    }
  })

  const clear = () => {
    loading.value = false
    user.value = undefined
    localStorage.removeItem("admin_token")
    router.replace(localePath("/auth/admin/sign-in"))
  }

  const session = {
    loaded,
    loading,
    user,
    loggedIn,
    clear
  }

  return { provide: { adminSession: session } }
})
