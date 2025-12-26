// export function useReomteIcon(url: string) {

//   const SvgComponent = computed(
//     () => url && defineAsyncComponent(() => import(`${url}`))
//   )

//   return {
//     SvgComponent
//   }
// }
export function useRemoteIcon(url: string) {
  const svg = ref<string>("")
  const loading = ref(false)
  const error = ref<Error | null>(null)

  watchEffect(async () => {
    if (!url) return

    loading.value = true
    try {
      const res = await fetch(url)
      svg.value = await res.text()
    } catch (e: any) {
      error.value = e
    } finally {
      loading.value = false
    }
  })

  return {
    svg,
    loading,
    error
  }
}
