export default defineNuxtPlugin(() => {
  const router = useRouter()
  const localePath = useLocalePath()

  const loaded = useState<boolean>("loaded", () => ref(false)) // User is loaded
  const loading = useState<boolean>("loading", () => ref(false)) // Flag for loading
  const user = useState<ISessionUser | undefined>("user")
  const loggedIn = computed(() => localStorage.getItem("token") && user.value?.id)

  watch(loggedIn, (value) => {
    if (!value) {
      user.value = undefined
      localStorage.removeItem("token")
    }
  })

  const clear = () => {
    loading.value = false
    user.value = undefined
    localStorage.removeItem("token")
    router.replace(localePath("/auth/sign-in"))
  }

  const session = {
    loaded,
    loading,
    user,
    loggedIn,
    clear
  }

  return { provide: { session } }
})
